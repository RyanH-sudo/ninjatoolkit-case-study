// What each word looks at: the weights of one real run of the program's names reader (ntk.ai.gliner) over one sentence, made by work/next/attention.py
// with the question kept as well. In thousandths, the mean of six heads. Each layer, each word: the five words, then the four kinds it is asked for; the rest goes to the signs between them.
export const line = "Choose a word and a layer, or let the layers run.";
export const weights = [[[1,194,32,4,12,204,111,152,182,108],[65,1,377,21,10,133,89,99,126,79],[9,62,328,116,17,133,79,88,108,60],[20,18,147,1,200,159,96,127,150,82],[13,28,102,87,2,206,116,129,164,153]],[[1,29,58,17,23,218,118,151,246,138],[98,2,203,49,39,121,70,92,144,181],[15,48,257,51,35,216,84,90,137,68],[70,65,140,2,43,164,113,157,178,69],[7,29,43,40,6,196,119,139,227,193]],[[3,67,66,52,46,180,118,189,175,103],[65,3,139,270,83,97,70,71,120,83],[20,22,355,83,50,139,99,78,110,45],[139,58,108,8,60,147,129,112,187,52],[18,29,59,42,33,209,130,136,174,171]],[[9,52,100,62,101,156,97,96,149,178],[230,15,112,101,75,110,72,55,69,162],[52,47,235,50,54,230,70,70,83,110],[52,232,110,18,40,127,116,70,96,138],[31,64,93,82,60,157,88,94,75,256]],[[6,20,110,211,70,226,80,52,38,187],[249,1,111,97,56,225,69,41,46,106],[45,69,171,102,42,408,47,35,21,61],[216,126,110,19,31,155,76,43,38,186],[18,35,58,98,30,269,118,85,65,222]],[[92,225,121,203,11,195,48,33,22,49],[198,7,264,194,30,142,56,26,35,49],[59,29,309,130,20,309,44,32,16,52],[221,108,214,100,19,136,53,37,36,75],[31,34,63,48,46,228,87,66,59,338]],[[31,166,102,252,78,130,38,30,16,156],[115,43,278,187,89,96,29,18,18,127],[66,147,291,128,107,113,37,25,18,68],[185,77,97,134,169,100,31,25,22,160],[69,28,46,126,135,187,60,44,29,276]],[[27,93,70,65,28,278,190,30,33,185],[241,9,47,57,41,281,101,32,29,162],[58,110,112,29,19,453,75,43,25,74],[101,120,103,55,50,180,139,30,16,206],[44,44,83,124,31,202,98,39,25,311]],[[51,154,73,94,41,140,103,19,15,311],[225,28,221,80,26,219,32,10,8,151],[103,164,197,89,24,240,35,28,17,104],[75,100,155,216,61,137,62,27,10,158],[58,39,70,121,156,161,66,31,14,285]],[[168,138,91,59,31,127,117,15,8,245],[161,25,156,125,48,168,56,15,10,235],[85,109,315,49,29,222,31,22,12,125],[143,89,44,188,123,122,99,22,13,156],[74,38,48,127,70,204,92,44,24,279]],[[46,123,55,106,24,117,284,15,15,214],[188,4,138,158,45,205,90,13,9,150],[50,66,206,53,18,420,34,27,22,105],[179,105,146,22,76,116,96,19,21,221],[59,51,35,167,26,137,97,26,26,376]],[[23,104,39,50,20,116,459,27,38,124],[103,11,113,136,61,202,106,28,30,210],[34,77,248,53,10,465,28,13,17,56],[58,225,44,30,55,155,112,34,49,240],[22,104,31,224,27,110,67,29,36,349]]];
const words = ["Replication", "with", "NAS-02", "failed", "."], kinds = ["computer", "service", "database", "device"];
const begin = [0.243, 0.091, 0.983, 0.032, 0.14, 0.062], end = [0.07, 0.171, 0.015, 0.962, 0.083, 0.077];
const names = [...words.slice(0, 4).map((w) => `“${w}”`), "the full stop", ...kinds.map((k) => `the question, at ${k}`)];
const css = `.f10 svg{display:block;width:100%;overflow:visible}.f10 text{font:450 13px var(--mono);fill:var(--ink-3);text-anchor:middle}.f10 .w{cursor:pointer;outline:none}.f10 .w text{fill:var(--ink-3)}.f10 .w:hover text,.f10 .w.on text{fill:var(--ink)}.f10 .w.on text{font-weight:650}
.f10 .w rect{fill:transparent}.f10 .w:focus-visible rect{stroke:var(--ink);stroke-width:1.5}.f10 path{fill:none;stroke-linecap:round}.f10 .g path{stroke:var(--ink-3)}.f10 .lit path{stroke:var(--ink)}.f10 .k{fill:var(--ink)}.f10 .ax{stroke:var(--line)}
.f10 .b{stroke:var(--ink);stroke-width:2.5}.f10 .e{stroke:var(--ink-3);stroke-width:2.5;stroke-dasharray:1 5}.f10 .box{fill:none;stroke:var(--ink);stroke-width:1.5}.f10 circle{fill:var(--ink)}
.f10-r{display:flex;gap:0 24px;align-items:center;flex-wrap:wrap;font-size:15px;color:var(--ink-3)}.f10-r label{flex:1 1 260px;display:flex;gap:16px;align-items:center;white-space:nowrap}
.f10 input{-webkit-appearance:none;appearance:none;flex:1;min-width:0;height:44px;margin:0;background:linear-gradient(var(--line),var(--line)) center/100% 1px no-repeat;cursor:pointer;touch-action:pan-y}
.f10 input::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:var(--ink);border:0}.f10 input::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--ink);border:0}
.f10 button{font:600 15px/44px var(--text);height:44px;padding:0;color:var(--ink);background:none;border:0;cursor:pointer;text-decoration:underline 1px var(--ink-3);text-underline-offset:5px}
.f10 p{margin:10px 0 0;font:600 19px/1.4 var(--display);color:var(--ink);min-height:82px}.f10 p span{display:block;font:450 14px/1.6 var(--mono);color:var(--ink-3)}@media print{.f10-r{display:none!important}}`;

