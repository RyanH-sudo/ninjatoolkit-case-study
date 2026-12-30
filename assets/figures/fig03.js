// Cut it anywhere: a paste in the collector's shape, read by the rules of ntk.ingest.collector_v6.
export const line = "Cut the paste anywhere, or make the window narrower. What still stands?";
const run = "4b1f7c02-93d5-4e0a-8f6e-2a7d51c08b39", mark = "NTK6 ";
const rec = (seq, sec, kind, d) => mark + JSON.stringify({ s: "ntk6/1", run, tok: "9c41", host: "LARK-FS3", seq, sec, kind, d });
const ok = (ms) => ({ status: "ok", ms, records: 1 });
export const paste = [
  rec(1, "run", "begin", { collector: "6.7.14", mode: "full" }),
  rec(2, "os", "os", { "os.name": "Windows Server 2022 Standard" }),
  rec(3, "os", "status", ok(345)),
  rec(4, "storage", "logical_disk", { cols: ["drive", "free_bytes"], rows: [["C:", 44023414784], ["D:", 1319413953536]], n: 2, part: 1, of: 1 }),
  rec(5, "storage", "status", ok(1417)),
  rec(6, "certificates", "certificate", { cols: ["subject", "not_after_utc"], rows: [["CN=files.larkmoor.example", "2027-03-02T10:24:14Z"]], n: 1, part: 1, of: 1 }),
  rec(7, "certificates", "status", ok(131)),
  rec(8, "run", "end", { records: 8, sections: 3 }),
];

// ---- the console: a long line leaves it as rows of its own width, each without the spaces it ended with
export function rows(width) {
  const out = []; let at = 0;
  paste.forEach((text, n) => {
    for (let k = 0; k < text.length; k += width) {
      const whole = text.slice(k, k + width);
      out.push({ n, from: at + k, col: k, text: k + width < text.length ? whole.trimEnd() : whole });
    }
    at += text.length + 1;
  });
  return out;
}
export const length = paste.join("\n").length;
export const cutAt = (all, cut) => all.filter((r) => r.from < cut).map((r) => ({ ...r, text: r.text.slice(0, cut - r.from) }));

// ---- the reader: broken lines are healed first, then every line passes the border, then the run has to prove itself
const isWhole = (l) => { try { const v = JSON.parse(l.slice(mark.length)); return v && typeof v === "object"; } catch { return false; } };
function healed(body) {
  const begins = body.flatMap((r, i) => (r.startsWith(mark) ? [i] : [])), seen = new Map(), out = []; let done = 0;
  const broken = begins.map((a, k) => [a, begins[k + 1] ?? body.length]).filter(([a, b]) => b > a + 1 && body[a + 1].trim());
  const key = (a) => body[a].slice(0, 62);
  for (const [a, b] of broken) {
    if (!seen.has(key(a))) seen.set(key(a), new Map());
    for (const r of body.slice(a, b - 1)) seen.get(key(a)).set(r.length, (seen.get(key(a)).get(r.length) || 0) + 1);
  }
  for (const [a, b] of broken) {
    out.push(...body.slice(done, a)); done = a;
    const wide = [...seen.get(key(a))].sort((x, y) => y[1] - x[1] || y[0] - x[0])[0][0]; let l = "";
    for (let n = 1; n <= b - a; n++) {
      l += body[a + n - 1];
      if (l.endsWith("}") && isWhole(l)) { out.push(l); done = a + n; break; }
      l = l.padEnd(wide * n);
    }
  }
  return [...out, ...body.slice(done)];
}
export function read(body) {
  const r = { records: 0, bad: 0, begin: false, end: null, facts: [], status: {}, last: "", closed: false };
  for (const l of healed(body)) {
    if (!l.startsWith(mark)) continue;
    if (!isWhole(l)) { if (r.records) r.bad++; continue; }
    const { sec, kind, d } = JSON.parse(l.slice(mark.length)); r.records++;
    if (sec === "run") { if (kind === "begin") r.begin = true; else r.end = d; continue; }
    r.last = sec; r.closed = kind === "status";
    if (r.closed) r.status[sec] = d.status; else r.facts.push({ sec, kind, d });
  }
  r.why = !r.begin ? "no begin record" : !r.end ? (r.last ? `no end record: cut ${r.closed ? "after" : "in"} section ${r.last} (${r.records} records)` : `no end record: cut after ${r.records} records`)
    : r.end.records !== r.records + r.bad ? `the end counts ${r.end.records} records, ${r.records + r.bad} arrived` : r.bad ? `${r.bad} record line(s) refused` : null;
  return r;
}

