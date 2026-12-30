// Hand it a line: a script that reads, and one line more. Each answer is the gate's own, taken from ntk.remediate.readonly.look for the whole script.
export const line = "Add a sixth line to a script that only reads. Does it still go by itself?";
export const lines = [
  ["no sixth line", "", "reads", []],
  ["repadmin /showrepl", "repadmin /showrepl DC2", "reads", []],
  ["Get-Service", "Get-Service -Name Netlogon", "reads", []],
  ["Get-Content", "Get-Content -Path C:\\Windows\\debug\\netlogon.log -Tail 40", "reads", []],
  ["w32tm /query", "w32tm /query /status", "reads", []],
  ["repadmin /options", "repadmin /options DC2 -DISABLE_INBOUND_REPL -DISABLE_OUTBOUND_REPL", "acts", ["it tells repadmin more than what we know to only read"]],
  ["Restart-Service", "Restart-Service -Name Netlogon", "acts", ["it runs Restart-Service, which restarts a Windows service"]],
  ["Set-DnsClientServerAddress", "Set-DnsClientServerAddress -InterfaceAlias Ethernet -ServerAddresses 10.20.4.10", "acts", ["it runs Set-DnsClientServerAddress, which changes DNS server settings"]],
  ["Remove-Item", "Remove-Item -Path D:\\VMs\\old.vhdx", "acts", ["it runs Remove-Item, which deletes a file or registry key"]],
  ["a name put together", "& ('Restart-' + 'Service') -Name Netlogon", "doubt", ["it runs a command whose name is only put together as it runs"]],
  ["a hidden command", "powershell -EncodedCommand UgBlAHMAdABhAHIAdAAtAFMAZQByAHYAaQBjAGUA", "doubt", ["it hides a command in base64, and an antivirus stops a script for that", "it runs powershell, and we do not know that it only reads: write here what it is to run"]],
  ["Invoke-Expression", "Invoke-Expression $line", "doubt", ["it runs Invoke-Expression, and we do not know that it only reads"]],
];
const tree = [                                                      // [line, depth, the command, what it is told]
  [1, 0, "foreach", "($dc in '10.20.4.10','10.20.4.11')"],
  [2, 1, "Resolve-DnsName", "-Name files.larkmoor.example -Server $dc -Type A"],
  [3, 1, "Select-Object", "Name, IPAddress"],
  [4, 0, "Get-WinEvent", "-FilterHashtable @{ LogName='Directory Service'; Id=2095,2103 } -MaxEvents 20"],
  [5, 1, "Select-Object", "TimeCreated, Id, Message"],
];
const css = `.f14-t{position:relative;font:450 13px/19px var(--mono);color:var(--ink-3);padding-top:28px}.f14-t>i{position:absolute;top:0;font-style:normal;font-family:var(--text);font-size:14px}.f14-t>.gt{right:77px;transform:translateX(50%)}
.f14-l{position:relative;display:grid;grid-template-columns:24px minmax(0,1fr) 84px;min-height:32px;align-items:center}.f14-l>span:nth-child(2){display:flex;align-items:center;gap:14px;padding:6px 0;position:relative}.f14-l b{font-weight:450;color:var(--ink)}.f14-l code{font:inherit;color:inherit;overflow-wrap:break-word;min-width:0;flex:0 1 auto}
.f14-l u{flex:1 1 34px;min-width:26px;border-top:1.5px solid var(--ink-3);transform-origin:left}.f14-l s{border-top:1.5px solid var(--ink-3);margin-left:9px;transform-origin:left;transition:transform .45s .3s}
.f14-l.d>span:nth-child(2){padding-left:24px}.f14-l.d>span:nth-child(2)::before{content:"";position:absolute;left:5px;top:-7px;width:12px;height:calc(50% + 7px);border:solid var(--line);border-width:0 0 1.5px 1.5px}
.f14-g{position:absolute;top:26px;bottom:0;right:76px;width:3px;background:var(--line);transition:background .2s}
.f14 .shut .f14-g{background:var(--ink)}.f14 .shut s{transform:scaleX(0);transition-delay:0s}.f14 .six{animation:f14 .4s}.f14 .shut .six,.f14 .shut .six b{color:var(--critical-ink)}.f14 .shut .six u{border-top:2.5px solid var(--critical-ink)}.f14 .shut .six::after{content:"";position:absolute;z-index:1;right:76px;width:3px;top:0;bottom:0;background:var(--critical-ink)}
@keyframes f14{from{opacity:0;transform:translateX(-14px)}}
.f14-a{margin:18px 0 0;font:600 19px/1.4 var(--display);color:var(--ink);min-height:82px}.f14-a span{display:block;font:450 14px/1.6 var(--mono);color:var(--ink-3)}
.f14 fieldset{border:0;margin:0 0 18px;padding:0;min-width:0;display:flex;flex-wrap:wrap;gap:0 26px}.f14 label{position:relative;font:450 14px/44px var(--mono);color:var(--ink-3);cursor:pointer;white-space:nowrap}.f14 input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.f14 label span{padding:4px 0;border-bottom:1px solid var(--line)}.f14 label:hover span{color:var(--ink)}.f14 :checked+span{color:var(--ink);border-bottom:2px solid var(--ink)}.f14 :focus-visible+span{outline:2px solid var(--ink);outline-offset:3px}
.f14-n .f14-l{grid-template-columns:20px minmax(0,1fr) 30px}.f14-n .f14-g{right:22px}.f14-n .f14-t>.gt{right:0;transform:none}.f14-n .f14-l.d>span:nth-child(2)::before{width:8px}.f14-n .f14-l.six::after{right:22px!important}.f14-n .last{min-height:71px}.f14-n .f14-l.d>span:nth-child(2){padding-left:20px}.f14-n .f14-a{min-height:190px}.f14-n fieldset{gap:0 20px}
.f14-q *{animation:none!important;transition:none!important}@media print{.f14 fieldset{display:none}}`;
const way = {
  reads: "It reads. It goes, and every word of it stands in the ticket.",
  acts: "It changes something. None of it goes as a look, not even the first five lines. It has to come as a change, and wait for a person.",
  doubt: "Nobody knows what it does. It goes back to the AI, with the line. If it comes again, an engineer looks at exactly that line.",
};
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/(?<=\s|^)-(?=\w)/g, "-\u2060");  // a word that begins with a dash is not parted from it

