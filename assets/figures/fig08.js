// One rule inside another: rule 12 stands above rule 32. A rule is a box with four sides, and 32 acts only where 12 leaves something of it.
export const line = "Move the edges of rule 12. When does rule 32 get to act?";
const ends = (from, to, text) => ({ from, to, text }), hh = (h) => String(h % 24).padStart(2, "0") + ":00";
// each side: how many steps the stretch of the axis has, where rule 32 lies on it (`only`: single steps of that stretch), how a stretch of it is said
export const sides = [
  { key: "S", name: "from", steps: 16, low: ends(5, 8, "10.20.4.35 and .37"), only: [5, 7], any: "any", say: (a, b, n) => (a === 0 ? `up to .${29 + b}` : b === n ? `10.20.4.${30 + a} and above` : b - a === 1 ? `10.20.4.${30 + a}` : `10.20.4.${30 + a} to .${29 + b}`), one: (i) => `.${30 + i}` },
  { key: "D", name: "to", steps: 16, low: ends(8, 10, "192.0.2.162 and .163"), any: "everything outside", say: (a, b, n) => (a === 0 ? `up to .${153 + b}` : b === n ? `192.0.2.${154 + a} and above` : b - a === 1 ? `192.0.2.${154 + a}` : `192.0.2.${154 + a} to .${153 + b}`), one: (i) => `.${154 + i}` },
  { key: "P", name: "port", steps: 13, low: ends(5, 6, "TCP 25"), start: ends(5, 6), any: "every port", say: (a, b) => (b - a === 1 ? `TCP ${20 + a}` : `TCP ${20 + a} to ${19 + b}`) },
  { key: "H", name: "hours", steps: 24, low: ends(0, 24, "always"), any: "always", say: (a, b) => `${hh(a)} to ${b === 24 ? "24:00" : hh(b)}` },
];
const cells = (s) => s.only ?? Array.from({ length: s.low.to - s.low.from }, (_, k) => s.low.from + k);
// steps that stand beside each other, as stretches
const runs = (list) => list.reduce((out, k) => { const last = out.at(-1); if (last?.[1] === k) last[1]++; else out.push([k, k + 1]); return out; }, []);

// a ⊆ b, the part they share and the share that is left: whole steps, so that one can check it with a pencil
export function judge(above) {
  const all = sides.map((s, i) => { const [a, b] = above[i], own = cells(s), miss = own.filter((k) => k < a || k >= b), shared = own.length - miss.length; return { shared, size: own.length, holds: !miss.length, inside: shared === b - a, miss }; });
  const apart = all.findIndex((x) => !x.shared), taken = all.reduce((t, x) => t * x.shared / x.size, 1);
  return { all, apart, taken, word: apart >= 0 ? "fires" : all.every((x) => x.holds) ? "never" : "part", kind: apart >= 0 ? "no relation" : all.every((x) => x.holds) ? "shadowed" : all.every((x) => x.inside) ? "generalization" : "correlation" };
}
const css = `.f08 svg{display:block;width:100%;height:auto;overflow:visible;touch-action:pan-y}.f08 text{font:450 14px var(--text);fill:var(--ink-3)}.f08 .m{font:450 13px var(--mono)}.f08 .k{fill:var(--ink)}
.f08 .ax{stroke:var(--line)}.f08 .sh{fill:var(--ink);opacity:.09}.f08 .up{stroke:var(--ink);stroke-width:2;fill:none}.f08 .lo{fill:var(--ink-3);opacity:.45}.f08 .free{fill:var(--bar)}
.f08 .h{cursor:ew-resize;outline:none;touch-action:none}.f08 .h rect{fill:transparent}.f08 .h circle{fill:var(--ground);stroke:var(--ink);stroke-width:2}.f08 .h:hover circle,.f08 .h:focus-visible circle{fill:var(--ink)}.f08 .h:focus-visible rect{stroke:var(--ink);stroke-width:1.5}
.f08 p{margin:14px 0 0;font:600 19px/1.4 var(--display);color:var(--ink);min-height:112px}.f08 p b{font-weight:600}.f08 .never b{color:var(--critical-ink)}.f08 p span{display:block;font:450 14px/1.65 var(--mono);color:var(--ink-3)}.f08 p i{font-style:normal;color:var(--ink)}.f08 p span+span{margin-top:0}`;
const pct = (x) => (x * 100 % 1 ? (x * 100).toFixed(1) : x * 100) + "\u00a0%";