export function mount(place, { reduced } = {}) {
  place.innerHTML = `<style>${css}</style><div class="f10"><svg role="group" aria-label="A sentence of five words, and threads from the chosen word to what it looks at"></svg>
<div class="f10-r"><label><span>layer</span><input type="range" min="1" max="13" value="13"></label><button type="button">let them run</button></div><p aria-live="polite"></p></div>`;
  const svg = place.querySelector("svg"), range = place.querySelector("input"), go = place.querySelector("button"), out = place.querySelector("p");
  let word = 2, layer = 13, W = 0, X = [], K = [], gaps = [], half = [], timer = 0, waiting = false;
  const Y = 200, floor = Y + 158, pct = (v) => `${Math.round(v / 10)} %`;

  function frame() {
    W = place.clientWidth; const wide = W >= 620, size = wide ? 22 : 13.5, span = Math.min(W, 860), x0 = (W - span) / 2;
    svg.setAttribute("viewBox", `0 0 ${W} ${floor + 26}`); svg.style.height = floor + 26 + "px"; out.style.minHeight = wide ? "82px" : "134px";
    svg.innerHTML = `<g class="g"></g><g class="lit"></g><g class="nums"></g>${words.map((w, i) => `<g class="w" data-i="${i}" tabindex="0" role="button" aria-label="${names[i]}"><rect height="44" y="${Y - 29}"/><text style="font-size:${size}px" y="${Y}">${w}</text></g>`).join("")}<g class="fin"></g>`;
    const each = [...svg.querySelectorAll(".w")]; half = each.map((g) => g.querySelector("text").getComputedTextLength() / 2);
    const gap = (span - 24 - 2 * half.reduce((a, b) => a + b)) / 4; let x = x0 + 12;
    X = half.map((h) => { const m = x + h; x += 2 * h + gap; return m; });
    K = kinds.map((_, i) => x0 + span * (i + .5) / 4);
    gaps = [X[0] - half[0] - 8, ...X.slice(1).map((m, i) => (X[i] + half[i] + m - half[i + 1]) / 2), X[4] + half[4] + 8];
    each.forEach((g, i) => { g.querySelector("text").setAttribute("x", X[i]); const r = g.querySelector("rect"), h = Math.max(half[i] + 6, Math.min(22, gap / 2 + half[i])); r.setAttribute("x", X[i] - h); r.setAttribute("width", 2 * h); });
    draw();
  }
  const thread = (l, j, off) => {                                   // from the chosen word: up to the question, below to a word, round to itself
    const x = X[word];
    if (j > 4) { const k = K[j - 5] + off; return `M${x} ${Y - 26}C${x} ${Y - 92 - off} ${k} ${118 - off} ${k} 32`; }
    if (j === word) return `M${x - 7} ${Y + 12}c-${14 + off} ${30 + off} ${28 + 2 * off} ${30 + off} 14 0`;
    const h = 42 + Math.abs(X[j] - x) * .16 + off * 2.4; return `M${x} ${Y + 12}C${x} ${Y + 12 + h} ${X[j]} ${Y + 12 + h} ${X[j]} ${Y + 12}`;
  };
  const strands = (l, faint) => weights[l][word].slice(0, 9).map((v, j) => v < 5 ? "" : `<path d="${thread(l, j, l - 5.5)}" stroke-width="${(faint ? .5 + v / 160 : .8 + v / 42).toFixed(2)}" opacity="${faint ? .28 : Math.min(1, .35 + v / 260).toFixed(2)}"/>`).join("");

  function draw() {
    const last = layer > 12, now = last ? null : weights[layer - 1][word], $ = (q) => svg.querySelector(q);
    $(".g").innerHTML = Array.from({ length: Math.min(12, last ? 12 : layer - 1) }, (_, l) => strands(l, true)).join("");
    $(".g").style.opacity = last ? .55 : 1; $(".lit").innerHTML = last ? "" : strands(layer - 1);
    svg.querySelectorAll(".w").forEach((g, i) => { g.classList.toggle("on", last ? i === 2 : i === word); g.setAttribute("aria-pressed", i === word); });
    $(".nums").innerHTML = kinds.map((k, i) => `<text class="${now && now[5 + i] >= 100 ? "k" : ""}" x="${K[i]}" y="${now ? 8 : 20}">${k}</text>${now ? `<text x="${K[i]}" y="25">${pct(now[5 + i])}</text>` : ""}`).join("")
      + (now ? words.map((_, i) => `<text x="${X[i]}" y="${floor + 14}">${pct(now[i])}</text>`).join("") : "");
    const at = (v) => floor - v * 100, curve = (v) => v.map((q, i) => i ? `C${(gaps[i - 1] + gaps[i]) / 2} ${at(v[i - 1])} ${(gaps[i - 1] + gaps[i]) / 2} ${at(q)} ${gaps[i]} ${at(q)}` : `M${gaps[0]} ${at(q)}`).join("");
    $(".fin").innerHTML = !last ? "" : `<rect style="fill:var(--ground)" x="0" y="${Y + 9}" width="${W}" height="${floor - Y}"/><path class="ax" d="${gaps.map((g) => `M${g} ${Y + 40}V${floor}`).join("")}"/><path class="b" d="${curve(begin)}"/><path class="e" d="${curve(end)}"/>
<rect class="box" x="${gaps[2]}" y="${Y - 27}" width="${gaps[3] - gaps[2]}" height="40"/><circle cx="${gaps[2]}" cy="${at(begin[2])}" r="4"/><circle cx="${gaps[3]}" cy="${at(end[3])}" r="4"/>
<text class="k" style="text-anchor:end" x="${gaps[2] - 4}" y="${Y + 34}">begins ${begin[2]}</text><text class="k" style="text-anchor:start" x="${gaps[3] + 4}" y="${Y + 34}">ends ${end[3]}</text><text x="${W / 2}" y="${floor + 20}">six places between and around five words</text>`;
    if (last) out.innerHTML = `NAS-02 is a machine. The two curves close on it.<span>before it 0.983, after it 0.962, the stretch as a whole 0.979</span>`;
    else {
      const [a, b] = now.slice(0, 9).map((v, j) => [v, j]).sort((p, q) => q[0] - p[0]), tell = ([v, j]) => `${j === word ? "itself" : names[j]} (${pct(v)})`;
      out.innerHTML = `Layer ${layer} of 12: ${names[word]} looks most at ${tell(a)}, then at ${tell(b)}.` + `<span>the mean of six heads; what is missing to 100 goes to the signs between</span>`;
    }
    range.value = layer; range.setAttribute("aria-valuetext", last ? "after the twelfth layer, the answer" : `layer ${layer}`);
    go.textContent = timer || waiting ? "stop" : "let them run";
  }
  const halt = () => { clearTimeout(timer); timer = 0; waiting = false; };
  const step = () => { timer = 0; if (layer < 13) { layer++; if (layer < 13) timer = setTimeout(step, 850); } draw(); };
  go.addEventListener("click", () => { if (timer) halt(); else if (reduced) layer = layer % 13 + 1; else { layer = 1; timer = setTimeout(step, 850); } draw(); });
  range.addEventListener("input", () => { halt(); layer = +range.value; draw(); });
  const pick = (e) => { const g = e.target.closest(".w"); if (!g) return; word = +g.dataset.i; if (layer > 12) layer = 12; draw(); };
  svg.addEventListener("click", pick);
  svg.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(e); } });
  new ResizeObserver(() => { if (place.clientWidth !== W) frame(); }).observe(place);
  if (reduced) go.hidden = true;
  frame();
  return { stop() { if (timer) { clearTimeout(timer); timer = 0; waiting = true; } }, start() { if (waiting) { waiting = false; timer = setTimeout(step, 850); } } };
}
