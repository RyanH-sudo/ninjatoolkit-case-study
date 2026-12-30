// Swap two pieces: a small file, sealed here in the browser the way ntk.core.sealed does it. AES-256-GCM under a key made for this one file,
// each piece with its number and whether it is the last. There the pieces are a megabyte, here they are a line.
export const line = "Choose a piece, do something to it, and open the file.";
const text = ["Larkmoor, 46 servers. ", "DC2 runs on an old disk. ", "files is 10.20.4.33. ", "RDS1 asks only DC1. ", "Backed up on Monday. ", "Seven times yes."];
const place16 = ["first", "second", "third", "fourth", "fifth", "sixth"];

export function nonce(n, last) {                                    // n.to_bytes(11, "big") + bytes([last])
  const b = new Uint8Array(12); new DataView(b.buffer).setUint32(7, n); b[11] = last ? 1 : 0; return b;
}
export async function seal(pieces) {
  const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]), out = [];
  for (const [n, t] of pieces.entries()) out.push({ was: n, last: n === pieces.length - 1, bytes: new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce(n, n === pieces.length - 1) }, key, new TextEncoder().encode(t))) });
  return { key, pieces: out };
}
// piece by piece, each with the number it stands at now: the first that does not fit shuts the file
export async function open(key, pieces) {
  const got = [];
  for (const [n, p] of pieces.entries()) {
    try { got.push(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: nonce(n, n === pieces.length - 1) }, key, p.bytes))); }
    catch { return { shut: "it is damaged, or was cut short", at: n }; }
  }
  return pieces.length ? { text: got.join("") } : { shut: "it is damaged, or was cut short", at: 0 };
}
const css = `.f16-p{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:0 2px;min-height:158px}.f16-p button{all:unset;box-sizing:border-box;cursor:pointer;background:var(--raise);padding:12px 12px 14px;height:158px;font:450 13px/19px var(--mono);color:var(--ink-3);border-top:3px solid var(--line);position:relative;overflow:hidden;transition:border-color .2s}
.f16-p button b{display:block;font-weight:450;color:var(--ink);margin-bottom:6px;white-space:nowrap}.f16-p button[aria-pressed=true]{box-shadow:inset 0 0 0 1.5px var(--ink)}.f16-p button:focus-visible{outline:2px solid var(--ink);outline-offset:3px}.f16-p button:hover{border-top-color:var(--ink-3)}
.f16-p .ok{border-top-color:var(--good)!important}.f16-p .no{border-top-color:var(--critical-ink)!important}.f16-p .no b{color:var(--critical-ink)}.f16-p em{font-style:normal;color:var(--ink);font-weight:700}
.f16-d{display:flex;flex-wrap:wrap;gap:0 26px;margin-top:10px}.f16-d button{font:600 15px/44px var(--text);height:44px;padding:0;color:var(--ink);background:none;border:0;cursor:pointer;text-decoration:underline 1px var(--ink-3);text-underline-offset:5px}.f16-d button:disabled{color:var(--ink-3);opacity:.6;cursor:default;text-decoration-color:var(--line)}
.f16-d .f16-o{border:1px solid var(--ink);padding:0 20px;text-decoration:none;line-height:42px}.f16-d .f16-o:hover{background:var(--ink);color:var(--ground)}
.f16-a{margin:14px 0 0;font:600 19px/1.4 var(--display);color:var(--ink);min-height:82px}.f16-a span{display:block;font:450 14px/1.6 var(--mono);color:var(--ink-3)}.f16-a .no{color:var(--critical-ink)}
.f16-n .f16-p{grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;min-height:274px}.f16-n .f16-p button{height:136px;padding:9px 10px}.f16-n .f16-a{min-height:134px}.f16-n .f16-d{gap:0 20px}@media print{.f16-d{display:none!important}}`;