const GB = (b) => Math.floor(b / 2 ** 30).toLocaleString("en-US") + " GB";
const said = {
  os: (d) => `It runs ${d["os.name"]}.`,
  storage: (d) => d.rows.map((x) => `${x[0]} has ${GB(x[1])} free`).join(", ") + ".",
  certificates: (d) => `One certificate, good until ${new Date(d.rows[0][1]).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}.`,
};
const css = `.f03-w{padding:14px 0 14px 14px;background:var(--raise);cursor:text;touch-action:pan-y}
.f03-c{height:100%;overflow:hidden}.f03-p{font:450 13px/20px var(--mono);white-space:pre;color:var(--ink-3);user-select:none;-webkit-user-select:none;transition:transform .2s}
.f03-p div{height:20px}.f03-p b{font-weight:450;color:var(--ink)}.f03-p s{text-decoration:none;color:var(--ink-3);opacity:.3}.f03-p .x,.f03-p .x b{color:var(--critical-ink)}
.f03-p i{display:inline-block;width:0;height:20px;vertical-align:top;box-shadow:0 0 0 1px var(--critical-ink)}
.f03 label{display:grid;grid-template-columns:auto 1fr;gap:0 16px;align-items:center;font-size:15px;color:var(--ink-3)}
.f03-r{display:grid;grid-template-columns:3fr 1fr;gap:0 44px}
.f03 input{-webkit-appearance:none;appearance:none;width:100%;min-width:0;height:44px;margin:0;background:linear-gradient(var(--line),var(--line)) center/100% 1px no-repeat;cursor:pointer;touch-action:pan-y}
.f03 input::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:var(--ink);border:0}.f03 input::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--ink);border:0}
.f03 dl{margin:16px 0 0;display:grid;grid-template-columns:repeat(3,1fr);gap:0 28px;min-height:92px}.f03 dt{font:500 14px/1.5 var(--mono);color:var(--ink-3)}.f03 dd{margin:4px 0 0;font-size:16px;line-height:1.45;color:var(--ink)}.f03 dd small{display:block;font-size:14px;color:var(--ink-3)}
.f03-v{margin:10px 0 0;font:600 19px/1.4 var(--display);color:var(--ink);min-height:54px}.f03-v span{display:block;font:450 14px/1.6 var(--mono);color:var(--ink-3);overflow-wrap:anywhere}
.f03-n .f03-r{grid-template-columns:1fr}.f03-n dl{grid-template-columns:1fr;gap:10px}.f03-n dl div{min-height:66px}.f03-n .f03-w{height:308px}
@media print{.f03-r{display:none!important}.f03-w{height:auto!important;width:auto!important}.f03-p{transform:none!important}}`;