export function mount(place) {
  place.innerHTML = `<style>${css}</style><div class="f08"><svg role="group" aria-label="Two firewall rules as stretches on four lines: from, to, port and hours"></svg><p aria-live="polite"></p></div>`;
  const svg = place.querySelector("svg"), out = place.querySelector("p"), above = sides.map((s) => (s.start ? [s.start.from, s.start.to] : [0, s.steps]));
  let W = 0, left = 0, wide = true, row = 104;
  const x = (i, v) => left + (W - left - 12) * v / sides[i].steps, top = (i) => (wide ? 52 : 62) + i * row;
  const label = (s, [a, b]) => (a === 0 && b === s.steps ? s.any : s.say(a, b, s.steps));

  function frame() {                                                // what never moves, and eight edges to take hold of
    W = place.clientWidth; wide = W >= 620; left = wide ? 92 : 12; row = wide ? 96 : 112;
    const H = top(3) + 58; svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.height = H + "px";
    svg.innerHTML = `<text class="m k" x="${left}" y="14">12 block</text><text class="m" x="${left + 82}" y="14">above, read first</text>` + sides.map((s, i) => {
      const y = top(i);
      return `<g data-i="${i}"><text class="k" x="${wide ? 0 : left}" y="${wide ? y + 20 : y - 20}">${s.name}</text>
<path class="ax" d="M${left} ${y + 35.5}H${W - 12}"/><path class="sh"/>${runs(cells(s)).map(([m, n]) => `<rect class="lo" x="${x(i, m)}" width="${x(i, n) - x(i, m)}" y="${y + 26}" height="9"/>`).join("")}<g class="fr"></g>
<path class="up"/><text class="m k t"/><text class="m b" y="${y + 52}" ${(s.low.from + s.low.to) / 2 / s.steps > .4 && s.low.from ? `text-anchor="middle" x="${(x(i, s.low.from) + x(i, s.low.to)) / 2}"` : `x="${x(i, s.low.from)}"`}>32 allow: ${s.low.text}</text>
${[0, 1].map((e) => `<g class="h" data-e="${e}" tabindex="0" role="slider" aria-label="rule 12, ${s.name}, ${e ? "upper" : "lower"} edge"><rect width="44" height="44" x="${e ? -14 : -30}" y="-22"/><circle r="6.5"/></g>`).join("")}</g>`;
    }).join("");
    draw();
  }
  function draw() {
    const j = judge(above);
    sides.forEach((s, i) => {
      const g = svg.querySelector(`[data-i="${i}"]`), y = top(i), [a, b] = above[i], xa = x(i, a), xb = x(i, b), q = j.all[i];
      g.querySelector(".up").setAttribute("d", `M${xa} ${y}H${xb}`);
      g.querySelector(".sh").setAttribute("d", `M${xa} ${y}H${xb}V${y + 35}H${xa}Z`);
      const t = g.querySelector(".t"); t.textContent = label(s, above[i]); t.setAttribute("y", y - 16);
      const long = t.getComputedTextLength(), mid = Math.max(left + long / 2 + (wide ? 0 : 60), Math.min(W - 12 - long / 2, (xa + xb) / 2)); t.setAttribute("x", mid - long / 2);
      g.querySelector(".fr").innerHTML = runs(q.miss).map(([m, n]) => `<rect class="free" x="${x(i, m)}" width="${x(i, n) - x(i, m)}" y="${y + 26}" height="9"/>`).join("");
      g.querySelectorAll(".h").forEach((h, e) => {
        h.setAttribute("transform", `translate(${e ? xb : xa} ${y})`); h.setAttribute("aria-valuemin", 0); h.setAttribute("aria-valuemax", s.steps); h.setAttribute("aria-valuenow", above[i][e]); h.setAttribute("aria-valuetext", label(s, above[i]));
      });
    });
    const left32 = j.word !== "part" ? [] : j.all.flatMap((q, i) => (q.holds ? [] : [[sides[i], q]])).map(([s, q]) => {
      const miss = runs(q.miss);
      return s.key === "H" ? miss.map(([a, b]) => `between ${hh(a)} and ${b === 24 ? "24:00" : hh(b)}`).join(" and ") : (s.key === "S" ? "from " : "to ") + miss.map(([a]) => (s.key === "S" ? "10.20.4" : "192.0.2") + s.one(a)).join(" and ");
    });
    out.className = j.word;
    out.innerHTML = { never: `<b>Rule 32 never fires.</b> Rule 12 has already taken all of it.`, part: `Rule 32 fires for a part: what is sent ${left32.join(", and what is sent ")}.`, fires: `Rule 32 fires. On one line the two never meet, and one is enough: ${j.apart < 0 ? "" : sides[j.apart].name}.` }[j.word]
      + `<span><i>${{ never: "32 ⊆ 12", part: "32 ⊄ 12", fires: "32 ∩ 12 = ∅" }[j.word]}</i> · ${j.kind}</span><span>${j.all.map((q, i) => `${sides[i].name} ${q.holds ? "yes" : q.shared ? "in part" : "no"}`).join(" ∧ ")}</span><span>12 takes ${j.all.map((q) => `${q.shared}/${q.size}`).join(" · ")} = ${pct(j.taken)}</span>`;
  }
  const set = (h, v) => {
    const i = +h.parentNode.dataset.i, e = +h.dataset.e, now = above[i];
    now[e] = e ? Math.max(now[0] + 1, Math.min(sides[i].steps, v)) : Math.min(now[1] - 1, Math.max(0, v)); draw();
  };
  let held = null;
  svg.addEventListener("pointerdown", (ev) => {
    const h = ev.target.closest(".h"); if (!h) return;
    held = h; h.focus({ preventScroll: true }); h.setPointerCapture(ev.pointerId); ev.preventDefault();
  });
  svg.addEventListener("pointermove", (ev) => {
    if (!held) return;
    const i = +held.parentNode.dataset.i; set(held, Math.round((ev.clientX - svg.getBoundingClientRect().left - left) / (W - left - 12) * sides[i].steps));
  });
  for (const end of ["pointerup", "pointercancel"]) svg.addEventListener(end, () => { held = null; });
  svg.addEventListener("keydown", (ev) => {
    const h = ev.target.closest(".h"), by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 4, PageDown: -4, Home: -99, End: 99 }[ev.key];
    if (h && by) { ev.preventDefault(); set(h, above[+h.parentNode.dataset.i][+h.dataset.e] + by); }
  });
  new ResizeObserver(() => { if (place.clientWidth !== W) frame(); }).observe(place);
  frame();
}
