// Pull the plug. As in ntk.ai.history and ntk.ai.talk: only the rows are kept, and what is to be done next is worked out from them, never remembered.
export const line = "The ticket writes itself. Cut the power whenever you like.";
const job = [                                                       // what comes after so many rows; `does`: something that must not happen twice
  { who: "engineer", kind: "typed", text: "Sixty-two desktops are empty. Why?", row: "62 desktops are empty. Why?" },
  { who: "AI", kind: "answer", text: "Everything that broke asks for one name, files. I ask both controllers for it, and I read RDS1.", asks: ["ask DC1 and DC2 for files", "read the log of RDS1"] },
  { who: "result", kind: "script", does: "ask DC1 and DC2 for files", row: "DC1 says .33, DC2 says .31" },
  { who: "result", kind: "script", does: "read the log of RDS1", row: "prt1$ answered for cifs/files" },
  { who: "AI", kind: "answer", text: "This ticket was made out to files. The print server tried to open it. DC2 gives out an old address.", asks: ["put DC2 on the list"] },
  { who: "result", kind: "hand", does: "put DC2 on the list", row: "DC2 is on the list" },
  { who: "AI", kind: "answer", text: "RDS1 alone goes first: it stops asking DC2. For that I need your yes.", asks: ["the change on RDS1"] },
  { who: "engineer", kind: "typed", text: "Yes.", row: "yes" },
  { who: "result", kind: "script", does: "the change on RDS1", row: "proved: files is 10.20.4.33 there" },
  { who: "AI", kind: "answer", text: "Proved, and the desktops are back. Shall the other thirty-nine follow?", asks: [] },
];
const last = { typed: 1100, script: 2000, hand: 1300 };
// everything the program knows, out of the rows alone
export function state(rows) {
  const said = rows.filter((r) => r.kind === "answer").pop(), done = new Set(rows.map((r) => r.does));
  return { said, open: said ? said.asks.filter((a) => !done.has(a)) : [], list: rows.filter((r) => r.kind === "hand").length, next: job[rows.length] };
}
const css = `.f13-g{display:grid;grid-template:"a b" "c c"/1fr 1fr;gap:0 44px}.f13-g>div:nth-child(2){grid-area:b}.f13-g>div:nth-child(3){grid-area:c}.f13 h4{font:450 14px/1.5 var(--text);color:var(--ink-3);margin:0 0 8px}
.f13-s{background:var(--raise);height:308px;padding:18px 20px;overflow:hidden;position:relative;transition:background .25s}.f13-s>div{transition:transform .22s ease-in,opacity .22s}
.f13-s p{margin:0 0 12px;font-size:17px;line-height:1.5;color:var(--ink);min-height:102px}.f13-s p i{display:inline-block;width:2px;height:1em;vertical-align:-2px;margin-left:2px;background:var(--ink)}.f13-s small{display:block;font-size:14px;line-height:1.75;color:var(--ink-3)}.f13-s small b{font-weight:450;color:var(--ink)}
.f13-s small u{text-decoration:none;display:block;height:2px;background:var(--line);margin:3px 0 5px}.f13-s small u b{display:block;height:100%;background:var(--bar);transform-origin:left}
.f13 .off .f13-s{background:transparent;box-shadow:inset 0 0 0 1px var(--line)}.f13 .off .f13-s>div{transform:scaleY(.004);opacity:0}
.f13 ol{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}.f13 li{display:grid;grid-template-columns:24px 80px minmax(0,1fr);margin:0;height:30.7px;align-items:center;font-size:15px;line-height:1.3;color:var(--ink-2);border-bottom:1px solid var(--line);white-space:nowrap}.f13 li span{color:var(--ink-3)}.f13 li span:first-child{font:450 13px var(--mono)}.f13 li b{overflow:hidden;text-overflow:ellipsis;font-weight:450;color:var(--ink)}.f13 li.read b{font-weight:650}
.f13-u{display:flex;flex-wrap:wrap;gap:0 34px;align-items:center;margin-top:12px;font-size:15px;color:var(--ink-3)}.f13-u b{font:600 21px var(--display);color:var(--ink);margin-right:7px;font-variant-numeric:tabular-nums}
.f13 button{font:600 16px/44px var(--text);height:44px;padding:0;color:var(--ink);background:none;border:0;cursor:pointer;text-decoration:underline 1px var(--ink-3);text-underline-offset:5px}
.f13-t{margin:8px 0 0;font:600 19px/1.4 var(--display);color:var(--ink);min-height:54px}
.f13-n .f13-g{grid-template:"a" "c" "b"/minmax(0,1fr)}.f13-n .f13-s{height:236px;padding:14px 16px}.f13-n .f13-s p{font-size:16px;min-height:96px;margin-bottom:8px}.f13-n .f13-t{min-height:108px}.f13-n .f13-u{gap:0 20px;margin-top:4px}
@media print{.f13 button{display:none!important}}`;