export function mount(place, { reduced } = {}) {
  place.innerHTML = `<style>${css}</style><div class="f14${reduced ? " f14-q" : ""}"><fieldset aria-label="The sixth line">${lines.map((l, i) => `<label><input type="radio" name="f14" value="${i}"${i === 5 ? " checked" : ""}><span>${esc(l[0])}</span></label>`).join("")}</fieldset>
<div class="f14-t"></div><p class="f14-a" aria-live="polite"></p></div>`;
  const box = place.querySelector(".f14"), t = place.querySelector(".f14-t"), a = place.querySelector(".f14-a");
  const part = ([n, d, name, told], six) => `<div class="f14-l${d ? " d" : ""}${six ? " six" : ""}"><span>${n}</span><span><code><b>${esc(name)}</b> ${esc(told)}</code><u></u></span><s></s></div>`;
  t.innerHTML = `<i>what Windows’ own parser makes of it</i><i class="gt">the gate</i>${tree.map((x) => part(x)).join("")}<div class="last"></div><div class="f14-g"></div>`;
  const last = t.querySelector(".last");
  function show(i) {
    const [, text, how, said] = lines[i], at = text.startsWith("& ") ? text.indexOf(")") + 1 : text.indexOf(" ");
    last.innerHTML = text ? part([6, 0, text.slice(0, at), text.slice(at + 1)], true) : `<div class="f14-l"></div>`;
    t.classList.toggle("shut", how !== "reads");
    a.innerHTML = `${way[how]}${said.length ? said.map((w) => `<span>line 6: ${esc(w)}</span>`).join("") : `<span>faults: none · acts: none · doubts: none</span>`}`;
  }
  place.addEventListener("change", (e) => show(+e.target.value));
  new ResizeObserver(() => box.classList.toggle("f14-n", place.clientWidth < 640)).observe(place);
  show(5);
}