export function mount(place, { reduced } = {}) {
  if (!globalThis.crypto?.subtle) return;                           // no place to seal anything: then nothing stands here
  place.innerHTML = `<style>${css}</style><div class="f16"><div class="f16-p" role="group" aria-label="The sealed file in its pieces"></div>
<div class="f16-d"><button type="button" class="f16-o">Open it</button><button type="button" data-do="swap">swap with the next</button><button type="button" data-do="take">take it away</button><button type="button" data-do="letter">change a letter</button><button type="button" data-do="back">as it was</button></div><p class="f16-a" aria-live="polite"></p></div>`;
  const $ = (q) => place.querySelector(q), row = $(".f16-p"), out = $(".f16-a"), hex = (b) => [...b].map((x) => x.toString(16).padStart(2, "0"));
  const small = "each is bound to its number, and the last to being the last";
  let key, first = [], now = [], chosen = 2, seen = null, busy = false;
  const say = (big, small = "", bad) => { out.innerHTML = `${bad ? `<b class="no">${bad}</b> ` : ""}${big}<span>${small}</span>`; };

  function draw(moved) {
    const old = new Map([...row.children].map((b) => [b.dataset.was, b.getBoundingClientRect()]));
    row.innerHTML = now.map((p, n) => {
      const h = hex(p.bytes), tone = seen && (n < seen.upto ? "ok" : n === seen.no ? "no" : "");
      return `<button type="button" data-was="${p.was}" aria-pressed="${n === chosen}" class="${tone || ""}" aria-label="piece ${n + 1} of ${now.length}"><b>${n + 1}${n === now.length - 1 ? ", the last" : ""}</b>${h.slice(0, 24).map((x, i) => (p.hurt && i === 0 ? `<em>${x}</em>` : x)).join(" ")}</button>`;
    }).join("");
    if (moved && !reduced) for (const b of row.children) {
      const was = old.get(b.dataset.was), is = b.getBoundingClientRect(); if (was) b.animate([{ transform: `translate(${was.left - is.left}px,${was.top - is.top}px)` }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(.3,0,.2,1)" });
    }
    const p = now[chosen]; $('[data-do="swap"]').disabled = !p || now.length < 2; $('[data-do="take"]').disabled = !p || now.length < 2; $('[data-do="letter"]').disabled = !p || !!p.hurt; $('[data-do="back"]').disabled = now.length === 6 && now.every((x, i) => x === first[i]);
  }
  const why = (n) => {                                              // for the reader only: the file itself says no more than that it is shut
    const p = now[n]; if (p.hurt) return "One letter in it is another, so its seal no longer fits.";
    if (p.was !== n) return `The piece that stands ${place16[n]} was sealed as the ${place16[p.was]}.`;
    return "The piece at the end was never sealed as the last.";
  };
  async function tryIt() {
    if (busy) return; busy = true;
    const got = await open(key, now), stop = got.shut ? got.at : now.length;
    for (let n = 0; n <= stop; n++) { seen = { upto: n, no: got.shut && n === stop ? n : -1 }; draw(); if (!reduced && n < stop) await new Promise((r) => setTimeout(r, 170)); }
    if (got.shut) say(why(got.at), got.shut, "It shuts."); else say("It opens, and what comes out is what went in.", got.text);
    busy = false;
  }
  const act = {
    swap() { const o = chosen === now.length - 1 ? chosen - 1 : chosen + 1; now = now.slice(); [now[chosen], now[o]] = [now[o], now[chosen]]; chosen = o; return "Two pieces have changed places."; },
    take() { now = now.filter((_, i) => i !== chosen); chosen = Math.min(chosen, now.length - 1); return "One piece is gone. The others have moved up."; },
    letter() { const p = now[chosen], bytes = p.bytes.slice(); bytes[0] ^= 1; now = now.map((x) => (x === p ? { ...p, bytes, hurt: true } : x)); return "One letter is another now, by a single bit."; },
    back() { now = first.slice(); return "Every piece is where it was."; },
  };
  row.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || busy) return; chosen = [...row.children].indexOf(b); draw(); row.children[chosen].focus({ preventScroll: true }); });
  $(".f16-d").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || busy) return; if (!b.dataset.do) return tryIt();
    const told = act[b.dataset.do](); seen = null; draw(true); if (b.disabled) $(".f16-o").focus({ preventScroll: true }); say(`${told} Does it open?`, small);
  });
  new ResizeObserver(() => $(".f16").classList.toggle("f16-n", place.clientWidth < 640)).observe(place);
  seal(text).then((s) => { key = s.key; first = now = s.pieces; draw(); say("Six pieces, sealed a moment ago in your browser, under a key that nobody else has.", small); });
}