export function mount(place, { reduced } = {}) {
  place.innerHTML = `<style>${css}</style><div class="f13"><div class="f13-g"><div><h4>what the program has in its head</h4><div class="f13-s"><div></div></div></div><div><h4>what is written down</h4><ol></ol></div><div><div class="f13-u"><button type="button" class="cut">Cut the power</button><span><b class="l">0</b>lost</span><span><b class="d">0</b>done twice</span><button type="button" class="new">again</button></div><p class="f13-t" aria-live="polite"></p></div></div></div>`;
  const $ = (q) => place.querySelector(q), box = $(".f13"), grid = $(".f13-g"), head = $(".f13-s>div");
  let disk = [], server = {}, most = 0;                             // what outlives the program: the rows, and what the servers did
  let shown = "", mind = null, frame = 0, before = 0, hold = 0, mode = "wait", note = "";
  const say = (t) => { if (t !== note) $(".f13-t").textContent = note = t; };
  const wake = () => ({ ...state(disk), at: 0 });

  function draw() {
    const n = disk.length; most = Math.max(most, n);
    const now = `${n} ${mode === "rising" ? mind.read : ""}`;
    if (now !== shown) $("ol").innerHTML = job.map((j, i) => `<li${mode === "rising" && i < mind.read ? ' class="read"' : ""}><span>${i + 1}</span>${i < n ? `<span>${disk[i].who}</span><b>${disk[i].row || disk[i].text}</b>` : ""}</li>`).join("");
    shown = now;
    $(".l").textContent = most - n; $(".d").textContent = Object.values(server).filter((x) => x > 1).length;
    grid.classList.toggle("off", mode === "off"); $(".new").style.visibility = n === job.length && mode === "on" ? "visible" : "hidden";
    if (mode === "off" || !mind) return;
    const { said, open, list, next, at } = mind, typing = next && next.kind !== "script" && next.kind !== "hand" && at > 0;
    const text = typing ? next.text.slice(0, Math.ceil(next.text.length * at)) + "<i></i>" : said ? said.text : disk.length ? job[0].text : "";
    const works = next && (next.kind === "script" || next.kind === "hand") && !typing;
    head.innerHTML = `<p>${text}</p><small>${typing ? (next.who === "AI" ? "the AI is writing" : "an engineer is typing") : works ? `${next.kind === "script" ? "on its way" : "at work"}: <b>${next.does}</b><u><b style="transform:scaleX(${at.toFixed(3)})"></b></u>` : "nothing is on its way"}</small><small>${open.length > (works ? 1 : 0) ? `still to do: <b>${open.slice(works ? 1 : 0).join(", ")}</b>` : ""}${list ? `<br>on the list: <b>DC2 runs on an old disk</b>` : ""}</small>`;
  }
  const write = () => { const j = mind.next; if (j.kind === "hand") server[j.does] = (server[j.does] || 0) + 1; disk = [...disk, j]; mind = wake(); };
  function tick(now) {
    const ms = Math.min(60, now - (before || now)); before = now; frame = 0;
    if (hold > 0) { hold -= ms; if (mode === "rising") mind.read = Math.min(disk.length, Math.floor((900 - hold) / 70)); if (hold <= 0) turn(); }
    else if (mode === "on" && mind.next) {
      const j = mind.next; if (j.kind === "script" && !mind.at && !server[j.does]) server[j.does] = 1;      // the server sets its mark before it begins
      mind.at += ms / (mind.known ? 500 : last[j.kind] || j.text.length * 34);
      if (mind.at >= 1) { write(); if (mind.next) say("First the row, then the deed. Cut it in the middle of something."); else say("Ten rows, and the whole ticket is in them."); }
    }
    draw(); if (hold > 0 || mode === "on" && mind.next) run();
  }
  const run = () => { if (!frame) frame = requestAnimationFrame(tick); };
  function cut() {
    if (mode !== "on") return;
    const half = mind.at > 0 ? mind.next : null, on = half && half.kind; mind = null; mode = "off"; hold = 1500; cut.half = on && half;
    say(on === "answer" || on === "typed" ? "The power is gone, and half a sentence with it. The rows are still there." : "The power is gone. All that was in its head is gone. The rows are still there."); draw(); before = 0; run();
  }
  function turn() {                                                 // it starts again, with nothing but the rows
    if (mode === "off") {
      mode = "rising"; mind = { ...wake(), read: 0 }; hold = reduced ? 1 : 900; const h = cut.half, n = disk.length;
      if (h && server[h.does] && h.kind === "script") mind.known = true;
      say(!h ? "It has read ten rows, and it knows everything again." : h.kind === "typed" ? `It has read ${n || "no"} row${n === 1 ? "" : "s"}. What was half typed was never sent, so it is typed again.` : h.kind === "answer" ? "Half an answer is no row, so nobody has it. It asks for that one again, and for nothing else."
        : h.kind === "hand" ? "Neither the line nor its result was written, for they go in one write. So it writes both, once." : "Asked for, and no result here. So it looks first: the server has its mark, and gives the answer without doing it again.");
    } else if (mode === "rising") mode = "on";
  }
  function anew() { disk = []; server = {}; most = 0; mode = "on"; mind = wake(); say("It is writing. Cut it in the middle of a word."); before = 0; run(); }
  const finished = () => { disk = job.slice(); job.forEach((j) => { if (j.does) server[j.does] = 1; }); mode = "on"; mind = wake(); say("Ten rows, and the whole ticket is in them."); draw(); };
  $(".cut").addEventListener("click", cut); $(".new").addEventListener("click", reduced ? finished : anew);
  new ResizeObserver(() => box.classList.toggle("f13-n", place.clientWidth < 640)).observe(place);
  const stop = () => { cancelAnimationFrame(frame); frame = 0; }, start = () => { if (mode !== "wait") { before = 0; run(); } };
  if (reduced) { finished(); $(".new").style.display = "none"; return { stop, start }; }
  draw(); mind = wake(); draw(); say("It is writing. Cut it in the middle of a word.");
  const seen = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { seen.disconnect(); if (mode === "wait") anew(); } }, { threshold: .35 }); seen.observe(place);
  addEventListener("beforeprint", () => { stop(); finished(); });
  return { stop, start };
}
