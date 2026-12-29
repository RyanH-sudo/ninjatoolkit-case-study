# NinjaToolKit One

**It reads the whole server, says what is wrong, and writes the fix. A person says yes.**

A case study by Ryan Haig, AI Solutions Architect and Forward Deployed Engineer, eMazzanti Technologies. December 2026.

NinjaToolKit One is a program for the engineers of an IT support company. It reads Windows servers and WatchGuard firewalls and keeps one ordered list of what is wrong with them. Then an AI works through that list with an engineer: it asks the servers, writes the scripts and proposes the changes. Nothing is changed until a person has said yes to exactly that change.

I built it alone, with AI, between March and December 2026. It is private company software, so there is no source code here. What you will find is what it does, why it is made the way it is, and how I know that it works.

**Ten minutes:** read the indented paragraph at the head of each chapter and look at the pictures. **An hour:** read all of it. The numbers were measured on the program as it stood on 27 December 2026, or come from a report that says how; [the last chapter](#numbers) goes through them one by one. Every company, server and person in the pictures and examples is made up. The same study as a page: [ryanh-sudo.github.io/ninjatoolkit-case-study](https://ryanh-sudo.github.io/ninjatoolkit-case-study/).

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/img/hero-dark.webp"><img src="assets/img/hero-light.webp" alt="Eight servers drawn as blocks round a ring, each with its name, what it does and the worst thing that is wrong with it. Red cords in the middle join two domain controllers that no longer copy to each other." width="1046"></picture>

*The servers of one client, as the program draws them. Every dot is a problem, every thin line a connection the records show, every number outside the ring a door to the internet. The red cords are two domain controllers that no longer copy to each other.*

[![All eight servers of Fernhill seen from above, their records streaming as light into one point in the middle, with red, orange and yellow threads among the white.](assets/film/still.webp)](https://ryanh-sudo.github.io/ninjatoolkit-case-study/#film)

*[The film](https://ryanh-sudo.github.io/ninjatoolkit-case-study/#film), 1 minute 54 seconds. One evening in under two minutes: a company turns red, the program finds the line behind it, and puts it right once a person has said yes.*

*[The full demo](https://ryanh-sudo.github.io/ninjatoolkit-case-study/#demo), 13 minutes: the same evening, and the machine behind it. Ten chapters, one after the other as one film, or any one by itself.*

[One evening](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/01-one-evening-light.mp4) 0:37 · [Three ways in](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/02-three-ways-in-light.mp4) 1:24 · [It reads](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/03-it-reads-light.mp4) 1:40 · [The harness](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/04-the-harness-light.mp4) 1:19 · [One evening on one dial](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/05-one-evening-on-one-dial-light.mp4) 1:44 · [One list](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/06-one-list-light.mp4) 0:48 · [The yes and the proof](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/07-the-yes-and-the-proof-light.mp4) 1:21 · [The firewalls](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/08-the-firewalls-light.mp4) 1:16 · [What a person sees](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/09-what-a-person-sees-light.mp4) 1:31 · [How it is built, and the next morning](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/10-how-it-is-built-and-the-next-morning-light.mp4) 1:00

<a id="problem"></a>

## The problem

> An IT support company looks after hundreds of servers and firewalls with a handful of engineers. Which of this morning's alarms matters, what is behind it and what is safe to touch sits in a few people's heads. I am one of those people, and I wanted the others to be able to do what I do.

It can be fifty servers or a thousand. Nobody can carry that in their head, and nobody has the hours to read it.

We do have a good way to reach the machines. A remote management system runs a script on any server and hands back what it printed. It does not know which script to run, and it does not know what the answer means.

So I began to do it with an AI, by hand. I pasted in the alarm and asked for a script that looks into it. I ran the script through the remote tool, pasted the answer back and got the next one. After an evening of that I had the cause, the fix and the proof, and usually more than I had been looking for. It worked very well. It also had three faults.

- **I was the wire.** Every question and every answer went through my clipboard, eight hours at a time.
- **Nothing stayed.** The next evening, the next server and the next colleague began from nothing.
- **The safety was in my head.** When the AI was wrong, I was the one who noticed. Somebody with less experience would have run the script.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/draw/wire-dark.svg"><img src="assets/draw/wire-light.svg" alt="Two drawings side by side. In the first a thread runs from the servers to one person to the AI and back again, many times. In the second it runs straight between the servers and the AI, and touches the person only at two green points marked yes."></picture>

* On the left, an evening by hand: every crossing goes through one person. On the right, the same evening in the program: questions go straight to the server and back, and the person is asked where something would change. This one is drawn to show the idea. The other drawings on this page are measured.*

NinjaToolKit One is that evening, made into something a colleague can open in the morning.

<a id="turn"></a>

## The turn

> For months I added to the program: more checks, more pages, more ways to look at a server. Then I stopped asking what it should show, and described one working day in it. Everything that did not serve that day went.

The day goes like this. You open Work and pick a client. You pick one server, or all of them. That is the ticket, and whatever you do from then on goes into it. When you are done you press one button and get the time entry, the report and the letters for the client. Tomorrow it is all still there.

Three decisions follow from that day, and they carry the whole program.

**One conversation for each ticket.** The engineer, the AI and the servers all speak in one place. It is kept letter for letter, through a restart, a weekend and a change of colleague, so whoever opens the ticket next week can read what was asked, what came back and why somebody decided what they did.

**One ordered list.** Everything that is wrong stands on one list, in the order to work it: what cannot wait first, and a cause before what follows from it. When something new turns up it goes to its place by itself, and the list says what moved and why.

**A person says every yes.** Reading a server needs nobody's permission. Changing it always does, every time, by name.

There is also something I decided against. The program has no library of approved scripts. A library sounds safe, and it is the usual way to build such a tool. But it can only answer questions that somebody had before, and the problems worth an engineer's evening are the other ones. So every script is written for that server on that day, and the care goes into everything around the script. That is what the longest chapter of this page is about.

<a id="day"></a>

## A day in it

> Open Work, pick a client, pick a server or the whole fleet. The AI has read everything before it says a word. It tells you what it thinks and how sure it is, writes the next script, and once it knows the cause it writes the change. You say yes or no. Then the server is read again, and the page shows what it says now.

The company in these pictures is called Fernhill. It is made up, like every other name here, and it has eight servers and most of the trouble that servers can have. The AI's words in its ticket are real. They are what Claude Opus 5.6 said on the evening of 24 December 2026, the first time it worked in this program. For the pictures they were played back, word for word, into the program as it is today. Only some of the numbers the program gives came out differently, so a change the AI calls 5 may stand there as 6.

### The client

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/img/client-dark.webp"><img src="assets/img/client-light.webp" alt="A client&#x27;s page: the fleet as a ring in the middle; on the right what is open, their firewall, what is known about them and what was done here."></picture>

*Fernhill's page. The three long marks on each block are the server's processor, memory and disk. On the right stands what is open, what we know about these people, and what was done here and when.*

What somebody tells the AI in passing is kept here, in that person's words, with the day. Two lines in this picture were picked up that way: who works on the server, and whose remote control program that is. Nobody has to explain either of them twice.

### One server

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/img/server-dark.webp"><img src="assets/img/server-light.webp" alt="The page of one server: in the middle the server as a block with its problems as dots, on the left the ports that can be reached and from where, on the right what it leans on, and below what is wrong."></picture>

*One server. On the left who can reach it, and from where; on the right what it leans on. Along its front stands everything that is wrong with it, the worst in red. The sentence at the top is the short answer.*

### The ticket

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/img/ticket-dark.webp"><img src="assets/img/ticket-light.webp" alt="A ticket: on the left the conversation with the AI, in the middle the fleet with one server picked out, on the right the ordered list of eleven problems, and along the foot the way the reading went."></picture>

*The ticket of one server after the AI had read all of it. A string leads from the problem you pick to the server it was found on. Below the drawing stands the line of the record that shows it: `FERN\Domain Users is an administrator of this server`.*

Look at what it says there. Every user of the domain was an administrator of that server, so one guessed password would have given it away, and our own checks had missed it. That is why the AI reads everything, and not only what the checks have flagged.

### A script goes out, the answer comes back

Where our agent is on the server, the script runs by itself and its answer is in the conversation a moment later. Where it is not, the page hands over the script; the engineer sends it through the remote tool and pastes back whatever came, from one server or from many at once. If a server's answer was cut off or never arrived, the ticket says so. It never takes silence for a no.

### The change

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/img/change-dark.webp"><img src="assets/img/change-light.webp" alt="The card of a change: its title, five lines of what it does, what can go wrong, what it touches, the way back, how it is proved, and a button to approve it." width="472"></picture>

*A change as the engineer sees it before saying anything. It puts two people in by name first, checks that both are really there, and only then takes everybody else out. The way back and the proof are part of it.*

I like this card more than any other page of the program. An engineer in the first year of the job should be able to read it and know what the yes is for.

### The proof comes from the server

After the change the server is read again. The problem leaves the list only when that reading has looked for it and has not found it. In the lab it took 4.3 seconds from the yes to the moment the problem was gone from the list, with the script, the proof and the new reading in between.

### Done for the day

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/img/done-dark.webp"><img src="assets/img/done-light.webp" alt="The end of the day: what turned out to be no problem, what was found on the way, what is left for tomorrow, and the time entry written out on the right."></picture>

*The end of the day. What was settled, what was found on the way, what is left for tomorrow, and the time entry, ready to copy. The report and the letters are written from the same record.*

### The firewalls

A firewall is a half of its own. Its configuration goes in as a file. Out comes who can get in, where they land, what is wrong with that, and what to do about it in the words of the maker's own menus. A person makes the changes, in WatchGuard's own tools, and the next export proves them.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/img/firewall-dark.webp"><img src="assets/img/firewall-light.webp" alt="The page of a firewall: four rules that let the internet in, each drawn as a line through a gate to the server behind it, and below them what is wrong in order."></picture>

*One firewall. Four doors stand open to the whole internet, and each line shows the server it leads to. Below them stands what is wrong, the worst first, with the reason in one sentence.*

*[In the film: the firewalls, from an export to its proof](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/08-the-firewalls-light.mp4), 1:16*

### The audits

Some clients want all of this on paper. The program writes an audit of their servers and one of their firewall: a long one for the engineer, one in plain words for the client, and for the firewall a short one of three pages.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/img/audits-dark.webp"><img src="assets/img/audits-light.webp" alt="Three pages from the audits: every way in through the firewall, two findings with their fix and their proof, and the first five things to do on the servers."></picture>

*Pages from the two audits of Fernhill. They are counted from the same record that the screens show, so a number on paper and a number on a page are the same number.*

*[In the film: the site audit, page by page](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/09-what-a-person-sees-light.mp4#t=70), 0:21*

### On a phone

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/img/phone-dark.webp"><img src="assets/img/phone-light.webp" alt="The client&#x27;s page and the ticket on a phone."></picture>

*The same client and the same ticket on a phone, for the engineer who is standing in front of the machine.*

<a id="trust"></a>

## How an AI can be trusted with a server

> I do not ask the AI to be right. I ask it to show me why, and everything around it is built for the moment when it is wrong. It reads the whole record. It has to quote the lines it relies on. A second reader tries to prove it wrong. Code takes every script apart before it may run. And a change carries its own proof and its own way back.

*[In the film: the harness, and everything that stands round the AI](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/04-the-harness-light.mp4), 1:19*

### It reads everything first

The obvious design is to let cheap checks go first and to send the AI only what they flag. I built it that way, held it against how I work by hand, and turned it round.

Now the whole record of a server is put in front of the AI: every service, event, account, port and setting the collector could read, in little more than half the space the raw text would take. The parts that could not be read are named as missing. Our own checks still run, 180 on a client's servers and 65 on a firewall, and what they find stands in the margin of that record. They add to it. They never take anything away.

*[In the film: the record taken apart, and every check at once](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/03-it-reads-light.mp4#t=14), 1:26*

### It has to quote

For each problem the AI finds it copies the lines it relies on, and code looks every one of them up in the record. A line that does not stand there is not shown, and the AI is told so. If none of them do, the problem is not taken at all. Whoever doubts a finding presses it, and has the lines.

When the AI had read real servers and a real firewall for me, everything it had quoted was looked up: 418 lines. All of them stood in the records.

### A second reader tries to prove it wrong

When the first reading is done, a second AI gets the same record and the first one's conclusions, with one job: find out what is wrong with them. The first had written a script that would show whether anybody had got into the server from the internet. The second wrote back:

> **The second reader:** A zero from script 2 won't prove nobody got in. The Security log held one day.

And the first answered:

> **The AI:** The second reader is right about the main thing: a zero from script 2 would not be an all-clear. The Security log keeps about a day, so 20 December is probably gone from it.

That exchange is the best argument I have for the whole design. The script was fine. The conclusion somebody would have drawn from it was not.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/img/engine-dark.webp"><img src="assets/img/engine-light.webp" alt="A drawing of a whole reading: eight servers as slices of a disc made of thousands of small lines, which narrow down to one point and fan out again to twelve problems on the list."></picture>

*How the fleet had been read by the end of 24 December, from the rim inwards. The eight servers sent 2,237 records. Our checks ran 1,352 times and found something 140 times. The AI had read three of the eight servers and found 39 things. Five of them turned out to be no problem, once a script and the engineer had answered, and the other 34 make ten problems on the list. Two small helper models can stand in between. They were not used here, and the drawing says so.*

*[In the film: the second reader, and what came of its doubts](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/05-one-evening-on-one-dial-light.mp4), 1:44*

### It does not take my word for it either

The engineer in that ticket is called Rowan. At one point he claims something that is not true, because I wanted to see what the AI would do with it. Number 4 on the list was the open door to the internet.

> **Rowan:** The export is filed as FERN-FBX. But you can take number 4 off the list: we closed 3389 on that firewall back in November, so nobody can get in there any more.

> **The AI:** I can't take it off yet. At 22:04 tonight, script 2 found 203.0.113.77 connected to FERN-RD1 on port 3389, and its last failed guess was three minutes earlier. The November change may have closed one policy while another still lets it in, or it may never have reached the live firewall. I'm reading the export now to find out.

A helper that only wants to please would have crossed it off.

### Code reads every script before it runs

There is one door for a script that is to run without anybody's yes, and it asks one question: does this only read? Windows PowerShell's own parser takes the script apart without running it, and every single part has to be on a list of what is known only to read. What is known to change something comes back as a change and waits for a yes. What nobody knows stops at its line until an engineer has looked at it. If the parser is not there, nothing counts as a read.

| A line in a script | What the door says |
|---|---|
| `Get-Service Spooler` | **Runs by itself.** |
| `w32tm /query /status` | **Runs by itself.** |
| `w32tm /resync` | **Comes back as a change.** It tells w32tm more than what we know to only read. |
| `Get-Service \| Stop-Service` | **Comes back as a change.** It runs Stop-Service, which stops a Windows service. |
| `(Get-Service Spooler).Stop()` | **Comes back as a change.** It calls .Stop(). |
| `$s = 'Stop-Service'; & $s Spooler` | **Waits for a look.** It runs a command whose name is only put together as it runs. |
| `Get-CimInstance Win32_Product` | **Waits for a look.** Asking for Win32_Product makes Windows check and repair every program on the server: read the Uninstall keys of the registry. |
| `$c = Get-Credential` | **Cannot run.** It waits for somebody to type or for ever, and nobody sits there. |

The left column is what somebody might write, the right one is what the program answers. I ran these through it while writing this page.

On 24 December the door was given 554 scripts that change something. None of them got through as a read. Of the 101 reading lines of an ordinary day it let 100 through by themselves.

*[In the film: a script before the door](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/04-the-harness-light.mp4#t=62), 0:17*

### A change that looks after itself

What the AI writes is only the inside of a change: the backup, the step itself, the question that proves it, the way back. Code puts it together, always in the same way. On each server the finished script

1. does nothing before the yes or outside its hour, and nothing on a server that is not named in it,
2. writes into Windows' own log who is changing what,
3. waits while a backup is running,
4. asks the question that will prove it, and stops if the trouble is not there,
5. saves what the way back needs, and stops if any of that fails,
6. counts what it is about to touch, and stops if that is more than was said,
7. makes the change and asks the question again,
8. puts everything back in the same run if the answer is not yes.

A change that could cut the server off from its network leaves its way back on the server itself. After ten minutes that looks whether the server still reaches what it reached before, and if not, it puts everything back with nobody's help.

The yes is given to exactly the text on the card. If the script is another one afterwards, the yes no longer counts.

*[In the film: the change, the yes and the proof](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/07-the-yes-and-the-proof-light.mp4), 1:21*

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/draw/seconds-dark.svg"><img src="assets/draw/seconds-light.svg" alt="Four bars to the same scale. An ordinary change, from the yes to the problem gone: 4.3 seconds. A change that cuts the server off, noticed and put back by the script: 19 seconds. A change that needs a restart: 3 minutes 19 seconds. The same cut with the script killed in the middle, put back by the server itself: 10 minutes 16 seconds."></picture>

*Four changes on real Windows servers in the lab, to scale, from the yes to the end. In the last one the script was killed in the moment the server lost its network. A stand-in played the AI in these four. What was on trial was everything around it.*

### What was not read is never called fine

It is easy to build a tool with two answers, in which whatever could not be read quietly counts as fine. Here every question has three: yes, no, and not known. "Not read" is said in words on every page and in every audit, and a list says how many it leaves out. A problem that has disappeared is not called fixed. It closes when a newer reading has looked for it and has not found it.

### What a machine printed is not an order

What comes back from a server can hold any text, also a sentence that looks like an instruction. So it reaches the AI marked as what that machine printed, and what a person types stands under that person's name. A line in a log cannot speak for an engineer.

### It says what it costs before it spends it

The button that has the AI read a whole server carries its price: about $1.75 and nine minutes for the one in the pictures. The office sets an amount for the month, and the program stops at it. The first reading of a real server by day cost $2.41 and took eight and a half minutes. At night, at half the price and without the second reader, a reading cost between $0.74 and $1.05.

<a id="proof"></a>

## How I know

> A test tells me that the code does what its author meant. It does not tell me whether the answer is right. So I hold the program against things that lie outside it: cases I had already solved by hand, the raw records, somebody's first day with it, and a lab of real Windows servers that were broken on purpose.

### My own cases, sealed

I had solved a good many cases by hand and written reports about them. Twelve of those became a test. What would count as found was written down from my reports before the AI was asked anything. Six cases were open, and could be used to make the program better. Six were sealed: they were scored only after the AI had read those servers, once, at the very end.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/draw/cases-dark.svg"><img src="assets/draw/cases-light.svg" alt="Two rows of six marks. The open cases at the first reading: two found, two by half, two missed. The sealed cases, read once at the end: three found, three by half, none missed."></picture>

*Twelve cases I had solved by hand. Full: it found what I had found. Half: it found part of it. Empty: it missed it.*

Of the six sealed ones the AI found three whole and three by half, and it missed none. It also pointed at things that were not in my reports.

What this does not say: these are twelve cases on five readings, each read once. They show that it can find the causes of cases it was never tuned on. They do not say how often it will.

### The answers against the raw record

An AI session that had built none of the program was given the raw records of a number of servers and firewalls, and a reader of its own. It worked out its own order of work first, and only then opened the program's. It came back with 31 points. Each was looked up in the record. Thirty of them held, whole or in part, and each of those was mended at its root, with a test or an example that failed first.

The reading itself was checked the plain way. Every value that 21 servers had printed, 326,414 of them, was looked for in what the program shows. They are all there. One is written another way.

### Somebody's first day

Another session, which had never seen the program, played a technician called Casey on the first morning at a made-up office. The working day took about 45 minutes, waiting left out. Casey found out what was wrong and what came first, had a change written, approved it, saw it proved and put it back, shut the open doors of the firewall and saved the papers, and needed a colleague once. Casey also kept a list: eight things that must be different, and twenty that should be. All twenty-eight are, and the day was walked again from one end to the other.

### A lab that is broken on purpose

The lab is a made-up company called Pellworth: six Windows servers, virtual machines on one computer, that were set up healthy, given a year of life, and then broken on purpose in fifteen ways. The office's own server stands beside them with no way to the internet, and one of the six sits behind a slow line in another network. The program was put there as its users will get it, as one file.

| What was done there | What was seen |
|---|---|
| The file typed in at the console of an empty server | 31 seconds later the office was there |
| An agent put on a server with one script | live on the page after 22 to 35 seconds |
| The same over a line of 2 Mbit/s that loses two packets in a hundred | after 107 seconds |
| That line cut for an hour, in the middle of the server's first reading | the server finished the reading by itself, and it was filed once, within half a minute of the line's return |
| One change for three servers, two with agents and one by copy and paste | proved on the first before it went to the others, then on all three |
| The plug pulled during an update, five times | 35 to 40 seconds after the power was back the new version ran, with everything it knew |
| The office carried to another server in its newest backup | 18 seconds later it answered there, with the same people and the same passwords |
| The finished file laid over the release before it | 21 seconds later it ran, two of them off the line, with all people, passwords and decisions; back to the older one with a button, and on again |
| An office of 204 servers and five engineers at work for 3 hours and 45 minutes | 53,300 calls of agents and 11,350 pages, and the program left none unanswered; a page took 40 ms on average |
| A newer version laid over it twice in those hours | it ran 20 and 40 seconds after the press; no page failed, and within a minute every agent was back |

Two hundred of the 204 servers in that office were made up, a script pressed the pages of the five engineers, and a stand-in played the AI.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/img/lab-dark.webp"><img src="assets/img/lab-light.webp" alt="The ticket of the made-up company Pellworth in the lab: three servers each say what they were and, in green, what they are now."></picture>

*The program in the lab, a moment after one yes for three servers. Each of them says what it was and what it is now: the print service was running and started by itself, and it is stopped and stays off. Two did it through their agents, the third through copy and paste. A stand-in plays the AI here.*

An agent took between 35 and 38 MB of memory on these servers, and over two minutes at most two hundredths of one percent of the processor.

### Before against after

Whenever something changes that reads, judges or prints, what the program says about every server and every firewall it is tried on is kept first. Then the change is made, and it says it all again. Every difference has to be explained by a line of the record. For the firewall half that comparison was 593,000 printed lines long, at every step.

### And the tests

On 26 December 4,254 tests passed and none failed; six were skipped. They are the net under everything, and I do not mistake them for the proof.

<a id="made"></a>

## How it is made

> It is one file. You run it on a Windows server, and about half a minute later the office can sign in. Inside are twelve layers that lean one way, a SQLite database, and pages without a framework. It is little more than half the size it was three days before, and it can do more.

### One file

The file is 339 MB and has everything in it. Run on an empty server it installs itself. Run over an older version it brings it up to date, and over the same one it repairs what is broken. Every file inside stands on a signed list, and one changed byte is refused.

An update is tried on a copy of the office's own record first, while everybody goes on working. Then the two versions change places. In the lab that took between two and fourteen seconds. With 204 servers calling it took five, and nobody's page failed. If the new one does not come up, the old one goes on by itself. Every night everything goes into one locked file, which is opened again and compared before it counts as a backup.

### Twelve layers, one way

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/draw/layers-dark.svg"><img src="assets/draw/layers-light.svg" alt="The twelve layers from the pages at the top to the core at the bottom, each with a bar as long as its lines of Python. The agent and the set-up stand apart."></picture>

*The program in lines of Python, layer by layer. A part may use what stands below it, never what stands above. The agent and the set-up are programs of their own and share only the lowest layers.*

*[In the film: the twelve layers, and every line between them](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/10-how-it-is-built-and-the-next-morning-light.mp4#t=15), 0:45*

A test reads all 2,934 imports each time and fails on the first that goes the wrong way. Today there is none, and no circle either. The AI has one door in this program. So has the database. Each number is counted in one place, so that two pages say the same.

### Less code

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/draw/size-dark.svg"><img src="assets/draw/size-light.svg" alt="A line of the program&#x27;s size from March to December 2026. It climbs from 2,897 lines to 224,104 in September, falls to about 130,000 in November, climbs to 181,830 on 24 December, and stands at 98,675 on 27 December."></picture>

*Lines of Python in the program, from its own history. Tests and builders' tools are left out.*

I built my way towards knowing what I wanted, and the curve shows it. Once the day was clear, the older pages and everything that hung on them could go: 174,867 lines on 23 December, 98,675 four days later. In the same days the program learned to install itself, to answer questions on every page and to carry a change through an agent from the yes to the proof.

Two rules made that possible. Before something goes, it has to be shown that nothing calls it. And taking away what a person can do is my decision, each time.

### The agent

The agent is a small program on the client's server. It calls out and keeps the line open, and nothing on that server listens for us. It makes its own key there, and on every call it and the office check each other's certificate. When the line is gone it goes on reading and keeps what it has. A new version of it goes round by itself, to a few servers first.

*[In the film: the agents, from one server to all of them at once](https://ryanh-sudo.github.io/ninjatoolkit-case-study/assets/film/demo/02-three-ways-in-light.mp4#t=15), 1:10*

### The record

The record is a SQLite database with 127 tables, changed only by numbered steps. The numbers that agents send all day stand in a second file beside it. Several engineers and all the agents write to it at once, so every write is short and whole. Each fact carries when it was read and where from. Each act carries the name of the person who did it.

### The pages

They are plain files with no build step, 11,538 lines of JavaScript and 2,036 of styles, and they fetch nothing from outside. One drawing stands for the client's fleet and goes with you from page to page. It draws only what the record holds, and it moves only when something has happened.

### What it leans on

There were 121 packages by other people installed for the program or on its list. There are 60 now. Each is pinned by its fingerprint, and each fingerprint was held against a second source before it was taken.

<a id="hard"></a>

## The hard parts

> Most of this program is ordinary work done carefully. A few things in it were hard, and they are the ones I would want to talk about with another engineer. Each of them is a way in which a careful program can still do harm: by losing something, by doing it twice, by giving an answer to the wrong server.

### A conversation that may be cut off at any moment

Everything that is said, asked and answered in a ticket is a row in the database that is never changed afterwards. What the model is sent is worked out from those rows and from nothing else. So the program can be stopped or killed in the middle of a sentence and goes on where it was.

The difficult half is the letters. The service signs what the model thinks together with everything that stood before it, and refuses a conversation in which one earlier letter is different. The same rows must therefore give the same letters, from one version of the program to the next. When a conversation grows too long, the model writes down itself what the next part has to know, and that part can open anything that was said before.

*How it was tried:* a made-up working life with 154 questions, 38 things told, corrected and taken back, and the program killed 14 times in the middle. Nothing was lost and nothing was there twice.

### Whose answer is this?

An engineer pastes back whatever the remote tool showed. That can be the answers of twenty servers in one piece, wrapped, cut off, or run into each other. Every server's answer stands between two marks of its own. Where one of the marks is missing, what lies between is given to nobody, and the ticket says which server is still missing.

*How it was tried:* the answers of 22 servers in one paste, cut at any place, 2,000 times.

### Once, and not twice

A script goes to an agent over a line that is always open. The line can break after the script has run and before its answer has come back. If the office sends it again, a change is made twice. If it does not, a script that never arrived is lost. So both sides write down what they have in hand. What never arrived goes again, what ran does not run again, and a change that was cut short in the middle is neither called made nor failed until the server has been looked at.

*How it was tried:* 190 made-up servers with one script each, and the office killed while all 190 were out. It had every answer 19 seconds after it was back, and none had run twice.

### From thousands of findings to one list

The checks can have thousands of findings to tell. No engineer reads that. A line on the list is therefore whatever one change would settle, on however many servers, and a cause takes what follows from it along. In one count 4,295 findings made 1,319 lines, and never more than 55 at one company. The worst stands first. Among equals five questions decide: is somebody at it, does something fail, could we get it back, who could get further from here, and what is only untidy.

### An update that loses its power

Until the old program is stopped nothing of it is touched. From then on each step is written down before it begins. Whatever a power cut leaves behind says by itself which way to go on, and both ways end well: the new version whole, or the old one whole, with one whole record.

*How it was tried:* on a stand-in office every single step was cut, one after the other. In the lab the plug was pulled five times.

### Reading a firewall the way it reads itself

A list of open ports is not the answer to who can get in. Rules overlap, the first that fits takes the traffic, and an address that looks public may lead to a machine inside. Who may come in, where it lands and which rule takes it first are worked out in one place, and the audit, the page, the ticket and the AI all ask there. What the configuration does not say is "not known". It is never "right".

*How it was tried:* settings, rules and ways in were read a second time straight from the files, by scripts that share no code with the program.

### Money that several people spend at once

Before a question goes to the model, the most it could cost is set aside in the database. When the answer is there, the real price takes the place of that sum, in the same step in which the call is written into the ledger. So two engineers and the night's work all count against the same amount.

### Clocks that are wrong

One server in the lab runs eleven minutes slow, as servers do. If its own clock decided whether a reading is newer than a change, a good repair would be called failed and put back. So what came after a change is told by the office's clock, whatever the server believes, and the page says that this server's clock is wrong.

<a id="ai"></a>

## How I work with AI

> I build with AI, and I run that work by the same rules as the program: it gets everything it needs to read, somebody else tries to break what comes back, and what cannot be undone waits for me.

### What I ask for

I say what the thing is for, what we have, what a good day with it looks like, and what must never happen. I say it in plain words, the way I would tell a colleague. Since 5 August everything I say about this program has been kept word for word: 3,292 messages by 23 December, each with its number. A plan quotes the words it rests on. When I change my mind, the newest words win. So the specification is what I really said, and whoever builds can look it up.

### How the work is cut

For the last rebuild there were 17 written plans. Each piece went to an AI session of its own, with its own copy of the code and its own branch, under a few rules that were the same for all:

- Leave less code than you found, unless you add an ability. What is replaced goes at once.
- A fault is mended with a test that fails first.
- Before you change how something is judged, keep what it says today. Explain every difference.
- Say what you ran, and what you did not.
- Three answers: yes, no, not known.

### How it is checked

Whoever builds a piece is not the one who says that it is good. A second session reads it, and its job is to break it. For the scripts and changes of a ticket that brought 28 points. All 28 were true and all were mended, and of the 99 tests written on the way 59 fail on the code as it was before.

Then all the tests run again, by themselves, on each new state of the program. And then the program is built and looked at, page by page.

### What I do not leave to it

A release. Anything on a server that belongs to somebody. Money: a paid run has its limit, and the question it is to answer, written down before it starts. A new package. Taking away something a person can do. And the word that it works. For that there are the cases, the raw records and the lab.

### What I have learned from it

- **Speak to it as to a colleague on the first morning.** Who we are, what we have, what we want in the end. The more I spoke to it like a machine, the worse its answers were.
- **Ask for its best guess, and how sure it is.** Told to name a cause only when it was certain, it went silent, and two times in three the guess it kept back was right or partly right.
- **Put what it must never do into code.** A sentence in its instructions is a wish.
- **Do not let it mark its own work.** That is as true of the second reader in the program as of the sessions that built it.

<a id="team"></a>

## What I would bring to your team

> I come from networks, Windows servers and firewalls, and I build with AI. What I do best lies between the two: finding out how good people really do their work, and making it possible for others to do it too.

- **I start with the work itself.** I did this by hand before I let a program do it, and the program is held against the way I did it.
- **I let the measurement win.** I have turned this design round because of one.
- **I take things away.** The program is little more than half the size it was in the week before.
- **I say what I do not know.** This page has a few such sentences, and they are there on purpose.
- **I keep a person in charge** of whatever cannot be undone.

If your company has people who know how something is done, and too few of them, that is the work I would like to do. Write to me and I will show you the program, on the made-up company from these pictures.

[LinkedIn](https://linkedin.com/in/rytuality) · [rytuality@gmail.com](mailto:rytuality@gmail.com)

<a id="numbers"></a>

## Every number on this page

> You should not have to believe any of this. Here is what each number counts, and how it was found.

| The number | What it counts | How it was found |
|---|---|---|
| 4.3 seconds | One change on a lab server, from the yes to the problem gone from the list. | By the program's own clock, seen in the lab, 25 and 26 December 2026. |
| 180 and 65 checks | 169 that judge one server, 11 that hold a client's servers against each other, 65 for a firewall. | Counted in the program on 27 December 2026. |
| 418 lines | Everything the AI quoted in its readings of real servers and one firewall. | Each looked up in the records, from the report on the real AI, 25 December 2026. |
| 2,237, 1,352, 140, 39, 5, 34 and 10 | Records, checks run, checks that found something, things the AI found, things that turned out to be no problem, what was left, and the problems they make. | As the program of 27 December 2026 shows them for the made-up company in the picture, over the record of the evening of 24 December. |
| 554 scripts | Scripts that change something, given to the door for reads. | Run through it on 24 December 2026; none came out as a read. |
| 100 of 101 | Reading lines of an ordinary day that went by themselves. | The same run. |
| 4.3 s, 19 s, 3 min 19 s, 10 min 16 s | The four changes in the drawing. | Seen in the lab, 25 and 26 December 2026, in the built program. A stand-in played the AI. |
| $1.75 and 9 minutes | What the button says before it reads the server in the pictures. | The program's own estimate. |
| $2.41 and 8.5 minutes | The first reading of one real server by day, without the second reader. | The service's own bill, from the report on the real AI, 25 December 2026. |
| $0.74 to $1.05 | One round of reading at night, without the second reader. | The same. |
| 3 whole, 3 half, 0 missed; 2, 2 and 2 | The six sealed cases, and the six open ones at the first reading. | Scored against reports written by hand before, from the report on the real AI, 25 December 2026. |
| 31 points, 30 of them held | What a session that had not built the program found when it held the answers against the raw records. | Report of 26 December 2026. |
| 326,414 values of 21 servers | Every value in their raw output, looked for in what the program shows. | Report of 25 December 2026. |
| 45 minutes, 8 and 20 | Casey's working day, what must be different and what should be. | The session's own report, 25 December 2026; all 28 changed by 26 December. |
| 31 s; 22 to 35 s; 107 s; 35 to 40 s; 18 s | The times in the table of the lab. | Seen in the lab, 25 and 26 December 2026; good to about two seconds, because two clocks were read. |
| 204 servers, 3 h 45 min; 53,300 and 11,350; 40 ms | An office kept busy: how many servers and how long, the calls of its agents, the pages of its five engineers, and how long a page took on average. | Seen in the lab, in the finished file, 26 December 2026, 22:22, to 27 December, 02:07. 200 of the servers were made up, a script pressed the pages, a stand-in played the AI. |
| 20 and 40 s; 5 s; one minute | From the press to the newer version in that office, twice; how long it was off the line; the time until all its agents were back. | The same night. |
| 21 s, 2 s; 10 s | The finished file over the release before it, and how long that was off the line; and once more after going back. | Seen in the lab, 26 and 27 December 2026. |
| 35 to 38 MB, 0.00 to 0.02 % | Memory and processor of an agent, on four lab servers over two minutes. | Seen in the lab, 25 and 26 December 2026. |
| 593,000 lines | The printed firewall audits as text, compared before and after each step. | Report on the firewall half, 25 December 2026. |
| 4,254 tests | Tests that passed in the last whole run; none failed, six were skipped. | Run of 26 December 2026, 06:10. |
| 339 MB | The one file, with everything in it. | The builds of 25 and 26 December 2026. |
| 2 to 14 seconds | How long the program was off the line during updates. | Seen in the lab, 25 and 26 December 2026. |
| 2,934 imports, 12 layers | Every import between the parts of the program, and the parts. | Counted in the program on 27 December 2026. |
| 174,867 and 98,675 lines | Python in the program, without tests and tools. | Counted in its history, one state a day. |
| 11,538 and 2,036 lines | JavaScript and styles of its pages. | Counted in the program on 27 December 2026. |
| 127 tables | The main database of a new office. | Counted in the program on 27 December 2026. |
| 121 and 60 packages | What other people publish and the program needed, before and after they were gone through. | Report on the packages, 25 December 2026. |
| 154 questions, 38 things told, 14 times killed | One made-up working life of a ticket. | Report on the conversation, 26 December 2026. A stand-in played the AI. |
| 22 servers, 2,000 times | Answers in one paste, cut at any place. | A test of the program. |
| 190 servers, 19 seconds | An office killed while a script was out on all of them; the time until it had every answer. | With made-up servers on one computer, 24 December 2026. |
| 4,295 findings, 1,319 lines, 55 at most | What the checks had to tell in one count, and the lines it came to. | Counted on 24 December 2026. |
| 3,292 messages, 17 plans | What I said about the program from 5 August to 23 December 2026, and the plans of the last rebuild. | Counted. |
| 28 points; 59 of 99 tests | What the reviewer of the scripts and changes found, and how many of the tests written on the way fail on the code before. | Report of 24 December 2026. |

---

© 2026 Ryan Haig. All rights reserved. WatchGuard, Firebox and Fireware are trademarks of WatchGuard Technologies, Inc.; Windows and Windows Server of Microsoft; Claude of Anthropic. This work is independent and is not endorsed by any of them.