export function mount(place, { reduced } = {}) {
  place.innerHTML = `<style>${css}</style><div class="f03"><div class="f03-w" role="img"><div class="f03-c"><div class="f03-p" aria-hidden="true"></div></div></div>
<div class="f03-r"><label>the cut<input type="range" min="0" max="${length}" step="1" class="c"></label><label>the window<input type="range" min="26" class="w"></label></div>
<p class="f03-v" aria-live="polite"></p><dl></dl></div>`;
  const $ = (q) => place.querySelector(q), box = $(".f03"), win = $(".f03-w"), pre = $(".f03-p"), cutter = $(".c"), wide = $(".w");
  if (reduced) pre.style.transition = "none";
  let cw = 7.2, most = 0, shown = [], cut = paste.slice(0, 5).join("\n").length + 153;
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const tone = (r, a, b) => {                                       // the envelope stands back, the content is in ink
    const at = paste[r.n].indexOf('"d":') + 4 - r.col, t = r.text.slice(a, b), k = Math.max(0, Math.min(t.length, at - a));
    return esc(t.slice(0, k)) + (k < t.length ? `<b>${esc(t.slice(k))}</b>` : "");
  };
  function draw() {
    const width = +wide.value, all = shown = rows(width), kept = cutAt(all, cut), r = read(kept.map((x) => x.text)), last = kept.length - 1;
    const torn = last >= 0 && cut < all[last].from - all[last].col + paste[all[last].n].length ? all[last].n : -1;
    pre.innerHTML = all.map((x, i) => i > last ? `<div><s>${esc(x.text)}</s></div>`
      : `<div${x.n === torn ? ' class="x"' : ""}>${i === last ? tone(x, 0, cut - x.from) + (cut < length ? "<i></i>" : "") + `<s>${esc(x.text.slice(cut - x.from))}</s>` : tone(x, 0)}</div>`).join("");
    win.style.width = Math.min(place.clientWidth, Math.ceil(width * cw) + 28) + "px";
    const high = Math.floor((win.clientHeight - 28) / 20), up = Math.max(0, Math.min(all.length - high, last - (high >> 1)));
    pre.style.transform = `translateY(${-20 * up}px)`;
    $("dl").innerHTML = Object.keys(said).map((s) => {
      const f = r.facts.find((x) => x.sec === s);
      return `<div><dt>${s}</dt><dd>${f ? said[s](f.d) : `<span style="color:var(--ink-3)">Not known.</span>`}<small>${f ? (r.status[s] ? "said by LARK-FS3, all of it" : "it stands, but its section never ended") : "nobody says there is none"}</small></dd></div>`;
    }).join("");
    const unused = torn < 0 ? "" : ` Line ${torn + 1} broke off, so it isn’t used.`;
    $(".f03-v").innerHTML = !r.records ? `Nothing can be read yet.${unused}<span>the first record has not ended</span>`
      : r.why ? `Not whole.${unused}<span>${r.why}</span>` : `Whole.${all.length > 8 ? ` ${all.length} rows, put back into 8 lines.` : ""}<span>begin ∧ end ∧ 8 records, 1 to 8, nothing refused</span>`;
    win.setAttribute("aria-label", `A paste of eight records, cut after ${cut} of ${length} characters, in a window ${width} characters wide`);
    cutter.value = cut; cutter.setAttribute("aria-valuetext", `after ${cut} characters`); wide.setAttribute("aria-valuetext", `${width} characters wide`);
  }
  function size() {
    const probe = pre.appendChild(document.createElement("span")); probe.textContent = "0".repeat(50); cw = probe.getBoundingClientRect().width / 50 || 7.2; probe.remove();
    box.classList.toggle("f03-n", place.clientWidth < 600);
    const fits = Math.floor((place.clientWidth - 22) / cw), was = most && +wide.value === most;
    most = Math.max(30, Math.min(140, fits)); wide.max = most;
    if (was || !wide.dataset.set) { wide.value = most; wide.dataset.set = 1; }
    if (!box.classList.contains("f03-n")) win.style.height = Math.max(8, rows(Math.max(80, Math.min(most, 100))).length) * 20 + 28 + "px"; else win.style.height = "";
    draw();
  }
  const to = (e) => {
    const b = pre.getBoundingClientRect(), i = Math.floor((e.clientY - b.top) / 20), x = shown[Math.max(0, Math.min(shown.length - 1, i))];
    cut = i < 0 ? 0 : i >= shown.length ? length : x.from + Math.max(0, Math.min(x.text.length, Math.round((e.clientX - b.left) / cw))); draw();
  };
  win.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") { win.setPointerCapture(e.pointerId); to(e); } });
  win.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" && e.buttons) to(e); });
  win.addEventListener("click", to);
  cutter.addEventListener("input", () => { cut = +cutter.value; draw(); });
  wide.addEventListener("input", draw);
  let was = 0; new ResizeObserver(() => { if (place.clientWidth !== was) { was = place.clientWidth; size(); } }).observe(place);
  size();
}
