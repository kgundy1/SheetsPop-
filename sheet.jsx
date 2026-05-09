// sheet.jsx — Interactive spreadsheet with editable cells + simple formulas

const { useState: uS, useEffect: uE, useRef: uR, useMemo: uM } = React;

// Column letters A..Z
const colLetter = (n) => String.fromCharCode(65 + n);

// Evaluate cell value: support =SUM(range), =AVG(range), =A1+B2, raw numbers, raw text
function evalCell(raw, getCell, depth = 0) {
  if (raw == null || raw === '') return '';
  if (typeof raw === 'number') return raw;
  if (depth > 8) return '#LOOP';
  const s = String(raw).trim();
  if (!s.startsWith('=')) {
    const n = Number(s);
    return isFinite(n) && s !== '' && /^-?\d+(\.\d+)?$/.test(s) ? n : s;
  }
  let expr = s.slice(1).toUpperCase();
  // Expand SUM(A1:A5) and AVG(A1:A5)
  expr = expr.replace(/(SUM|AVG|AVERAGE|MAX|MIN|COUNT)\(([A-Z]\d+):([A-Z]\d+)\)/g, (m, fn, a, b) => {
    const ac = a.charCodeAt(0) - 65, ar = parseInt(a.slice(1), 10) - 1;
    const bc = b.charCodeAt(0) - 65, br = parseInt(b.slice(1), 10) - 1;
    const vals = [];
    for (let r = Math.min(ar, br); r <= Math.max(ar, br); r++) {
      for (let c = Math.min(ac, bc); c <= Math.max(ac, bc); c++) {
        const v = evalCell(getCell(r, c), getCell, depth + 1);
        if (typeof v === 'number') vals.push(v);
      }
    }
    if (fn === 'SUM') return vals.reduce((a, b) => a + b, 0);
    if (fn === 'AVG' || fn === 'AVERAGE') return vals.length ? (vals.reduce((a,b)=>a+b,0) / vals.length) : 0;
    if (fn === 'MAX') return vals.length ? Math.max(...vals) : 0;
    if (fn === 'MIN') return vals.length ? Math.min(...vals) : 0;
    if (fn === 'COUNT') return vals.length;
    return 0;
  });
  // Replace remaining cell refs
  expr = expr.replace(/([A-Z])(\d+)/g, (m, c, r) => {
    const v = evalCell(getCell(parseInt(r, 10) - 1, c.charCodeAt(0) - 65), getCell, depth + 1);
    return typeof v === 'number' ? v : 0;
  });
  try {
    // eslint-disable-next-line no-new-func
    const v = Function(`"use strict"; return (${expr.replace(/[^-+/*().0-9 ]/g, '')})`)();
    return typeof v === 'number' && isFinite(v) ? v : '#ERR';
  } catch { return '#ERR'; }
}

function SheetPreview({ rows: initialRows, editable = false, sheets = ['Sheet1'], compact = false }) {
  const [activeSheet, setActiveSheet] = uS(0);
  const [data, setData] = uS(initialRows.map(r => r.slice()));
  const [sel, setSel] = uS({ r: 1, c: 1 });
  const [editing, setEditing] = uS(null);
  const [editVal, setEditVal] = uS('');
  uE(() => { setData(initialRows.map(r => r.slice())); }, [initialRows]);

  const colCount = Math.max(...data.map(r => r.length), compact ? 5 : 6);
  const rowCount = Math.max(data.length, compact ? 6 : 14);

  const getRaw = (r, c) => (data[r] && data[r][c] !== undefined) ? data[r][c] : '';
  const fmt = (v) => {
    if (v === '' || v == null) return '';
    if (typeof v === 'number') return v.toLocaleString(undefined, { maximumFractionDigits: 2 });
    return String(v);
  };

  const startEdit = (r, c) => {
    if (!editable) return;
    setEditing({ r, c });
    setEditVal(String(getRaw(r, c)));
  };
  const commitEdit = () => {
    if (!editing) return;
    const next = data.map(r => r.slice());
    while (next.length <= editing.r) next.push([]);
    while (next[editing.r].length <= editing.c) next[editing.r].push('');
    let v = editVal;
    if (/^-?\d+(\.\d+)?$/.test(v.trim())) v = parseFloat(v);
    next[editing.r][editing.c] = v;
    setData(next);
    setEditing(null);
  };

  const onKey = (e) => {
    if (e.key === 'Enter') { commitEdit(); setSel(s => ({ r: Math.min(s.r + 1, rowCount - 1), c: s.c })); }
    else if (e.key === 'Escape') setEditing(null);
    else if (e.key === 'Tab')  { e.preventDefault(); commitEdit(); setSel(s => ({ r: s.r, c: s.c + 1 })); }
  };

  const cellRef = `${colLetter(sel.c)}${sel.r + 1}`;
  const selRaw = getRaw(sel.r, sel.c);
  const selDisplay = typeof selRaw === 'string' && selRaw.startsWith('=')
    ? selRaw : fmt(evalCell(selRaw, getRaw));

  return (
    <div className="sp">
      <div className="sp-toolbar">
        <div className="sp-cellref">{cellRef}</div>
        <div className="sp-fxlabel">fx</div>
        <div className="sp-fxval">{selDisplay}</div>
        {editable && <div className="sp-livehint">Live · click any cell to edit</div>}
      </div>
      <div className={`sp-wrap ${compact ? 'compact' : ''}`}>
        <div className="sp-grid">
          <div className="sp-row sp-headerrow">
            <div className="sp-cell sp-corner"></div>
            {Array.from({ length: colCount }).map((_, c) => (
              <div key={c} className={`sp-cell sp-colhead ${sel.c === c ? 'sel' : ''}`}>{colLetter(c)}</div>
            ))}
          </div>
          {Array.from({ length: rowCount }).map((_, r) => (
            <div key={r} className="sp-row">
              <div className={`sp-cell sp-rowhead ${sel.r === r ? 'sel' : ''}`}>{r + 1}</div>
              {Array.from({ length: colCount }).map((_, c) => {
                const raw = getRaw(r, c);
                const v = evalCell(raw, getRaw);
                const isHeader = r === 0 && raw !== '';
                const isSel = sel.r === r && sel.c === c;
                const isEditing = editing && editing.r === r && editing.c === c;
                const isNum = typeof v === 'number';
                const isFormula = typeof raw === 'string' && raw.startsWith('=');
                return (
                  <div key={c}
                       className={`sp-cell sp-data ${isSel ? 'sel' : ''} ${isHeader ? 'th' : ''} ${isNum ? 'num' : ''} ${isFormula ? 'fx' : ''}`}
                       onClick={() => setSel({ r, c })}
                       onDoubleClick={() => startEdit(r, c)}>
                    {isEditing ? (
                      <input autoFocus className="sp-input" value={editVal}
                             onChange={e => setEditVal(e.target.value)}
                             onBlur={commitEdit} onKeyDown={onKey}/>
                    ) : fmt(v)}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="sp-tabs">
        {sheets.map((s, i) => (
          <button key={s} className={`sp-tab ${activeSheet === i ? 'on' : ''}`} onClick={() => setActiveSheet(i)}>{s}</button>
        ))}
        <div className="sp-tab-spacer"></div>
        <div className="sp-zoom">100%</div>
      </div>
    </div>
  );
}

window.SheetPreview = SheetPreview;
