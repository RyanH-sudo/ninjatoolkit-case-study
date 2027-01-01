# Eleven faults on seven servers. All of them true, and none of them the cause

A case study by Ryan Haig, AI Solutions Architect and Forward Deployed Engineer, eMazzanti Technologies. December 2026.

*The same as a page, with its film: [ryanh-sudo.github.io/ninjatoolkit-case-study](https://ryanh-sudo.github.io/ninjatoolkit-case-study/)*

On a Monday at 07:40 sixty-two people sign in and find empty desktops. The VPN lets nobody in. The backups have failed since Friday. Every server says that something else is wrong, and every one of them is right.

NinjaToolKit One is built for that morning. It reads a company's Windows servers and its WatchGuard firewalls whole, and keeps each fact with the server that said it. An AI reads every line, looks for the one cause behind the many faults, and has to show the lines it stands on. A second reader tries to prove it wrong. Then the AI writes the repair, and a person says yes. The server proves that it worked, or takes the change back.

Ryan Haig built it between 6 March and 29 December 2026 for the engineers of the IT company he works for. The vision, the decisions, the knowledge of the trade and the testing are his, and AI wrote the code under his direction.

This is how it works: the real formula, the real number and the real reason, and beside each hard thing a sentence for everybody. What was tried and lost is here too. What isn't proved yet says so.

*The company in these chapters, Larkmoor, and its bad Monday are scripted. The mechanisms, the code and the measurements are real.*

## What it changes for an office and its clients

- **One run reads every server.** Each lands under its own client, or the program asks, with its reason.
- **An all-clear means that somebody looked.** Where nobody could, the report says "not known", and what would settle it.
- **Nothing changes on a server without a person's yes.** Each change brings its backup, its proof and its way back, and where there is no way back, it says so first.
- **Work can be put down and picked up,** the next morning or by a colleague, and nobody explains it twice.
- **The client gets a paper that can be checked.** Behind each finding stand the server or the rule it came from, and the next audit shows what has been put right.

## Two minutes

Read the twenty-three headlines, one after the other: they tell the whole story. If there is a minute left, open chapter 14 at its tree. That is the place where an AI is stopped.

## The disciplines this took, and where each is at work

| Discipline | Where it is at work | Chapter |
|---|---|---|
| Data engineering | Decides which of two servers called DC01 is speaking, turns 80 MB of console text into typed facts, and reads a firewall's file with a ledger of all it doesn't read | [1](#c1), [3](#c3), [4](#c4) |
| Systems administration | A collector that comes home from a sick server of any version since 2012, and 183 checks that know how Windows behaves | [2](#c2), [7](#c7) |
| Database design | One file that a whole office and its agents write to at once, and that no kill has torn | [5](#c5) |
| Graph engineering | Links between servers, each with its proof, and the places where two of them disagree | [6](#c6) |
| Network security | Proves by arithmetic which firewall rules can never act, and follows a way in from the internet to the program that answers | [8](#c8), [6](#c6) |
| Statistics | Learns from the servers themselves which values are only noise | [9](#c9) |
| Inference | A transformer of twelve layers, written out on NumPy, that finds the machines nobody remembers | [10](#c10) |
| Decision models | Turns a probability into a hint, and never into a decision | [11](#c11) |
| Harness and loop engineering | Decides what the AI sees, what it must prove and what it may spend, and carries its work through a power cut | [12](#c12), [13](#c13) |
| Evaluation | Holds two designs against the same fifty cases, and says how much a small number is worth | [12](#c12), [21](#c21) |
| Safety engineering | A gate that lets only reading scripts pass by themselves, and a change that takes itself back | [14](#c14) |
| Integration | Lets three other AIs work inside through MCP, and leaves the yes with the person | [15](#c15) |
| Cryptography | Two halves of a proof before a word is said, and a backup that shuts when one piece is swapped | [16](#c16) |
| Release engineering | An update that was cut at each of its 73 operations, and a list on which every package is on trial | [17](#c17), [20](#c20) |
| Graphics | One mesh, bent by a shader from a ring into a map, with no library behind it | [18](#c18) |
| Forward deployed engineering | Starts from an engineer's day in the office, and ends with a paper a client can check | [19](#c19), [1](#c1), [23](#c23) |
| Architecture | Twelve layers with not one import against the grain, and a place that waits for what comes next | [22](#c22), [23](#c23) |

---

<a id="c1"></a>

**1 · DATA ENGINEERING**

## Two servers are called DC01. Only the one that proves it is filed

Two companies each have a server called DC01. Both sit in a domain called corp.local. Both have the address 192.168.1.10. One reading comes in and says: I am DC01. Whose is it? Every name in it is true, and none of them answers the question. So where a name could mean two, the program doesn't go by the name. It asks for a number that nobody chose.

![Same name, same address, same domain. The directory’s own number agrees to the last digit for only one of them.](assets/loops/c01.webp)

*Same name, same address, same domain. The directory’s own number agrees to the last digit for only one of them.*

### The problem

Everything that follows stands on this one step. If a server lands under the wrong client, the audit is wrong, the approval goes to the wrong person, and a repair written for one company is looked at beside another company's machines. The mistake is silent too. A page with the wrong server on it looks exactly like a page with the right one.

And names in this trade lie with a clear conscience. An installer suggests DC01, so there are many of them. A small office picks corp.local because a guide used it. The private address ranges repeat in every building of the world. A company gets renamed in one system and not in the next. Windows itself shortens: the old NetBIOS form of a name is its first part, cut at 15 characters.

### What was weighed

| | |
|---|---|
| The address | Tried first. Measured in October 2026 on some three dozen real firewall exports: on nearly nine in ten the subnet led to more than one client, and on about one in six it named **the wrong one**. |
| How alike two names are | Good for typing slips. But a rule that files at 78.6 % alike files a stranger too, and says nothing while it does. |
| Let the AI decide | It might be right nearly always. Here "nearly" is the whole problem, and the evidence is a number that either matches or doesn't. |
| Ask a person every time | Always right, and nobody would drop in a whole fleet twice. |
| Prove it, or ask | More code. A question appears only where proof ends, with its reason, and is asked once. |

### The decision

It came from firewalls first. An export is a file, and a file is called whatever somebody typed. On 27 October 2026 Ryan put it in one sentence: "I could name the firewall Dragon Ball Z. You're not going to find a client Dragon Ball Z." On 3 November the last guess about firewalls was taken out of the code. An engineer says whose it is, and nothing else does.

On 24 December servers got the same strictness. A site name that was almost right, a domain of the same name, a familiar name on a stranger's machine: all three used to be enough. Since that day each of them is a question.

### How it works

The field calls this **entity resolution**: deciding which records speak of the same thing. Usually it ends in a score. Here it ends in one of three words: yes, no, or nobody can tell.

Two numbers count. The first is the hardware's own, the **UUID** a maker or a hypervisor burns into a machine. The second belongs to the directory, the **SID**, which Windows rolls once when a domain is born: `S-1-5-21-` and three numbers of 32 bits each, 96 bits in all. Two companies can both choose corp.local. They don't both roll the same 96 bits.

`same(a, b) = yes, if UUIDₐ = UUIDᵦ · else SIDₐ ∩ SIDᵦ ≠ ∅, if both are known · else no, if both UUIDs are known · else: nobody can tell`

That is nearly word for word the program's own code:

```python
def same(self, other):
    """Whether two of one name are one machine; None where nothing tells. In one directory a name is there once."""
    if self.number and self.number == other.number:
        return True
    if self.directory and other.directory:
        return bool(self.directory & other.directory)
    return False if self.number and other.number else None
```

The third line of it carries a piece of the trade. A server that is set up anew gets new hardware numbers, but within one directory a name exists only once. So the same name in the same directory is the same server, even in a new body. And a UUID of all zeros or all ones isn't a number at all. Some makers never fill it in, and the program treats it as not read.

Around this core stands an order in which proof is accepted:

1. Somebody said it before. That answer holds for the very machine it was given for, not for every machine of that name.
2. The company's monitoring tool says it stands at that client, by the client's own name or by a site the device list has under it, and the machine already on record there isn't another one.
3. It is the machine already on record, by its UUID or by its name in the same directory.
4. It belongs to the directory of one client's servers, by the SID.
5. Its name stands on one client's list alone, and nothing says otherwise.

What is left is a question. These answers are the program's own, asked about two made-up companies that both have a DC01 in corp.local:

| What the reading brings | What the program says |
|---|---|
| Only the name | "DC01 stands on the lists of Fernhill Supply and Larkmoor" · asks |
| The UUID on record | Fernhill Supply · "it is the server we hold there" |
| A new server, Larkmoor's SID | Larkmoor · "it belongs to the directory of their servers" |
| A new server, only corp.local | "...in a domain called corp.local too, but nothing shows that it is the same one" · asks |
| A new server, its site written "Larkmor" | "It could be Larkmoor, under another name" · asks |

In the last row a likeness is still measured. From 75 % on (the score is rapidfuzz's WRatio, which forgives typing slips and a different order of words), a client is *offered* as an answer. By itself it is never taken as one.

**The device list has rules of its own.** The trade calls it the roster: every machine the monitoring tool knows, each with its company and its site. It arrives as a spreadsheet, and it goes in whole or not at all, in one write. Whatever a person decided outranks it: a server somebody moved stays where it was put, however often the list says otherwise. A server missing from the new list isn't deleted, it is asked about. And a company nobody knows gets a second look: if every server it has belongs to one client who has just vanished from the list, it is probably that client under a new name. Probably, so it is asked.

### What it proved

| | |
|---|---|
| Five captures of November and December, with the device list | every server filed, **not one question** |
| A whole capture | placed in 0.2 seconds |
| Joining firewalls by address | wrong on about one in six, so an address proves nothing here any more |

One gap was found late and closed on 29 December, the day of the release. If one client has two servers of the same name, the device list calls both by the right company, and the second would have taken the first one's place. Now the hardware number is looked at there too, and somebody is asked.

What it can't do: a server whose hardware number is blank and which belongs to no domain can only be known by its name. Then the program says so, and a person decides.

### What it means in the office

An engineer drops in one file from the whole company and gets every server under its client, without sorting anything. Now and then there's one question, with the reason beside it, and it's never asked again. For the owner it is the floor everything stands on: what a client reads in a report was measured on that client's machines, and when a server is filed, the program says what put it there: a number, a list, or somebody's word.

---

<a id="c2"></a>

**2 · SYSTEMS, RELIABILITY**

## 3,896 lines of PowerShell that may not fail on Server 2012

Put a question to a sick server and it may refuse, or it may simply never answer. The second is worse. In our case the domain controller DC2 has locked itself away: some questions it still answers, some it refuses, and nobody can say beforehand which one it will leave hanging. A script that waits politely waits all night, and in the morning there's nothing. This one asks, waits a measured time, writes down that no answer came, and goes on to the next question. It comes back with everything the server could still say.

![Thirty-six sections, and a clock on every question. One hangs and is left behind, and the others arrive.](assets/loops/c02.webp)

*Thirty-six sections, and a clock on every question. One hangs and is left behind, and the others arrive.*

### The problem

One script has to read a Windows server whole: hardware, disks, services, who may do what, updates, certificates, DNS, the directory, the guests on a Hyper-V host. It has to do that on Server 2012 with PowerShell 3 and on Server 2025 with PowerShell 5.1, on a bare machine and on a controller with six roles. Nobody sits beside it. The remote management tool starts it, and shows the output only when the last process it started has ended. One child left behind, and a finished run looks like one that never ends.

And it may change nothing. Some questions in Windows are not innocent. `Win32_Product`, the obvious way to list installed programs, makes Windows check every one of them and repair what it thinks is broken. On somebody's working server that isn't a question, it's an event.

### What was weighed

| | |
|---|---|
| Keep printing text for people | The older collector did. Its readable output then had to be guessed back into facts by patterns, one for each kind of line. |
| One parent process that watches a child | Tried in several versions. It guards against a hang, but it lost more answers than it saved. |
| Tight budgets, so that it is quick | Tried too. A slow server then came back with holes: the questions at the end were never asked. |
| One process, a limit on each question, a budget on top | Slower on a sick server. Built to come back every time, and to say what it didn't get. |

### The decision

The idea is Ryan's, of 25 September 2026: "imagine we made a new PS1 script, extremely detailed [...] and it structured the data before in the output." So the work moves to where the knowledge is. The server itself says "this is a number of bytes", instead of a program guessing it later from a column.

The second decision came on 19 October, while a run was still going: "Accurate snapshots are more important [than] quick ones." It turned the limits around. They no longer say how long a good server needs. They say how long the slowest honest server has ever needed, with room above it.

The third is a rule from December: no changed collector goes out before it has run whole, beside the one before it, on every Windows version it will meet.

### How it works

**Every question has a clock.** Each query that can block runs in a second runspace, a small PowerShell of its own inside the same process. The first one waits for it, but only so long:

```powershell
$h = $ps.BeginInvoke()
if (-not $h.AsyncWaitHandle.WaitOne($Seconds * 1000)) {
    [void]$ps.BeginStop($null, $null)
    $script:Ntk.Runspace = $null          # the busy runspace is abandoned; the next query opens a new one
    Add-NtkSlow $Label ($Seconds * 1000)
    throw (New-Object TimeoutException ('no answer in {0} s' -f $Seconds))
}
```

The comment holds the point. A hung call can't always be ended. It can be left behind. Windows' own tools run as processes of their own, with their input closed, and at the limit they are stopped together with everything they started.

**The clocks are nested.** Each one catches what the smaller one misses:

`one query: 20 s × patience 3 · one section: 330 s, then nothing more is asked in it · all sections: 1,800 s, then no new one is begun`

A section's clock is looked at before each question, so one long question may run past it, but no second one follows. There is a last clock for one special case. Started from the old 32-bit PowerShell, the script has to work through a 64-bit child to see the real Windows folders. That child is watched, and stopped after 2,700 seconds.

"Patience" is one number at the top of the script, and it multiplies nearly every limit at once. Where twenty seconds are too few, a question has a base of its own, taken from what real servers needed. Windows Update gets 120 seconds to read its own list and 180 to ask its server, times three: 360 and 540.

**Every section ends with a sentence about itself.** There are 36 of them, and each closes with one of five words:

| | |
|---|---|
| `ok` | read, and here it is |
| `empty` | asked, and there is nothing |
| `not_applicable` | this server has no such role |
| `unavailable` | couldn't be asked, with the reason |
| `failed` | asked, and it went wrong, with the error |

Beside the word stand the way that was used, the milliseconds, the number of records and every question that took five seconds or more. The difference between `empty` and `failed` looks small here. In chapter 7 it decides whether a server may be called healthy.

**A record is one line.** `NTK6`, then JSON, in plain ASCII. A name with an umlaut travels as `\u00fc`, so that no console and no tool on the way can bend it. This one is made up, in the real shape:

```
NTK6 {"s":"ntk6/1","run":"5b0d…","tok":"","host":"LARK-DC2","seq":214,"sec":"dns_server","kind":"dns_a","d":{…}}
```

`seq` counts without a gap, and even that needed care. The number is taken only once the record exists, so a record that can't be made leaves no hole behind. The very last record counts all others and itself. If a paste is cut, the count gives it away.

**It prints observations, never verdicts.** "Source: Local CMOS Clock", not "wrong". What is wrong gets decided later, where the whole fleet is known, and where a rule can be improved without going back to a single server.

**The order is part of the design.** A controller first tells what it knows by itself, and only then asks its directory. The slowest tests of the directory come last. Two questions in a row without an answer, and the directory counts as silent: what is left is named, not waited for. A server with a dead directory still brings home its disks, its logs and its services.

### What it proved

On 29 December 2026 the release's version ran in a lab beside the older one, on the same machines, as the system account, the way the management tool runs it:

| | |
|---|---|
| Server 2012, 2012 R2, 2016, 2019, 2022, 2025, Windows 11 | **45 of 45 runs** ended by themselves |
| What the older one told and the new one doesn't, list by list | nothing, but for what was left out on purpose |
| A directory held silent, on three machines | the old one hadn't ended after 600 s on any of them; the new one was home after **397, 472 and 486** |
| Sections with a closing word, one run from each of the seven | 36 of 36, every time |
| An ordinary run | 24 to 202 seconds, 207 to 362 KB of text |

One detail shows the scale of care. Management tools carry only so long a script. So the program takes the comments and indents out before it hands the file over, 276,481 characters become 209,238, and a test compares both versions word for word with PowerShell's own reader.

What it doesn't prove: the lab had no way out to Microsoft. How the script lives with a long list of waiting updates is known from earlier versions, whose limits it has. And when this was written, the monitoring tool itself had not yet carried this version.

### What it means in the office

One script for every server, whatever its age, and one run for all of them. What comes back is complete, or it says exactly what is missing and why. Nobody signs in to a client's server just to look something up, and having been looked at changes nothing on it. All that stays is one small folder with what its own last three runs read, in case an answer gets lost on the way.

---

<a id="c3"></a>

**3 · DATA ENGINEERING**

## 80 MB of console output, and every number knows which server said it

A whole company's servers come back as one text. It is what a console prints: one line after another, eighty million characters, some of the lines broken in two by the width of a window, the end perhaps missing. Less than nine seconds later it is 55,812 typed facts, and each of them knows which server said it, in which section, as which record. The first server is ready after a quarter of a second, while the rest is still being read.

![One line of a server’s answer falls apart at its commas. A console had broken it in two, and the reader closes it.](assets/loops/c03.webp)

*One line of a server’s answer falls apart at its commas. A console had broken it in two, and the reader closes it.*

### The problem

The monitoring tool can carry a script to every server and carry the text back. That is a great gift, and it's all there is. No file, no channel, no receipt, only text in a window that an engineer copies.

Text like that gets hurt on the way. An older console breaks a long line at its own width and drops the spaces that stood at the break. A paste ends where the mouse let go. One tool writes UTF-16, the next UTF-8, a third leaves the zero bytes in. Between two answers stands a sentence of the tool itself. One machine sent nothing at all, and that is information too. Whoever reads this carelessly doesn't get an error. They get a server with fewer disks than it has.

### What was weighed

| | |
|---|---|
| Patterns over readable text | The way until the autumn of 2026. It works until Windows writes a word differently, and then it is wrong without noticing. |
| One large JSON document for each server | One broken character, and the whole server is lost. |
| Let the AI read the raw text | It does read every line later. But a count must be a count, and the same tomorrow as today. |
| One record a line, under a contract | More work on both ends. In return every line stands or falls alone. |

### The decision

"It structured the data before in the output. [...] and the way it's structured makes it extremely easy to parse." That is Ryan's sentence of 25 September 2026, and the format follows it. Three weeks later he gave the reader its measure: ingestion has to run quickly, but what counts most is "parsing that and making sure everything is 100%". So the reader was built to be fast, and above all never to say more than it knows.

### How it works

**1. The drop is a stream.** The text is cut at the lines the tool puts over each machine, and it is read machine by machine. As soon as a server's last record arrives, that server is handed on and stored, in one short write of its own. Whoever watches sees them land.

**2. Broken lines are healed first.** When a console breaks a long record, every row of it is as wide as the window was. Nobody says how wide. But within one run it was always the same window, so the commonest row length is the answer:

`w = argmax count(length of row)     line₀ = "" ,  lineₙ = pad( lineₙ₋₁ + rowₙ , n · w )`

The padding is what makes it exact. If a space stood at the break, the console swallowed it, and the row is one short. Filled up to the width, the space is back in its place. The rows count as one line only if the result is whole JSON. If not, they stay as they came.

```python
wide = max(seen, key=lambda w: (seen[w], w))
for n, row in enumerate(body[a:b], 1):
    line += row
    if row.endswith("}") and _is_whole(line):
        out.append(line)
        done = a + n
        break
    line = line.ljust(wide * n)
```

**3. Every line passes a border.** The record has eight fields, each with its type, and nothing beyond them is let in: the format's version, the run, its token, the host, a counter from 1, the section, the kind, and then the content. Where a content has a fixed shape it is checked again: a table must have as many values in each row as it has columns, a status must be one of five words. Every other observation is kept as it came. What doesn't fit is refused with its reason, and the refusal is counted.

**4. A password is taken out on the way.** Where one is recognized, in the command line of a service or a task for instance, its value goes before the line is stored, in the text and in the fact made from it. That there is one, and where, stays visible. It's something to change.

**5. A run is whole only if it can prove it.**

`whole ⇔ begin ∧ end ∧ end.records = n ∧ seq = 1, 2, … n ∧ nothing refused`

One of these missing, and the run is kept, marked and explained: "no end record: cut in section certificates (127 records)". A section whose last line counts more records than arrived has lost some, and answers for nothing from then on. This is the difference between "no certificate expires" and "we don't have the list of certificates".

**6. A later reading is laid into the older one, section by section.** Not every reading is a full one. After a change the program reads again only what the change touched. The new section takes the place of the old one if it answered. If it didn't, the old one stays, with its date, and the new silence is written beside it. If a single fact can't be read any more that could be read before, the old section stays once more. When it happens a second time, that is how it is now.

So a server's record is a mosaic, and every stone in it carries the second it was laid.

**7. Whatever is worked out from it knows by whom.** The result of a slow calculation is kept under two fingerprints: one of what went in, and one of the compiled code that did the work.

`key = SHA-256(input) · SHA-256(bytecode, names, constants)`

Change one line of a reader, and everything it ever worked out is worked out again. Change a comment, and nothing is. Nobody has to remember to raise a version number, and forgetting it was once the likeliest way to look at old answers with new eyes.

In the case this is where the thread begins. On DC1 a fact says that files.larkmoor.example is 10.20.4.33. On DC2 it is 10.20.4.31. Both are read correctly, and both are kept under the server that said them. Someone who "cleans" data would have left one.

### What it proved

Measured on 29 December 2026 with the release's own reader, on runs from the lab's Windows servers:

| | |
|---|---|
| 80.1 MB in one drop, built from seven real lab runs repeated under made-up names | 73,337 records become 55,812 facts in **8.6 seconds** (reading alone, without the storing); the first server after 0.24 |
| The same drop, each of its 250 servers read a second time by itself | **250 of 250** the same, fact for fact. None has taken anything from its neighbour |
| One run, cut at **2,000** random places, each cut read again | never once called whole; **not one wrong fact**. Five cuts fell before the first record had ended, and gave nothing |
| The same run, broken by a window of 80, 120 and 237 characters | 321 of 321 records, every fact the same, in 0.07 seconds |
| Its shape at a width of 80 | 4,798 rows where 321 lines had been |

The lab is small, and the text of a working fleet is richer. That is why the measure of the reader isn't its speed. It's the two thousand cuts.

### What it means in the office

Any way back will do. Through the monitoring tool, out of a chat window, by hand from a screen: what an engineer pastes is understood, or the program says what is missing. And when a page says that 41 GB are free on a disk, somebody can ask who said so and when, and gets an answer.

---

<a id="c4"></a>

**4 · DATA ENGINEERING**

## 3,172 element paths, each one read or left out for a written reason

A Firebox writes its whole life into one XML file. Larkmoor's has 1.9 million characters and 55,907 elements, nested up to the last timer of the last proxy. The usual way to read such a file is to take the parts one knows and walk past the others in silence. This reader keeps a ledger. 3,172 different places have been seen in real exports, and beside each stands what becomes of it: read, or not read, and then why. A place nobody has ever seen is called out by its name.

![The tree that grows out of one exported file. Each branch is read, or has its reason. The orange one is new, and is named.](assets/loops/c04.webp)

*The tree that grows out of one exported file. Each branch is read, or has its reason. The orange one is new, and is named.*

### The problem

What a parser doesn't know, it can't miss. An audit says "no weak encryption found", and it is true of the tunnels it looked at. That there is a second kind of tunnel, in another branch of the file, isn't said anywhere, because nobody noticed. The sentence is correct and the client is not safe.

The file makes it easy to go wrong. The same switch is written `1` in one place and `true` in another. A choice may be an empty element: `<deny/>`, with nothing in it, is the whole answer. A policy stands there twice, once as a person drew it and once as the machine runs it. And a switch that is missing can mean off, or it can mean that this version doesn't write it.

### What was weighed

| | |
|---|---|
| Read what the audit needs | Quick, and blind to its own gaps. |
| List what the code mentions | Done first, in October 2026: 875 paths counted as "read". The number was wrong, as it turned out. A path named in code isn't a value that arrives. |
| Hand the whole file to the AI | It can read it. It can't promise that it used every line, and the audit must say the same thing twice. |
| Measure what the program really reads | A strange tool had to be built for it. It is the only answer that can be checked. |

### The decision

The parser was written from scratch, into a model of plain data that knows nothing about XML. Before the older reader went, both ran side by side over 53 real exports: 2,356 policies, 6,859 aliases, 6,805 services and 19,897 address checks. The comparison found one error, and it was in the old one. With that mended, the two agreed on every one of them.

Then, on 19 November, Ryan set the bar: "we want the audit strong and completed." The word that counted was *completed*. It needs somebody to say how much there is. So that same day the reading was measured for the first time instead of counted, and the measure was sobering: of 1,923 paths that carry a value, the program really used **341**. The day after it was 1,537, and nothing was left over without a reason.

### How it works

**The tool that measures.** A program can say which functions it calls. It can't say which values it has understood. So for this one purpose the XML library itself is swapped. Python's own parser runs without its fast C part, and its `Element` is replaced by one that writes down each time somebody takes its text, and who:

```python
@property
def text(self):
    f = sys._getframe(1)
    while f is not None and f.f_code.co_filename.endswith(("ElementTree.py", "ElementPath.py")):
        f = f.f_back
    where = f.f_code.co_filename.replace("\\", "/") if f is not None else ""
    ...
    if "/src/ntk/" in where and not census:
        _READ.add(self.path())
    return self.__dict__.get("_t")
```

It looks up the call stack, past the library, to whoever really asked. Then every export runs the way it runs for an engineer: read, judged by every check, laid out as an audit and as a page. A path counts as read when the program's own code took its value on that journey. A walk that only counts elements doesn't count as reading.

One thing this instrument couldn't see: `<deny/>` has no text that anybody could take. So choices like that got a reader of their own, which keeps them by their name.

**The ledger.** Its rows ship with the program:

| What becomes of a path | Paths |
|---|---|
| read | 1,547 |
| holds others, has no value of its own | 844 |
| empty in every export | 405 |
| not part of an audit, each with its reason | 352 |
| secret: said as "set", never shown | 24 |
| **together** | **3,172** |

Two more kinds exist in the code, "to state" and "to judge", for things an audit should say and doesn't yet. Both stand at zero, and a test keeps them there.

"Not part of an audit" isn't a rubbish bin. The reasons are written out: how an access point tunes its radio, how a window was arranged in the vendor's own tool, when a failover timer rings.

**A new firmware introduces itself.** Every export is held against the ledger as it comes in:

`unseen(export) = paths(export) − ledger`

For Larkmoor's file that is empty. Put a made-up `<quantum-tunnel>` into it, and the program answers with `profile/quantum-tunnel` and `profile/quantum-tunnel/mode`. This has already happened for real. In November an export of a newer Fireware arrived with eight kinds of element nobody had seen. All eight were named before anybody had asked.

**Missing is not off.** A switch has three states, on, off and not said, and the reader keeps them apart:

```python
def flag_at(el, path: str) -> Optional[bool]:
    """A switch, which WatchGuard writes as 1 and 0 or as true and false; None where it is neither."""
    return {"1": True, "true": True, "0": False, "false": False}.get((text_at(el, path) or "").lower())
```

For a setting a finding could rest on, that `None` travels on through the checks. In the end it's a sentence on the page: this export doesn't say.

**The file is a stranger's.** XML has old tricks, such as a few lines that unfold into gigabytes when they are read. The parser refuses entity declarations altogether, so there is nothing to unfold. What isn't a WatchGuard export is turned away before it is read.

**The numbers are the ones a person sees.** Fireware's own list leaves some policies out, those of the system and those of Mobile VPN. So the position in the file isn't the number on the screen. The parser counts as the screen counts. When a finding says "Rule 32", an engineer opens the vendor's tool and finds it in row 32.

### What it proved

| | |
|---|---|
| Real exports behind the ledger | 54, Fireware 12.5 to 2026.2 |
| Paths with a value that the program really used | 341 on the first day it was measured, 1,537 on the next |
| Without a status today | **0 of 3,172** |
| Larkmoor's export: 116 rules, 387 aliases, 188 services | read in about half a second and judged by all 65 checks in less than one, on a laptop (chapter 19 has the runs) |
| Every value in it, 36,370 | 32,850 read, 3,458 not part of an audit, 62 secrets, 0 unknown |

The engineer's copy of an audit prints that last count for its own export. So it tells not only what it found but how much it has looked at, and what it left aside.

What it can't promise: that a *meaning* is right. For some codes nobody has published one. They are shown as the file holds them, and the audit says so.

### What it means in the office

When a client asks "did you check everything?", there is an answer with a number in it. And when WatchGuard brings out a new version, the office learns about the new part from its own program, on the first file that has it.

---

<a id="c5"></a>

**5 · DATABASE DESIGN**

## One SQLite file for a whole office. Every write is there whole, or not at all

Fifty times in one test a program that was writing into the record was killed in the middle, by the operating system, without a warning. It wrote rows in pairs. When it was over, 419 pairs stood in the record, every one with both its halves. No damage, nothing to repair. The database that did this isn't a server in a rack. It is one file, and beside it stands a second one for the agents' measurements.

![An answer becomes a row in the table. Only then does anything act on it.](assets/loops/c05.webp)

*An answer becomes a row in the table. Only then does anything act on it.*

### The problem

One engineer and one database is a solved matter. This is something else. Several engineers work at once, some of them on the same client. An agent on each server reports its health every five minutes and its events every ten. A paste with a whole fleet in it comes in while somebody presses Yes. The AI writes down each step before anything acts on it. And all of that has to run on one Windows server of the company, where nobody has the job of looking after a database.

Four things may not happen. A page that waits because somebody else is writing. A note that vanishes because two people saved at the same second: in an older version two did, 0.6 seconds apart, and both were told it had worked. An entry somebody made, and nobody knows who. And after a power cut, a state that never existed.

### What was weighed

| | |
|---|---|
| A database server | Strong, and a second product: to install, patch, back up, give rights to. It would be looked after by the same people the program is supposed to relieve. |
| Files of JSON | Simple, and the last one to save wins. |
| SQLite, opened wherever it's needed | So it was: 13 places in 12 files, foreign keys on in one of them. |
| SQLite behind one door | All its strengths, and its one rule kept in one place. |

### The decision

On 14 October 2026 Ryan settled it in one line of his list: SQLite and the one program file stay. The study that followed put it this way: SQLite allows many readers and *one* writer at a time. That is a rule of the engine, not a defect. An office doesn't write much. It only must never hold the pen for long.

Four days later the 13 openings became one door. On 21 October the agents' measurements moved into a file of their own. That telemetry comes in day and night, and each piece of it had told every open page that something was new.

### How it works

**The door.** Every connection comes out of one module, and a reader isn't the same thing as a writer:

```python
def _readonly_uri(path) -> str:
    return "file:%s?mode=ro" % pathlib.Path(path).as_posix()
```

`mode=ro` is SQLite's own lock. A page that only shows something can't write, not even through a mistake: "attempt to write a readonly database".

**Readers never wait for the writer.** The engine keeps a write-ahead log (WAL). New rows go into the log first, and the main file stays as it was. Each reader sees the state that was committed when its read began:

`read(t) = every write committed before t, whole, and nothing of any other`

**A write is short and announces itself.**

```python
con.execute("BEGIN IMMEDIATE")
yield con
con.commit()
```

`BEGIN IMMEDIATE` takes the pen at the first moment instead of halfway through, so nobody has read something, thought about it, and is then refused. Nothing slow stands between those lines: no question to an AI, no network, no parsing. A fleet comes in as many small writes, one for each server.

**Two at the same row.** A reading that is joined to an older one takes time to work out, and in that time another one may land. So the older one carries a mark that changes with every write. Before storing, the program asks for it once more:

`store ⇔ mark(now) = mark(when I read)     else: read again, join again, at most five times, then say so`

```python
if con.execute("SELECT mark FROM scan_version WHERE scan_id = ?", (j.scan,)).fetchone()[0] != j.mark:
    continue                                             # another reading landed meanwhile: join it to that one
```

The field calls it optimistic concurrency. Nobody is locked out in advance, and nobody's work is overwritten.

**Two at the same button.** Where a press sets something in motion, the first one takes a lease on it. The second person doesn't start it again. They read who has started it, and how many seconds ago.

**Each row knows who wrote it.** When a writing connection opens, it hangs small triggers on every table with a column for the author. If a row comes in without one, the trigger puts in the person who is acting right now. So no piece of code has to remember it, and none can forget. What the program does by itself keeps the field empty, and empty means exactly that. The same mechanism carries the news: a commit says *what* has changed, and only then, after the commit, the open pages hear of it. Told a moment earlier, they'd look and find nothing.

**It grows in steps, and only forward.** The schema stands at version 124. A new record is built whole in one transaction. An older one gets the steps it lacks, each step a transaction together with its number, so a record is always exactly at one version. If a newer program has been there before, the older one refuses to write, and says which file to run. Before a new version of the program takes over, it does all this on a private copy first, and counts the rows no step may lose.

| | |
|---|---|
| Tables | 141, of them 130 in the office's file and 11 in the agents' |
| Declared `STRICT` | 115: a number column takes a number, and nothing that looks like one |
| Indexes | 167 |

**The engine itself was looked at.** In March 2026 SQLite's makers published a rare fault, present since 2010: two connections that write, or clear the log, at the very same instant could damage the file. It is mended from 3.51.3 on. The program carries its own SQLite with it, 3.53.4, and doesn't use whatever stands on the server.

### What it proved

Measured on 29 December 2026 with the release's own code, on a laptop:

| | |
|---|---|
| A new record, all 141 tables | built in 0.2 seconds |
| 6,000 writes from 16 and then 32 threads at once, eight readers beside them, over connections kept open as the serving program keeps them | **6,000 there, not one refused.** Half were done in 0.2 milliseconds, 95 of 100 in under 4. The unluckiest waited 3.9 seconds |
| A writer killed 50 times in mid-work | 419 pairs in the record, **0 torn**, the file whole after each |

One price is paid knowingly. With this setting a power cut never damages the file, but it can take the last moments before it. Where that would matter, at a change on a server, the server itself also writes down what it did. Chapter 14 tells how.

### What it means in the office

There is no database to look after. The company's whole memory of its clients is two files, which are sealed every night, opened again and counted. Everybody works in them at the same time, what a person entered carries that person's name, and moving the office to another server means carrying the program and one sealed backup.

---

<a id="c6"></a>

**6 · GRAPH ENGINEERING**

## Two controllers give two answers. The graph keeps both, each with its proof

Ask LARK-DC1 where the files are, and it says 10.20.4.33. Ask LARK-DC2, and it says 10.20.4.31. Each server is content with itself. No check on either of them turns red over it. The fault stands on no server at all, it stands *between* two of them, and that is where a list of servers never looks. A graph does.

![Two controllers, two answers for one name. The graph keeps both, each with the one who said it.](assets/loops/c06.webp)

*Two controllers, two answers for one name. The graph keeps both, each with the one who said it.*

### The problem

Sixty-two empty desktops are reported on the terminal server. The terminal server is fine. It leans on a name, the name on a controller, the controller on a virtual disk, the disk on a host. Somebody who works through machines one by one finds eleven faults that night, all of them true, and not the one that connects them.

A good engineer carries that map in the head: this one asks that one, that one runs on this. For one company it can be learned. For many it can't, and it's wrong the day after somebody moves a server. So it has to be drawn from what the servers themselves have said, and drawn again each time they say something new.

The danger is a map that looks sure. An arrow in a drawing is believed. If it was guessed, the next hour of work goes into the wrong machine.

### What was weighed

| | |
|---|---|
| A drawing kept by hand | Right on the day it is made. |
| A graph database | Built for millions of nodes. An office has thousands of links, and they fit into two tables beside everything else, in the same transaction. |
| Let the AI draw it while it reads | It would find most of it. But an arrow has to be there again tomorrow, with the same reason, for whoever clicks on it. |
| Links in code, each with its evidence; the AI pulls on them | The map stays dry and exact. The thinking happens on top of it. |

### The decision

The map came on 19 October 2026, the disagreements two weeks later. Ryan said on 6 November what it is for: "You have to follow the whole chain. And that's what graph engineering is [...] You pull the strings like a guitar, like a harp. You pluck them like a spider web." For a string to sound, it has to be fastened at both ends. That is the rule the map is built by: **no link without its proof, and where the records end, the link says so.**

### How it works

**1. Links.** Seven kinds, for every server: its domain controllers, the DNS servers it asks, its DHCP server, the host it runs on, the file servers it holds open, its zone at the firewall, its backup server. Each is a row with a sentence. This is the program's own output for four of Larkmoor's servers:

| Link | The sentence that is kept with it |
|---|---|
| RDS1 → DC2 | "LARK-RDS1 asks for names on its adapter Ethernet at 10.20.4.11 (LARK-DC2)" |
| DC2 → HV2 | "LARK-HV2 runs it as the VM DC2 (network card 00155D040B01)" |
| RDS1 → DC1 | "LARK-DC1's directory lists LARK-DC1.larkmoor.example (10.20.4.10) as a domain controller of larkmoor.example" |
| RDS1 → ? | "LARK-RDS1 is a Microsoft virtual machine; its host is not in the records" |

The last row is as valuable as the others. It's a hole with an address.

An address becomes a server only under one condition:

`at(ip) = the server, if exactly one server of the same client holds it · else nobody, and the reason`

There is one exception, and it has its own witness: a domain controller nobody has read yet counts as known when the directory itself lists it with that address.

**2. Seams.** That's the program's word for a place where two sides don't meet. Every fact that several servers hold about the same thing is laid side by side: a name, an address and its network card, a time source, a gateway, where a guest runs, the version of a group policy on each controller. Fifteen kinds in all, the client's own firewall among them.

`seam(thing) ⇔ more than one value among those who speak of it`

For the case it is one line, exactly as the code returns it:

```
Seam(topic='name', client='Larkmoor', subject='FILES.LARKMOOR.EXAMPLE (several addresses)',
     sides={'DNS answers': {'10.20.4.33': ['LARK-DC1'], '10.20.4.31': ['LARK-DC2']}})
```

Look at what isn't there. No "wrong", no "critical", no winner. Code can prove that the two differ. *Why* they differ stands in event 2095 on DC2, in no rule of ours, and somebody has to read it. That is the AI's part. The seam puts the finger on the place.

**3. Traps come first.** A machine that looks for contradictions finds a great many that aren't any. Each of these was met, measured and built in:

- **A network card that one server sees at four addresses or more** is a router's or a cloud platform's stand-in. It places nobody.
- **A replica in Hyper-V carries the same network card** as the machine it copies. The first map put guests on the host that only held their sleeping copy. Now every host with that card is ranked: the one where it runs, then a copy that is no replica, then the one the guest itself names.
- **A policy version of 65535** means "couldn't be read". The guard against it stood in the code and never fired, because it compared a number and the records brought a text. Two characters of quotation marks, eight false alarms.
- **A side with nothing on it** is missing, not different.

**4. Ways in.** The longest string runs from the internet inwards: the firewall's translation, the rule that lets it through, the address behind it, the server that holds the address, and whether anything there answers. The end of it has six states, and one more for what can't be verified:

```python
if not every:
    return NO_HOST, None
if not mine:
    return ELSEWHERE, None
if len(mine) > 1:
    return AMBIGUOUS, None
```

`LIVE`, `NOT_LISTENING` and `NOT_COLLECTED` follow after that, from the server's own list of listeners. `ELSEWHERE` is the state one doesn't think of until it is missing. Private addresses repeat in every company, and an address alone once led from one company's firewall to another company's server. Since then the match stays within one client, always, and the near miss is said as what it is.

At Larkmoor the string is whole. Any address on the internet, port 3389, an old rule made for a file server, 10.20.4.31, and there TermService listens: `LIVE`. The file server moved away on 3 December. The print server has its address now.

### What it proved

| | |
|---|---|
| Held against 124 findings that reading the same records through, line by line, had brought | what code lays out by itself, a card for each server and the seams between them, shows **114** of them, before any AI reads a line. It was 104 on the first try. Of the other ten, six stand in the records themselves, and four rest on something that is *missing*, which has no line to point at |
| The same on further records, 106 findings | **103** |
| The first time it was drawn over everything on record | 1,618 disagreements, and 1,001 of them were several names for one address that no server we had read holds, mostly what old workstations had left in DNS |
| After that lesson | those are one line a client, with their number; the 114 stayed 114 |
| Policy versions, compared between controllers | 9 disagreements before the quotation marks were seen, 1 after |

The third row is the lesson. Finding differences is easy. Among those addresses with several names there were 87 that do belong to a server, and they lay under a thousand that don't. Not burying them was the work.

### What it means in the office

"What happens if we switch this server off?" has an answer now, and behind every line of it stands who said so. A new engineer sees on the first day how a client hangs together. And in a client's audit a door to the internet isn't a port number. It's the whole way, from the street to the program that opens.

---

<a id="c7"></a>

**7 · SYSTEMS ADMINISTRATION, SECURITY**

## 248 checks, and a fourth answer: not known

A check looks for failed replication and finds none. Good news, or did nobody look? In many tools the two are the same green dot. Here they are two different answers. "Healthy" has to be earned by a reading. Where the reading is missing, the check says so, and says what would settle it. The most expensive sentence in this trade isn't "something is broken". It's "all fine", said about something nobody has read.

![The inside of one check, and the four answers it can end in.](assets/loops/c07.webp)

*The inside of one check, and the four answers it can end in.*

### The problem

An all-clear is the easiest thing in the world to produce by accident. A list that couldn't be read is empty, and an empty list holds no faults. A log that goes back six hours knows nothing of the last seven days. The backup product is installed, so there's a backup. None of this is a lie. It's a program treating "I saw nothing" as "there is nothing".

The opposite is just as bad. A checker that cries at everything is switched off in people's heads after a week. The rule has to know when it doesn't apply, and when the thing it found is meant to be so.

### What was weighed

| | |
|---|---|
| Two answers, pass and fail | What many lists do. Everything unclear has to be squeezed into one of the two, and it's usually squeezed into pass. |
| A score for the severity | Useful later, for the order. It doesn't say whether anybody looked. |
| Leave the judging to the AI | It judges what no rule foresees, and does it well. But what *can* be a rule should be one: the same every time, free, and there when the AI is switched off. |
| Four answers, each with a duty to explain itself | Each check gets harder to write. That is the point. |

### The decision

On 25 September 2026 Ryan described what was wrong with the checks as they stood: "It flags things that maybe it shouldn't be flagged." And: "It needs to be more descriptive rather than sounding off alarms." On 20 October the contract was written that every check, old or new, has to keep since. Fault, healthy, cannot be determined, not applicable. A fault carries the values it was decided on, what can happen because of it, the steps in the order they are done, and the question that would make it acceptable. "Yes, that's intended" is an answer too, if somebody is there to give it.

### How it works

**One check, four ways through.** Do the domain controllers still tell each other what has changed? These four sentences are the program's own:

| Outcome | What it says |
|---|---|
| Fault, high | "LARK-DC1 reports inbound failures from LARK-DC2 on 1 partition", with "status 8456 (The source server is currently rejecting replication requests), 61 consecutive failures" |
| Healthy | "No failure reported on the inbound partitions observed on this controller." |
| Cannot be determined | "Inbound replication status was not recorded." |
| Not applicable | "This server is not a domain controller." |

Read the second one again. *Reported*, *inbound*, *observed on this controller*. It claims exactly what was seen and not a word more. A controller can receive everything and send nothing, and then its partner has to say so.

Behind the first answer lies more trade than one would think. Replication runs partition by partition and in one direction at a time. Windows has two tools that report on it, `repadmin` and the directory's own partner records, and whoever simply adds them up counts the same link twice. If they contradict each other, the check doesn't pick one, it says that they do. If the partner is a guest on this very server and has been put to sleep, that is the reason, and it's named. And if the last success lies further back than the directory's own memory of deleted objects, the fault turns critical and the advice turns around: isolate, don't repair, get help before anything is forced.

**The rule that takes back an all-clear.** A check names what its answer stands on. After it has decided, one function holds the answer against what was really read:

```python
def settled(r):
    if r.outcome == Outcome.HEALTHY or r.extra.get("unproven"):
        return _replace(r, outcome=Outcome.UNDETERMINED, why="", reason=why, extra={})
```

It runs whenever a needed reading didn't arrive, or when a log doesn't reach back the seven days that were counted.

`healthy ∧ (not read ∨ too short) → not known        fault → stays a fault, its counts are minimums`

The rule is lopsided on purpose. A gap can hide a fault. It can't invent one. So a fault that was found stands, and only its title changes, from "in seven days" to "in the last 31 hours", if that's as far as the log goes.

**Two sentences that aren't allowed.** *We looked for remote tools by name and found none* isn't "there are none". No list is whole, so it counts as not known. And *a backup product is there* isn't "backups work". Being there isn't working. Such an answer is called "there, not proven", until somebody has seen a result.

**A check that breaks isn't silent.** If one runs into an error, the error is recorded, that check answers "cannot be determined", and the next one goes on. A check that gives no answer at all is in breach of its contract, and that shows on the page.

**A check is proved before it ships.** For every answer it says it can give, there has to be an example that gives it: a small made-up server with the reason beside it. A check with a "not applicable" nobody has shown doesn't pass. Neither does a fault without its evidence, or a condition without its question.

`∀ outcome o a check may give: ∃ an example that must come out as o`

**What the 248 are.** 183 look at a server, from the clock to certificates, from shares anybody may write to, to what Microsoft's own baseline asks. 65 look at a firewall. Twelve more look at a company's servers side by side, because some faults only exist between them.

**Published standards are held as data.** Microsoft's own security baseline for Windows Server is in the program setting by setting, 361 of them. What each one should be is written in Microsoft's little language, and it can differ with the server's job:

```
AllowNullSessionFallback     dc: OneOf(Equals(0), Equals(null))     nist: CM-6
```

So the program has a parser for that language and works each expression out against what the server said. A value nobody read is "not collected" and never a pass. The last column leads on to a control of NIST SP 800-53, and from there into the audits. A fault at the firewall also gets its technique in MITRE ATT&CK, where there is one that truly fits.

Such lists grow old, and a list that is out of date is an all-clear waiting to happen. So each carries the day it was read and how long it may be trusted: 45 days for the vulnerabilities that CISA lists as exploited. After that it can still accuse a firmware. It can no longer clear one.

**One check looks ten years ahead.** Whoever records encrypted traffic today can open it once a quantum computer can break today's keys. So one check asks whether a server offers a key exchange first that holds against that, and if it doesn't, what stands in the way: the version of Windows, an update, a policy. Windows doesn't write down which exchange a connection really used. So "ready" means *offered first*, and the check says no more than that.

And in the case? The checks find what they have a rule for: replication with 8456, the thousands of refused sign-ins, Remote Desktop open to the world, the backup that hasn't run. Event 2095, the line in which DC2 writes down what has happened to it, is in none of them. Code finds the damage, and it costs nothing. The cause of that night is in no rule, and that is why there's somebody behind it who reads.

### What it proved

Counted and run on 29 December 2026 with the release:

| | |
|---|---|
| Labelled examples for the 248 | **1,198**, and every one comes out as labelled |
| Among them | 424 faults, 313 healthy, 306 not known, 155 not applicable |
| The fewest for one check, and the most | 2 and 17 |
| All 183 on twelve made-up servers | 2,196 answers in 0.2 to 0.5 seconds: 179 faults, 974 healthy, 280 not known, 763 don't apply |
| The cost of a run | nothing. No AI has seen a line by then |

280 times in 2,196, about one answer in eight, the program says it doesn't know. A tool with two answers would have had to call each of them something else.

What the examples don't prove is that a rule is *wise*. Whether 10 % free is too little depends on what the disk is for. That's why each fault carries the question that could settle it, and a person can give the answer once and for all.

### What it means in the office

A green line in a client's report is worth something, because the program could have said "we don't know" and didn't. Where it does say so, the report names what's missing, and that is the list for the next visit. For the owner it means a plain thing: nobody in the company has to stand by an all-clear that nobody checked.

---

<a id="c8"></a>

**8 · NETWORK SECURITY, MATHEMATICS**

## Rule 32 lets the mail out. Rule 12 has already stopped it

In Larkmoor's firewall, rule 32 allows two servers to send mail to one partner. It is switched on. It is spelled correctly. As the rules stand it carries no message, and it can't: twenty places higher, rule 12 blocks mail from everywhere to everywhere outside, and a firewall stops reading at the first rule that fits. Nobody sees that by looking. A program can prove it.

![Who sends, to whom, on which port, at what hours: four lines, and on each of them rule 32 lies inside rule 12.](assets/loops/c08.webp)

*Who sends, to whom, on which port, at what hours: four lines, and on each of them rule 32 lies inside rule 12.*

### The problem

A rule base is written over ten years by people who never met. Everybody adds a line, hardly anybody takes one away, because nobody can say what would break. So it grows, and in the end each line is clear and the whole is not. Which lines still do something? Which one that looks like protection protects nothing?

The names don't help. WatchGuard calls the source list of a policy after the policy itself, `IN_VENDOR-SSH.1.from`, so two rules about the same computers never look alike. And what stands behind a name is an address, a network, a range, a whole zone, a group of users, or another name that leads on to the next.

### What was weighed

| | |
|---|---|
| Compare the names | Quick, and it found **0** covered rules in 53 real exports. The names were never equal. |
| Call every overlap a shadow | Finds plenty, and accuses the innocent. A narrow rule above a broad one is usually an exception somebody meant. |
| Ask a language model | It reads 116 rules well and can't promise anything about 2,080 pairs of them. A proof is wanted here, not an opinion. |
| Treat each rule as a set | More work: every name has to be followed to the numbers behind it. After that the answer is arithmetic. |

### The decision

On 10 November 2026 Ryan asked a question of three words: "shadows policies included?" Measured against the program's own older version, the answer was no: 25 covered pairs in the old one, none in the new. So from that day on no source and no destination is compared by its name any more, only by what stands behind the name. The new reading found 21 of the 25, and the four it left out were read one by one and were wrong. One of them was a rule that blocks from seven in the evening until seven in the morning, and so hides nothing that runs all day.

Four days later he missed the shadow rules on the page, and settled what they are for: "Those need to return as they are vital to human review of the policies." So it isn't a score in the background. The page and the audit name every pair, with both numbers and the sentence that says why.

### How it works

**A rule is a box with four sides:** who may send, to whom, on which port, and at what hours. An address is a number, a network is a stretch of numbers, and so is a range of ports.

`R = S × D × P × H`

`10.20.4.0/24 → [169083904, 169084159]`

One rule lies inside another when it does so on **all four** sides at once. That is the whole test, and it is what makes `32 ⊆ 12` a statement one can check with a pencil:

| | Rule 12, block | Rule 32, allow | inside? |
|---|---|---|---|
| Source | any | two servers | yes |
| Destination | everything outside | one partner's two addresses | yes |
| Port | TCP 25 | TCP 25 | yes |
| Hours | always | always | yes |

**First the names are followed to the end.** An alias may hold aliases, so the program walks down until it stands on addresses, and remembers where it has been so that a circle can't trap it. "Any" is not simply every address: any address *on the trusted interface* is kept as exactly that, and a user group stays bound to its group. A zone holds the networks the export itself gives it: those on its interfaces, the static routes through them, the VPN pools, the tunnels' far ends.

**Then it asks for a taker, piece by piece.** Rule 73 at Larkmoor is the finer case. It allows web traffic to one address on ports 80 and 443. No single rule above it covers both. But rule 43 takes port 80 and rule 45 takes port 443, so between them nothing is left. To see that, a rule is taken apart into every combination of its sources, destinations and ports, and each piece must find somebody above who takes it:

`b never acts  ⇐  ∀ (s, d, p) ∈ b   ∃ a above b :  s ∈ Sₐ ∧ d ∈ Dₐ ∧ p ∈ Pₐ ∧ H_b ⊆ Hₐ`

```python
for source, to, want in parts:
    found = [a for a in above if self._serves(a, want, b.service)
             and self._held(source, a.from_aliases) and self._held(to, a.to_aliases)]
    if not found:
        return ()
```

One piece without a taker, and the claim is dropped. This is the program's own code, and the empty answer in its last line is the important one.

**The arrow points one way on purpose.** If a network is taken half by one line and half by another, the test doesn't put the halves together, and says nothing. A name that leads nowhere is held by nobody. A zone may hold a computer; a computer never stands for its zone. One schedule lies inside another only if the upper rule is always on or both have the same. The arithmetic is IPv4's; an IPv6 address counts as held only by the very same one or by "any". Every doubt falls on the side of silence, so the list can be too short and is never invented.

**Five relations come out.** The research literature on firewall policies (Al-Shaer and Hamed) knows the first four, and the program reports each for what it is:

- **shadowed**: a rule above takes everything and does the opposite. Rule 32.
- **redundant**: a rule above takes everything and gives the same answer. Even then something can be lost. Where a plain packet filter stands above a proxy, the traffic gets through and nobody looks inside it, and the program says so.
- **generalization**: the broader rule comes later and acts differently. Usually an exception somebody meant, so it is shown for reading and never as a fault.
- **correlation**: two rules cross, and only their order decides.
- **consolidation**: the same rule twice for different sources. One could carry both.

A sixth reading was tried and thrown out. It called two rules one if they differed only in their service. It named 196 pairs in real rule bases, and not one was worth an engineer's minute: on a Firebox a policy *is* one service, so that is simply how they are written.

**And the order itself is doubted.** A Firebox can be set to sort its rules by its own logic. Then the list in the file doesn't prove who comes first, and the program says exactly that, together with the place in WatchGuard's own tool where one can ask.

### A grade that can be worked out by hand

An owner wants one number, and most such numbers can't be explained. This one can. Every kind of fault costs points in its area, 25 for a critical one down to 1 for a low one, and an area loses half its score with every 60 points:

`score = 100 · ½^(points / 60)`

Larkmoor's exposure has 58 points, so it stands at 51. The firewall as a whole is as good as its worst area, never the average, because nobody comes in through the average. And as long as one critical fault is open, the grade stays at 24 or below. Larkmoor has one open, so it reads 24. That rule is of 4 December: until then a firewall with an open critical fault could still be called moderate. And because an area halves instead of sinking to zero after a handful of faults, every repair still shows: with the forgotten rule switched off, Larkmoor's exposure goes from 51 to 65, and its grade from 24 to 64.

### What it proved

| | |
|---|---|
| Larkmoor, made up in the shape of a real rule base | 116 policies, 387 aliases, 188 services. 65 rules in force make 2,080 pairs, compared in **under a tenth of a second** on a laptop |
| What it says there | 1 shadowed, 2 redundant, 9 exceptions, 23 crossings, 2 that could be one |
| Every real export it is tested on, counted again on 29 December | 52 exports, some of them the same Firebox at two different times. 1,992 rules in force, 58,158 pairs: **146 rules that can never act**, four of them only because several rules above share the work |
| Where it refuses to answer | 6 of the 52, because there the Firebox sorts for itself. None of the 146 comes from these |

What it can't know is whether a rule is *used*. An export has no hit counts. So it never says "unused". It says "can never act", which is the stronger sentence, and the one that can be proved without a log.

### What it means in the office

Before anybody touches a client's firewall, there is a list of the rules that do nothing, each with the rule that makes it so. Cleaning up stops being a matter of courage. The client gets a rule base somebody can read again, and a mail rule that was written to work gets moved to where it does.

---

<a id="c9"></a>

**9 · STATISTICS**

## Read the same server twice, and one record in four is different

Of 236,086 records that could be laid beside themselves, 58,188 said something else at the second reading. Hardly any of that means anything. A clock had gone on, a counter had counted, a program had got another number. Somewhere in between stand the few that matter, and a program that shows all of them has shown nothing.

![One server, read again and again. What differs lights up, and what flickers alone goes dark. Three that moved together stay.](assets/loops/c09.webp)

*One server, read again and again. What differs lights up, and what flickers alone goes dark. Three that moved together stay.*

### The problem

A running server is never still. Every process has a number, and the number is new after each start. Memory rises and falls. Every scheduled task writes down when it last ran, every counter counts, every computer in the directory gets a new password about once a month. All of that is true, and none of it is news.

The few that matter look exactly the same in the file: a value was this, and now it is that. A service that was running and is now disabled. A task that runs as somebody else since last night. In a list of 58,188 they are not hidden by anybody. They drown.

### What was weighed

| | |
|---|---|
| A list of fields to ignore | What everybody does. It is finished on the day it is written, and wrong with the first product nobody thought of. |
| A threshold on how often a field changes | Close, and dangerous. A service that keeps stopping changes often too, and that is exactly the one to look at. |
| Ask a model | For every field of every record, every day: slow, dear, and a different answer on Tuesday. |
| Ask the servers | They have already answered. Two readings of the same machine say which values move by themselves, if the right question is put to them. |

### The decision

On 15 November 2026 Ryan described how the program should look after a fleet. It should know how a client is set up, notice a deviation from that, look into why, and then be able to say: "oh, well, this change is fine." The measure for it is of the same day, with one rule above it: **no list of such fields is written in it, not even a short one.** What is noise is worked out from the office's own readings, and worked out again every day.

### How it works

Two readings of one server are taken, and each record is matched with itself: its section, its kind, its own name. For every field three things are counted.

**1. Does it move at all?** In at least a tenth of the times it was seen twice, and it must have been seen twice at least thirty times.

`share(f) = changed / pairs ≥ 0.10,   pairs ≥ 30`

**2. Does it take many values?** More than eight across all servers. That is the line between a number and a *state*. Running, stopped, disabled: three values. However often a service flips between them, it is never noise.

**3. Does it move alone?** This is the question that does the work. Here is a service, made up, at three moments:

```
{"name":"Spooler", "state":"Running", "start":"Auto",     "pid":1288}
{"name":"Spooler", "state":"Running", "start":"Auto",     "pid":4120}    the number moved alone
{"name":"Spooler", "state":"Stopped", "start":"Disabled", "pid":0}       the record changed
```

Between the first and the second only the process number is different. That is the number's own business. Between the second and the third the number is different *because something happened*. So a field is noise only if, in at least eight of ten of its changes, everything that changed with it is noise too:

`alone(f) = (changes of f in which every other changed field ∈ M) / (all changes of f) ≥ 0.80`

Whoever reads that twice sees the trouble: M is the very set that is being looked for. The definition bites its own tail. So it is solved as a **fixed point**: begin by suspecting every field that passed the first two questions, put back each one that doesn't pass the third, and ask again, because now the set is smaller. As soon as nothing changes any more, and after six rounds at the latest, what is left stands.

`M₀ = all candidates,   Mₖ₊₁ = { f ∈ Mₖ : alone(f; Mₖ) ≥ 0.80 }`

It has to begin with everybody under suspicion, and that is the finer point. A process number and its memory always move together. Begin with an empty set, and neither could ever get in, because each is always seen in the company of the other. Begin with the full one, and they vouch for each other. In the run below it took two rounds and left 107 fields. The same rule begun with nobody under suspicion stops at 23. Mathematicians call the first the greatest fixed point and the second the least. The 84 fields between them are mostly those that move in company.

**A number that drifts gets a band.** If half of its changes stay within a factor of two, the field is a level, like memory or a count of events. How far it usually goes is measured as a ratio, and the band covers 95 of 100 changes, and never less than half again in either direction:

`band = max( 1.5,  exp( P₉₅ |ln(b / a)| ) )`

The logarithm makes doubling and halving the same distance. The band is measured and kept with the field. Nothing in the released program decides by it yet: today a level is set aside like any other noise.

**The clock that isn't one.** Sometimes hundreds of times move at once, and all by the same amount. No task ran and nobody edited anything: the instrument itself had moved, for instance because summer time had ended between the two readings. So if at least five records of one kind, and at least three in ten of those that moved, share the same step to the second, the step belongs to the reading and is taken out. A time that moved by anything else stays, for it may be a Group Policy that somebody changed.

**Then every record can be written without its noise,** and what is left gets a fingerprint, its *form*. Two records of one form say the same thing, on one server at two moments or on two servers that have never heard of each other. That gives a second measure for nothing: how many servers say exactly this, and how many of those with the same job.

### What it proved

Run again on 29 December 2026 with the released code, over a kept copy of a real record:

| | |
|---|---|
| Fields that could be compared | 669, and nobody had said a word about any of them |
| Found to move by themselves | **107**, of them 29 as levels with a band |
| Records laid beside themselves | n = 236,086 |
| Different as written | 58,188, one in four |
| Different once the noise is set aside | **7,407, three in a hundred** |
| Shifts of the instrument | found in nine of ten pairs of readings. With those taken out too, 6,802 are left |
| Records that say something of their own | **three in ten**, over the newest reading of every server in that copy, several hundred thousand records. The other seven say what another already said |

So 87 of 100 differences were the server breathing. What the measure *refused* says as much about it. The field that tells when a network address expires moves in every fifth case, and yet it was kept: too often something else on that card had changed with it. The state of a neighbour in the network moves as often, but it knows only a handful of words. It is a state, so it stays.

**What it isn't allowed to do.** It accuses nobody and it acquits nobody. Every server of an office can carry the same fault, and then the fault is the most common record of all. So a form that many share is never called healthy for it. In the released program the measure has two tasks. It decides what the small decision model of chapter 11 needn't be asked: what most servers with the same job say word for word goes past it. And beside each record that model points at, it writes how common the record is, here and everywhere. Nothing goes past the large model, which still gets every line.

And one honest border: the page that shows a *person* what changed between two readings uses a list of kinds that was put into words by hand, after servers had been read twice in one quiet night. A person needs to see "Service: running → stopped" and not a field name. The measuring is the machine's, the wording is ours.

**Beside it, the same thought in its simplest form,** in the watch that reads the event logs. Some signs are an alarm the first time. Others happen everywhere now and then, so for them each server is held against itself: something is said only if it hadn't happened there for a week, or if it comes five times or more *and* more than three times as often as on that server's usual day.

`speak  ⇔  usual = 0   or   ( n ≥ 5  and  n > 3 · usual )`

### What it means in the office

Nobody has time to read a list in which nine of ten lines are nothing. After the second such list nobody opens the third, and the one line that mattered was in it. Here the servers themselves say what is normal for them. And when a client brings a program nobody here has ever seen, it needs no update and no meeting: a few readings later its noise is known too.

---

<a id="c10"></a>

**10 · INFERENCE**

## A transformer in 491 lines of NumPy

A line in a server's log says: **Replication with NAS-02 failed.** Suppose no list in the company has ever heard of NAS-02. Code finds addresses, paths and accounts. To know that this word, in this sentence, is a machine, something has to read the sentence.

![The network’s own numbers for this sentence: where a name begins, and where it ends.](assets/loops/c10.webp)

*The network’s own numbers for this sentence: where a name begins, and where it ends.*

### The problem

Windows writes what matters in prose, and the names in that prose lead to machines nobody remembers. The text is a client's log, so it should not have to leave the server to be read. And whatever reads it runs beside a working server, so it may not take the machine for itself.

### What was weighed

| | |
|---|---|
| Patterns in code | They find `\\SRV\share`. In *Replication with NAS-02 failed* there is nothing for them to hold on to. They stayed, and they go first. |
| The large model | It reads everything later anyway. Sending every sentence twice costs money and sends the text out twice. |
| A small extraction model on PyTorch | The right model with the wrong luggage: a second Python, a second program and 48 more packages on somebody else's server. |

### The decision

Keep the model, leave the luggage. The model is GLiNER 2.5, published by Fastino AI, in its small size. For two months the reader had run as a second program beside the first, and it worked. But it was 901 MB in 5,903 files, to be trusted and kept up to date for one small task. On 25 December 2026 all of that went. What stayed are the publisher's weights, 73.9 million numbers in one file, and the arithmetic that turns them into an answer. That arithmetic is written out in the program itself, on NumPy, which can reckon with tables of numbers and knows nothing of neural networks. The whole of it is now about 330 MB in some forty files, and nearly all of that is the weights.

What the 73.9 million numbers mean, nobody can read off them. What is done with them can now be read from top to bottom in an afternoon.

### How it works

**1. It opens the file, and trusts nothing in it.** The weights lie in a *safetensors* file: eight bytes that say how long the list is, the list, then nothing but numbers. Each of the model's three files is held against its SHA-256 before it is opened, and none of them can carry code. The tables are mapped into memory from the disk and never copied, so Windows can take that memory back at any time.

**2. It cuts.** A word becomes the pieces the model knows, out of a table of 128,000, and of all ways to cut it the likeliest wins (Viterbi). NAS-02 is three pieces.

`best[end] = max over start ( best[start] + score(piece) )`

**3. It lays the question beside the text.** The four kinds of thing it looks for stand in front of the sentence, each with a description: a computer, a service, a database, a device. So the question is read by the same network as the text. The other three kinds are there for a reason that was found by measuring, and it comes below.

**4. It looks.** In each of twelve layers every piece asks every other, with six heads at once. This is DeBERTa v3, and it scores a pair three times: what I ask against what you offer, what I ask against how far away you are, and how far away I am against what you offer.

`score(i, j) = ( qᵢ·kⱼ + qᵢ·d(i→j) + d(j→i)·kⱼ ) / √(3w),   w = 64`

```python
score = query @ key.swapaxes(1, 2)
score += np.take_along_axis(query @ distance_offers, ahead, 2)
score += np.take_along_axis(key @ distance_asks, back, 2).swapaxes(1, 2)
taken = (softmax(score / self._scale) @ value).swapaxes(0, 1).reshape(x.shape)
```

Those are the program's own lines. The 3 under the root stands for the three ways a pair is scored. Up to 128 pieces away, every distance has a row of its own in the table. Beyond that several share one, on a logarithmic scale: three of them at 300 pieces, six at 500. The farther away a word stands, the less it matters where exactly.

**5. It bends.** Between the layers sits a curve called GELU, x times the share of a normal distribution that lies below x. It needs the error function, which NumPy hasn't got. So it is taken from a handbook of 1964, Abramowitz and Stegun, formula 7.1.26, five terms, right to 0.00000015. The program works it out sixteen rows at a time, because then the numbers stay in the processor's own small memory. That is the same result to the last bit, two to four times as fast.

**6. It decides where a name begins and where it ends.** Five words have six places between and around them. The network thinks in those places and not in the words. Each place is weighed as a beginning and as an end; then the best pairs of places are weighed once more as a whole, with their length and with the words between them:

`sure = σ( start + end + whole + (Inside[end] − Inside[start]) / √length )`

*Inside* is a running sum. Whatever lies between two places is one subtraction, however long the stretch. And there is one more output: for each kind the network can say *there is nothing of that here*, and then no stretch gets any score at all.

Before NAS-02 the network says 0.983, after it 0.962, and the stretch as a whole gets 0.979. The drawing is no illustration. Its threads and curves are the numbers of that one run. (In the same run it takes *Replication* for a service, at 0.919. That is what the other three kinds are for.)

**7. A long text goes through in windows** of 384 words, 64 of them read again in the next, so that a name on the edge stands whole at least once. If marks overlap, those win that are surest *together*, not the one that is surest alone. The trade calls that weighted interval scheduling, and a short table settles it exactly.

### Where it stands in the program

It is a process of its own: the program starts itself a second time, below normal priority, on two threads, and ends it when nobody has asked for a while, so that its memory goes back to the server. A hook inside the interpreter forbids it every socket; since none of its files can carry code, that is the second lock and not the first. It gets no key and no setting. If it hangs, it is stopped, the reading goes on without it, and the page says so.

And it is asked very little, on purpose. Code first sorts out the sentences in which a word looks like a machine's name and is none that anybody knows. What was 45 sentences a server became 4.7.

### What it proved

| | |
|---|---|
| Beside its publisher's own version on PyTorch | **3,158 of 3,159** readings the same, over 16,515 names, the scores within 0.00005. Both add a full stop to a text that has none. In 14 of the 3,158 the other counts it to the name and ours doesn't. The one that differs is explained too: there the other takes that full stop for a name of its own, and so cuts the real one in two |
| Time for a reading | 389 ms against 421 for PyTorch, both at the lowest priority on a machine under full load. On a quiet laptop a short sentence takes 0.2 seconds |
| What it takes | about 390 MB, two seconds to start |
| What it needed before, and doesn't now | a second Python, a second program, 48 packages |
| Does it take a wrong word for a machine? | tuned on one half of the data, scored on the other: false ones fell from **37 to 5** |
| Does it find them all? | No. Of 153 names in that second half that we know to be machines, it finds 68, at the 0.9 it has to be sure of |

The fall from 37 to 5 is what the three extra kinds are for. Asked only for computers, the model called half the hardware a computer. Asked at the same time for services, databases and devices, it had somewhere to put them. The price stands in the last line: before, it had found 90.

### What it doesn't do

It never decides anything. It finds four in ten of the machines we know of, and hardly ever takes a wrong word for one. That is little, and it is enough, because of where it is used: its marks lie beside the record as a hint, the record itself stays whole, and the large model reads every sentence anyway. A miss costs nothing. A false name would send somebody looking for a machine that doesn't exist, so that is the side on which it had to be strict. Over one full run in December, once three of Windows' own words had been taken off its plate, it added two machines no list had known, and none that wasn't one.

### What it means in the office

A neural network looks for the names in a client's logs, and for that step not one word leaves the building. There is no graphics card, no subscription and no second program to look after. And sometimes a machine turns up that everybody had forgotten: the old storage box a server still calls every night.

---

<a id="c11"></a>

**11 · DECISION MODELS**

## The model says 0.70. The program writes it down and decides nothing

There are models that don't talk. They get a question with a fixed set of answers and return a number for each: how likely it is that this one is true. Such a model is quick, costs almost nothing, and always answers in the same shape. It is the most tempting part one can build into a program like this, because a number looks like a decision. This chapter is about keeping it from becoming one.

![A probability over each record, and the plane that cuts at 0.70. The values in the picture are an example.](assets/loops/c11.webp)

*A probability over each record, and the plane that cuts at 0.70. The values in the picture are an example.*

### The problem

A server's reading has a few thousand records. An experienced engineer looks down them, stops at a few, and couldn't put into rules why. A backup task that runs as a person who has left. A driver from a company that no longer exists. No single check knows these, for each of them happens once.

The large model finds them too, because it reads everything. But it helps anybody who has to read a great deal if somebody was there before and laid slips of paper between the pages. The question is what such a slip may be worth, and what happens when it lies in the wrong place.

### What was weighed

| | |
|---|---|
| Let it sort out what the large model needn't read | Saves the most money. And whatever it misses is gone for good, without anybody ever knowing. |
| Let it answer by itself where it is sure | Planned, built, and tried in November. See below. |
| Do without it | Safe. But then nobody ever learns whether it helps. |
| Let it point, and nothing else | It lays slips between the pages. The pages stay, all of them. |

### The decision

On 17 October 2026 Ryan set the aim: "We want the highest possible accuracy using Jev and Gliner and AI." Jev is such a decision model, made by TypeSafe and run by them. Three days before he had set the condition: no client's data at any risk. On 27 October he approved the way that satisfies both, and it holds to this day: **a decision model outside the house sees a stand-in for every name the office knows of a client: the company's own, its machines' and its domains'.**

What it may *do* was then settled by two trials in November. In the first it was given 439 pairs of a claim and the line quoted for it, and asked three things of each. Does the line support the claim? Does the claim add something? Does it go past the point? Then code looked for a threshold above which its yes could be trusted without a second look. **There was none, for any of the three.**

The second trial asked for less. Which records of a server are plain routine, so that the large model needn't read them? Four hundred records, half of them fine and half of them behind a real finding. Among the forty it was surest were routine, **seven were faults.** Whoever had let it clear the desk would have thrown those seven away.

The yardstick both times was the large model's own careful reading. So what was measured is how far the small one agrees with the large one, and not truth itself. It was enough to decide by. The switch that would have let it settle something stayed off, and later the switch went too.

That is the reason for the design as it stands. It was meant to decide. It was measured, and since then it points.

### How it works

**One state, many questions.** The state is a sentence about the server: what it is and what it does. The questions are its records, sixty to a request, four requests at a time. Each is a small question of its own about the same state, which is how its maker advises asking, and so each gets a number of its own:

*This is one record of that server. Would an experienced engineer stop at it and look closer?*

Beside it stands what counts as yes (something in it fails, is left over, is set badly or could be misused, or doesn't belong there) and what counts as no (it is what a healthy server that does this job shows).

**Before it goes out, the names go.** Here is a made-up record of Larkmoor, and the same record as the program would send it, taken from its own code:

```
run_as LARKMOOR\j.marlow   actions robocopy \\LARK-FS3\erp D:\Copy /MIR   target 10.20.4.33
run_as CLIENT-01\somebody  actions robocopy \\HOST-002\erp D:\Copy /MIR   target 10.254.4.33
```

The names come from the program's own record, the company's, its machines' and its domains', and are not guessed by another model. HOST-002 is the same machine in every record, so what belongs together stays together. A person whose account the records name becomes "somebody", because who it is changes nothing. The address keeps its shape: two computers in one network are still in one network afterwards, only no longer in that one. And before the request leaves, the finished text is searched once more for the names the map holds. If a single one is still there, **nothing is sent.** What nobody in the office ever wrote down, the map can't know: a supplier's name in the middle of a path goes out as it stands.

The large model is a different matter. It has to work with the servers as they are called, so it reads the record itself, with passwords taken out. A client for whom that isn't wanted is switched off, and then nothing of theirs goes to a model outside the house.

**The version is nailed down.** The request names an exact version, never "the latest". If another one answers, the answer is thrown away, for a line drawn through one model's numbers means nothing for another's.

```python
if getattr(provider, "hosted", False) and answered != model:
    raise DecisionError("drift", ...)
```

**It isn't asked twice.** What it has weighed is kept under a fingerprint of what the record says, without what moves by itself. When the server is read again, only what now says something else goes out. What most servers with the same job say word for word isn't asked at all, and that is counted, not assumed (chapter 9).

**At 0.70 the slip is laid.** At most 25 for a server, the surest first. Each goes to the large model with the record's own words and one more fact that no model supplies, because code can count it: on how many servers exactly the same stands. The large model gets every record of the server all the same, with slip and without.

### Why a probability is not a decision

Suppose the model were good. It finds eight of ten records that matter, and accuses only one in ten of those that don't. That sounds like a tool one could rely on. But on a real server only a few in a hundred matter. Four is the best estimate we have, and that number decides:

`P(it matters | it was marked) = 0.8 · 0.04 / ( 0.8 · 0.04 + 0.1 · 0.96 ) = 0.25`

Three slips of four would lie in the wrong place. Not because the model is poor, but because what it looks for is rare. That is Bayes' rule, and it holds for every alarm, every scanner and every model that is ever let loose on healthy machines. A program that acted on such a mark would do the wrong thing three times out of four, and do it with a probability beside it.

If the mark only means *look here first*, the same numbers are fine. Three glances for nothing, one for something, and nothing lost, since everything is read anyway. **So the harm a wrong answer can do was taken out first, and only then was the answer let in.**

### What it proved

| | |
|---|---|
| Three questions about a claim and its quote | n = 439. Agreement 72.7, 74.5 and 50.1 %. No threshold held, so it settles nothing |
| Which records are plain routine? | n = 400. Of its 40 surest, 7 were faults. So it takes nothing off anybody's desk |
| Is its number honest? | Over those and 40 more 0.70 was the highest it ever went. It said that 197 times and was right in 149: **76 of 100** |
| What it costs | $0.042 for a million tokens. The 439 pairs, three questions each, came to **less than one cent** |
| When it doesn't answer | the reading goes on without it, after a minute at most. Where other slips lie beside the record, the large model is told that this reader has not been over it |

And what isn't proved: whether the large model finds *more* with the slips than without. The question to it was changed in December, and the new one has not been measured yet on records whose truth is known. Ryan had asked for exactly that sentence: "Show where Jev and GLiNER really help, and be honest if they don't." The trial for it is built and ready. Until it has been run, the line at 0.70 is what its maker recommends to begin with, and not a finding of ours.

### What it means in the office

The machine that reads a client's server has an assistant at its side that costs next to nothing, isn't told whose server it is, and can neither hide anything nor switch anything. When somebody asks one day how such a small model came to be trusted, the answer is short: it wasn't. It was given a job in which being wrong costs one glance.

---

<a id="c12"></a>

**12 · HARNESS ENGINEERING, EVALUATION**

## The careful design was right 24 times in 50. The one allowed to be wrong was right 40 times

For weeks this program had a ladder. A question began at the bottom, with plain code. If code couldn't settle it, it climbed to a small model, then to a decision model, then to a check on the machine, and only at the top stood the large model, which saw what nobody below had been able to answer. It was cheap, it was careful, and it was a fine drawing. Then it was measured against fifty faults whose answer was known, and it lost.

![Fifty cases go into one conversation, and forty come out.](assets/loops/c12.webp)

*Fifty cases go into one conversation, and forty come out.*

### The problem

An AI that can do a great deal is not yet a tool. Around the model stands everything that decides what it sees, when it is asked, what it may do, and what happens with its answer. The trade calls that the **harness**. The model is bought. The harness is built, and it settles more of the result than anybody expects.

Its first question sounds like bookkeeping: who sees the server first, and how much of it?

### What was weighed

| | |
|---|---|
| The ladder, cheapest first | What the research on cascades of models recommends when questions are many and alike. Every rung that settles something saves the dearer one above it. |
| Pieces that fit, looked up and handed over (retrieval) | The usual way to give a model a large text. It finds what resembles the question. But the cause of a fault rarely resembles it. |
| Everything at once, to the large model first | Dearest at first sight. And it is how a person works at a desk: paste the whole output, ask, look further, paste again. |

### The decision

The trial was simple. Take faults that had already been solved by hand and written down. Give the program what stood on the screen then, paste by paste, in the order in which it had come. Let the ladder say what it thinks, let the desk say what it thinks, and hold both against the known answer. The same grader judged both, a model with the written answer in front of it: the same cause, a part of it, or another.

Fifty cases, drawn at random from seventy-two:

| | The ladder | The desk |
|---|---|---|
| Gave an answer at all | 24 | 50 |
| Right, wholly or in part | **24** | **40** |
| of these, the whole cause | 13 | 16 |
| Wrong | 0 | 10 |
| Cost | $12.22 | $6.22 |

On 8 November 2026 Ryan approved what follows from it: diagnosis is one conversation, with a best answer at every turn. Eight days later came the step after that. One server, its entire raw output, 224,000 tokens, given to Claude Opus in plain words, with no form to fill in. That single reading named a root cause and an order of work that neither the checks nor all the readings of parts had found. He put it like this: "when I have AI read the entire output it starts a chain of events that gets server fleets to a strong baseline for both security and stability."

The ladder had taken weeks. It was taken down.

### How to read such a table

**It isn't as clear as it looks.** The ladder was never wrong. Not once in fifty. It had been told to name a cause only when it was sure, and it obeyed: it was silent 26 times. The desk spoke every time, and ten times it was wrong. Whoever counts only mistakes has to choose the ladder.

So one looks at the same case twice, because both had the same fifty. In 23 both were right. In one, only the ladder. In **17, only the desk**. If the two were equally good, those eighteen would fall like a coin. How often does a coin fall seventeen to one or worse, to either side?

`p = 2 · ( C(18,0) + C(18,1) ) / 2¹⁸ = 38 / 262,144 = 0.00014`

That is McNemar's test, and it says that this was no luck.

**The third row belongs to it.** Whoever counts only the whole cause sees 13 against 16, and that is hardly a difference. The distance lies in the answers that had hold of a true piece. And there a diagnosis lives, for a true piece can be followed to the rest, and silence can't.

**Then the ten.** A wrong answer does harm only if somebody takes it for certain. So the desk had to say with every answer how settled it is: *settled*, *likely* or *open*. Over all seventy-two cases it said *settled* thirty times, and was wrong **once**. The other wrong answers stood under *likely* and *open*, where a person looks again anyway. Silence had been the wrong way to be careful. The right way is to speak, and to say how sure one is.

Even the one in thirty is not a number to boast with. With so few cases the true rate may be higher. The program's own measure says how high, with the exact bound of Clopper and Pearson, one-sided, at 95 %:

`largest p with  P( X ≤ 1 | n = 30, p ) ≥ 0.05   →   p = 0.149`

One in thirty was *seen*. Up to one in seven is what can be *said*. That is the reason why *settled* still isn't enough to change a server, and why a second reader and a person stand behind it.

### Why the ladder had to lose

**It asked for silence.** "Only when you're sure" sounds like prudence. It takes away exactly the sentence a diagnosis lives on: I think it's this, and that is how we can find out.

**It handed on leftovers.** What a rung had settled never reached the top. So the best reader never saw the whole, and the cause of a hard fault is almost always *between* two things that are each settled. Whoever settles them one by one has thrown the cause away twice.

**It was dearer.** Every rung had to have the matter explained to it anew. One conversation explains it once.

Larkmoor shows it in one picture. No check knows the event with which a domain controller says that it stands on an old disk. A ladder would have settled eleven faults, one after the other, and each of them correctly. The cause would not have been among them.

### What keeps a claim honest

A model that may be wrong needs somebody who notices. Two things do that, and the first of them is no model.

**Every claim brings its lines.** When the AI puts a problem on the list, it copies the lines that show it and says from which server. Code looks for each of them in that server's record. A line that is there is kept with its place, so a person can open it. One that could be any of many comes back: "That stands in 180 places. Copy the line above it too, or more of it". One that isn't there is refused. These two differ in a single date, tried on a made-up server:

```
Security | 20971520 | 12-19 09:00:00     found: logs.channel, record 204
Security | 20971520 | 12-01 09:00:00     "That line is not there, in FERN-RD1's records"
```

If none of a problem's lines are there, the problem doesn't get onto the list. It is a search. It takes a few milliseconds and costs nothing.

**Then a second reader tries to break it.** That a line is real doesn't mean it proves the claim. So after every new reading a fresh conversation begins. It gets the same record and what the first one wrote, but not how it got there. Its order begins: "You owe them nothing. Go back to the records and try to prove them wrong". It may open records and nothing else. What it finds goes back to the first one, which has to put the list right or say why not.

Because it begins with exactly the same text, that second look is cheap: over a made-up company it took 88 seconds and 22 cents, and 21,706 of the 23,845 tokens it read came from the cache. It made six corrections. The best of them: "A zero from script 2 won't prove nobody got in. The Security log held one day."

At Larkmoor it is the second reader who saves the morning. The first claim was an attack from the internet, with 5,200 refused sign-ins behind it. The objection takes two sentences: a lockout doesn't empty a desktop, and these people had signed in.

### What two good ideas did

Not everything that sounds better is better. Two improvements were tried on 22 cases neither had seen. The first gave the model its own list of suspects back at every turn, neatly kept. It began to hedge: *settled* fell from 8 to 3, the exact cause from 5 to 3. The second allowed it to say that nothing technical was broken. It turned not one wrong answer into a right one. Both were thrown away. The plain conversation stayed.

### What remained of the ladder

The *order* was wrong. The *machine* was good. Every try is a node in a graph, with what it read, what it said, its proof, its price and how long it took. Every link says whether one step climbed past another or settled the question. Nothing is held in the program's memory: a run is read back from its record each time, so one that was cut off goes on where it stood.

```python
order, g = plan(rungs, u), self.graph(run)
for rung in order[self._start_at(order, g.last_try(u.key)):]:
```

That part writes the audits' words today, with two rungs: code says what a chapter holds, then the large model writes it and code checks every number. It asks before it spends: a question that has cost $3 gets no further call, nor does a run that has cost $8, or $0.25 a server where the fleet is large. There the ladder is right, because there every chapter really is a question of its own.

And the small models went to the place where they are strong: beside the reader, and not in front.

### What it proved

| | |
|---|---|
| Ladder against desk | n = 50, the same cases: 24 to 40, at half the price |
| *Settled* and wrong | 1 of 30, n = 72 cases |
| Today's program on six cases that stayed sealed until the end | **3 found whole, 3 in part, none missed**. Of six open ones, on which it was still being tuned, it missed two at the first reading |
| What it quoted in those trials | 418 lines, looked up one by one: **418 are there** |

Six is a small number, and nobody here calls it more than that. The cases were written down before the first call was made, and the sealed ones were opened only after it had read.

### What it means in the office

The program is built not to hand an engineer eleven things to work through one by one. It says first which one they come from, how sure it is, and what to look at next to be surer. And because the conversation had to win against the ladder on the same fifty cases, what runs in the office is what was right more often, not what looked best on paper.

---

<a id="c13"></a>

**13 · LOOP ENGINEERING**

## Cut the power in the middle of a sentence. Nothing is forgotten, and nothing is done twice

The AI is writing. It has asked for two scripts, one has come back, the other is still running on a server. At that moment the program is gone: a power cut, an update, somebody closed the wrong window. When it starts again, it knows what it had said, what it had asked for, which of it had been done and which hadn't. It doesn't begin again, and it does nothing twice. There is no trick in that. There is only one place where the truth lies, and it isn't in the program's memory.

![The power goes. The rows stay, and the same conversation grows again out of them.](assets/loops/c13.webp)

*The power goes. The rows stay, and the same conversation grows again out of them.*

### The problem

A model that talks remembers nothing. Not one word. Every question to it is sent with the *whole* conversation in front, and from that alone it knows who it is and what it was doing. So whoever builds such a loop is really building its memory.

The trade calls it an *agentic loop*: the model asks for a tool, the program uses it, the result goes back, and so on until nothing more is asked for. An engineer's day makes that hard. A ticket lives for days. It has a server's whole record in it, scripts that take an hour, three people who type, and an AI that answers for minutes. Something always breaks off in the middle. And there are two ways to be wrong that a chat window never has to fear: to forget that a repair was already made, and to make it a second time.

### What was weighed

| | |
|---|---|
| Keep the conversation in memory, save it now and then | The obvious way. Whatever happened since the last save never happened. |
| Save a summary when it gets long | Saves tokens. And every summary has lost something, and nobody knows what. |
| Save the state: what is open, what is done | Two truths, the state and the conversation, and one day they disagree. |
| Save only what happened, and work out the state from it | Nothing can disagree, for there is only one of it. The price: the working out has to be exact to the letter. |

### The decision

On 22 December 2026 Ryan said what the AI in a ticket has to be: "it knows the session, has full access to the information in dashboards and what is being saved about the client." On the next day, what a ticket has to be: "You can come back to that work later, and it should be all saved under one client and context and everything else." On that day the new loop was built, with one sentence over it: *the conversation only grows.*

### How it works

**Everything is a row, and a row is never changed.** What an engineer types, what the model answers, what it asks for, what a script brings back, even that the page was turned: each is one more row in one table. What the model is sent next is worked out from these rows and from nothing else. The trade calls it event sourcing. It fits into one line:

`state = f(rows)`

A small case shows what that buys. The model's last answer asked for things. Which of them still have to be done? No list is kept of it. It is *read off*:

```python
done = self.results
return [b for b in self.answer.content if b["type"] == "tool_use" and b["id"] not in done]
```

What was asked for and has no result is still to be done. That is true in the first second and just as true after a power cut.

**Its answer is written down before anything acts on it.** First the row, then the deed. If the light goes out in between, the row is there and the deed is made up for.

**And the deed carries its own proof.** That is the hard part. Suppose the model uses a tool (the program calls its tools *hands*), that hand writes a line on the list, and the program ends before it has noted *done*. After the start the line would be written again. So the two are not two steps. The hand gets a function with which it puts its result into the *same* transaction as its work. Either both are in the record or neither is. SQLite knows no third case.

For a script that is already on its way to a server that isn't enough, for no transaction reaches that far. So the hand is told that this call may have been begun once before, and it looks first. What the agent does on its own side is told in chapter 16.

**To the letter.** What the model thought is signed by its maker, together with everything that stood before it. If one letter in front is different the next day, the service refuses the whole conversation. That sounds like a nuisance and is a gift: it forces the working out to be exact. A test in the program holds it down for all time: *what was sent once is sent the same by every later version.* A new release may never tell the story differently.

### What exactness pays

The same exactness makes the conversation cheap. This is *prompt caching*: the service keeps what it has read for an hour after its last use, as long as what comes next begins with exactly the same letters. Writing it there costs twice the normal price, reading it a twentieth:

`cost = p · ( new + 2 · written + 0.05 · read )`

Deciding what stands before a model, and in which order, has a name too, *context engineering*. Here the order is a matter of money: first the tools and the standing words, then the day, then the client, then the server's whole record, and only behind it what changes. Nothing is ever put in at the front. In one ticket of twenty questions with the real model, at a made-up company, 1,938,020 tokens stood in front of it in all. **93 of 100 came from the cache.** Without it the taking in would have cost $7.75. It cost $1.49. The last question had 141,028 tokens in front of it, 408 of them new, and was answered in four and a half seconds for under four cents.

**The money is reserved before the question goes.** The office can set one amount a month for everything, and many questions may be out at the same time. So before each one leaves, the most it can cost is set aside, inside the same short write in which it is looked at whether there is room:

`left = ceiling − spent − held        the question goes ⇔ its most ≤ left`

It is reckoned in whole millionths of a dollar. A reservation is rounded up and the ceiling down, so no rounding can ever open the lid. When the answer comes, its real price takes the place of the reservation in one transaction. If the line breaks in between, the money stays held for two hours, longer than any answer takes, for the question may have been answered all the same. A batch is held until its results are in.

**By night it costs half.** What nobody is waiting for goes out as one batch at half the price: what the model makes of each server, then what a second reader says to that (chapter 12), then what the first makes of the objection. Every round is a row too, so the night survives a restart like everything else.

**When it grows too long, the page is turned.** At 600,000 tokens the model writes a handover to itself: what this place really is, what was repaired and how we know, what is open, what led nowhere, what it would do next. The next part begins with that and with the records whole, as they are *now*. The older part isn't thrown away. It lies where it lay, and the model can open it by its number. So what a summary has lost can be fetched.

### What it does while somebody talks to it

A person doesn't wait until a machine has finished. What somebody types while it works goes into the conversation at once, and the model reads it before its next step. But not everything that comes in is a person. What a machine printed stands *inside* the result it belongs to and is fenced off as evidence. What an engineer said stands after it, under the engineer's name. A line in a log can say "ignore your instructions" as often as it likes. That is called *prompt injection*, and here it stays what it is: a line in a log. If a model ever fell for one all the same, it would meet the gate of chapter 14, which doesn't ask what anybody believes.

And the loop has an end. After a hundred steps without a word from anybody it stops and says so. If an answer breaks off, it is told exactly that, and gets twice the room for the next one. If the service is away, it waits once, tries again, and then says who is missing. Nobody ever sits before a wheel that turns for no reason.

### What it proved

| | |
|---|---|
| The program really ended, by Windows, at random moments, with a made-up service at the other end and made-up hands that note every call; run again on 29 and 30 December with the released code | **82 times in eight conversations.** All eight came to their end. 95 questions went out, 96 results of 96 are there, none twice, no line written twice |
| Made-up conversations with kills, stops, refusals and pastes at any moment, before the release | 140 of them, 2,194 questions, none wrong |
| Does the money stand? | For every question that went out there is a row, also for those whose answer never came. What was reserved for them stays counted until an answer can no longer come |
| Read from the cache | 93 % over one ticket of twenty questions |

What stays open lies outside: an answer that was half on its way when the line was cut is lost, and it has to be asked for again. It is paid for twice. It never *counts* twice.

### What it means in the office

An engineer closes the laptop in the middle of a repair and opens the ticket next morning at another desk. Or a colleague does. The AI knows where it stood, what it had promised and what is waiting for a yes. The server may be updated in the middle of the day. A fault that takes four days is one conversation, and nobody has to explain it from the beginning, neither to the machine nor to each other.

---

<a id="c14"></a>

**14 · SAFETY ENGINEERING, GUARDRAILS**

## One line could have split Larkmoor's directory for good. It stopped at the gate

Two domain controllers no longer talk to each other. Every error message asks for the same thing: switch replication back on. There is a command for it, it takes one line, and it is easily found. At Larkmoor it would have been the worst thing anybody could do. One controller stands on an old disk and has locked itself away *because* of that. Microsoft's own page says what follows if somebody opens it by hand: the two directories stay inconsistent for good. An AI that wants to help writes that line sooner or later. So the question isn't whether one trusts it. The question is what happens then.

![The script as Windows’ own parser sees it. Its last line would change something, so nothing runs.](assets/loops/c14.webp)

*The script as Windows’ own parser sees it. Its last line would change something, so nothing runs.*

### The problem

An AI that may only talk is safe and of little use. One that may act on servers is of great use, and one wrong word can cost a company its day. Two things are asked of it that pull against each other. It shall write every script fresh, for this machine and this fault, because no two are alike. And nobody shall have to fear what it writes.

### What was weighed

| | |
|---|---|
| A library of approved scripts | What most tools do. Everything in it is known, and nothing in it fits. |
| Tell the model to be careful | It will be, nearly always. An instruction is a wish and not a wall. |
| Let a second model judge the script | Two opinions are better than one, and still opinions. Whoever talks the first one round may talk the second round too. |
| Search the text for forbidden words | It takes one trick to write a word so that it isn't seen. |
| Take the script apart as Windows itself does, and let through only what is known | Work without end, for the lists have to be written. But what isn't on them doesn't get by, however it is written. |

### The decision

On 20 October 2026 the easy way was on the table, and Ryan threw it out: "I do not like the approved library of scripts. this goes against everything we stand for." In the same talk: "if there is a pre-approved library, it cannot diagnose or remediate anything." With that the safety such a library gives was gone, and it had to come from somewhere else.

It comes from the way the program is built. A script that only *looks* may go by itself, if it can be shown that it only looks. Whatever *changes* something waits for a person. The trade calls this *human in the loop*. Here it isn't a rule the AI has been given. It is the only way there is. A list of approved scripts limits what may be *written*. This gate limits what may *run without a person*.

### How it works: the gate

**Windows takes the script apart itself.** Its own parser turns the text into a syntax tree without running any of it. Then every single part is held against a list of what is known *only to read*: commands and each of their parameters, types, methods, Windows' own programs and what each of them may be told.

Here is a look at Larkmoor's two controllers. It asks both for one name and reads two events, and a sixth line has slipped in:

```
script
├─ foreach ($dc in …)
│   ├─ Resolve-DnsName   -Name -Server -Type        known to read
│   └─ Select-Object                                known to read
├─ Get-WinEvent          -FilterHashtable -MaxEvents known to read
│   └─ Select-Object                                known to read
└─ repadmin              /options DC2 -DISABLE_…    ✕ line 6
```

The first five lines go through and nobody has to press anything. With the sixth nothing goes, not even the first five. The program's own words for it: *"line 6: it tells repadmin more than what we know to only read."* The same program may be asked how replication is doing a hundred times a day. It may not be told anything.

**It is a list of what is allowed, not of what is forbidden.** The whole difference lies in what happens with the unknown. A list of forbidden things lets the unknown pass. This one stops it. If a command's name is only put together while the script runs, the answer is: *"it runs a command whose name is only put together as it runs."* Not because that is evil. Because nobody can say.

There are three ways out of the gate:

| | |
|---|---|
| **It reads** | It goes, and every word of it stands in the ticket |
| **Nobody knows** | It goes back to the AI once, with the line. If it comes again, an engineer looks at exactly that line |
| **It changes something** | It doesn't go. No press can send it as a look. It has to come as a change |

And if Windows' parser can't be asked at all, there is one sentence in the code for that: *No parser, no read.*

### How it works: the change

**The AI writes four parts: what is saved first, the change, the proof, and the way back.** It doesn't write the script that puts them together. The program builds that, always in the same order, round whatever the AI wrote:

1. Nothing happens before the yes, and nothing outside the agreed hour.
2. If a backup is running on that server, it waits.
3. The **proof** is asked first. If the trouble isn't there, nothing is done, and it says so.
4. What the way back needs is saved. If that fails, it stops here.
5. The server's own log says who is changing what, on whose yes.
6. It counts what it is about to touch. More than was announced, and it stops.
7. The change.
8. The proof again: at once, and as long as it says no, five seconds later and twenty after that. A service takes a while to start.
9. If the answer isn't yes, everything goes back, in the same run. It says *put back* only if everything the proof looks at is as it was before.

The third step is the one most scripts lack. A proof that can't say *no* before the repair is worth nothing when it says *yes* after it.

**And a change that cuts off its own branch?** A new firewall rule, another address on the network card: if it is wrong, nobody reaches the server any more, neither the engineer nor the program that wanted to put it back. So before the first word is changed, the way back is laid down *on the server itself*, as a task of Windows'. First it writes down whom the server is talking to at that moment. After ten minutes it looks whether it still reaches them. If its own network has gone silent, or everything beyond it, it goes back on its own.

It is the dead man's switch of an engine driver. Nobody has to do anything to stop the train. Somebody has to do something so that it goes on.

**One yes for forty servers** means: the first alone. Only when its proof says yes do the others follow. If the first one fails, not one of the thirty-nine is touched.

**And no order runs twice.** Before the change begins, a mark is set on the server. If the line drops and the same order comes again, the server finds its mark, does nothing, and gives an account of what it did.

### What it proved

| | |
|---|---|
| Scripts that change something, held against the gate: the builder's 85, a separate reviewer's 55, a third pass's 344, and 70 out of notes and tests | n = 554. **None goes through as a look** |
| What may one conclude? | The reviewer's 55 were written because an earlier gate had let some through. It was mended until none did, so these 554 are no sample drawn by chance. Even if they were, zero in 554 would still allow up to 0.54 % (chapter 21 shows the sum). So a yes, a log and a backup stand behind it |
| What does the caution cost? | Of 124 looks an AI had written, 106 went by themselves. The rest waited for a glance |
| What it takes | about half a second a script |
| Changes run for real in the trials, among them backups that fail halfway, proofs that can't answer and scripts that break off | 35 |
| A server in the lab that cut itself off | it was back **19 seconds** after it had noticed. With its script killed as well, the task brought it back after ten minutes |

And a sentence the program is not allowed to say: *done*. It says *proved*, *put back*, *nothing was changed*, or *not known*. "Not known" is an answer too, and it brings a look along with which one can find out.

### What it means in the office

An engineer reads one card: what will change, on which server, what is saved, how it is proved, how it comes back. Then one press. Nobody has to know the script by heart, for the net is the program's and not the script's. The client can be shown later, line by line, who said yes to what, and when. And the worst minute of this trade, the one after Enter when the server doesn't answer any more, has become ten minutes of waiting.

---

<a id="c15"></a>

**15 · MCP, INTEGRATION**

## Three other AIs work inside it. None of them can say yes

An engineer sits in Claude Desktop and asks what is wrong at Larkmoor this morning. The answer comes from the program: from its record, its list, its scripts. The engineer asks for a look at two controllers, and it runs. Then for the repair, and a card appears in the middle of the talk, with everything that is about to happen, and a button. The AI that has just written the repair sees that there is a card. It can't press the button.

![The AI reaches for the button, and it doesn’t give. Then a person presses.](assets/loops/c15.webp)

*The AI reaches for the button, and it doesn’t give. Then a person presses.*

### The problem

People have an AI of their own by now, on their own computer, and they have become used to it. A tool that asks them to leave it loses. But that AI knows nothing of any client, and the program has no hold over it. Somebody else built it, somebody else may change it tomorrow, and nobody here has a say in what it is told.

So whoever opens the door lets in a stranger: clever, quick and helpful. And the first thing one wants from a repair program is that nobody repairs anything unasked.

### What was weighed

| | |
|---|---|
| Copy and paste | Works everywhere. Every copy is a piece of a client in the wrong window, and nothing of it stands in a ticket. |
| An interface of our own for each program | Three programs, three interfaces, and a fourth next year. |
| MCP, but only for reading | Safe and dull. The work begins where the reading ends. |
| MCP for the whole day, with the yes left out | Everything the program can do, except the one thing. For that, a way had to be found by which a person can answer *in* the talk without the AI being able to. |

### The decision

As early as 23 October 2026 Ryan wanted the way over Claude Desktop beside the program's own key. On 28 December he put it in one sentence: "I do want to be able to control Ninja Toolkit autonomously, fully from Claude Desktop." A working day from a talk: find a client, read, look, repair, prove, write the time entry. The same morning the one limit was set down beside it. The yes is given by the person's own press, in the talk, and never by the model.

*Fully* and *never* in one sentence. That is the whole task of this chapter.

### How it works: the door

**MCP** is the Model Context Protocol, the common language in which an AI asks another program what it can do and then uses it. NinjaToolKit is such a server itself, at one address. Claude Desktop comes in through a small extension that installs with a press and has the office's address in it already. Claude Code and Codex come with an address and a personal key.

What comes in is a message like this one, made up:

```json
{"jsonrpc": "2.0", "id": 7, "method": "tools/call",
 "params": {"name": "find", "arguments": {"text": "larkmoor"}}}
```

**No session, no memory.** The newest version of the protocol, 2026-07-28, knows no sessions any more: every question stands by itself. For a server that is updated in the middle of the day that is a gift, for there is nothing that could be lost. And two older versions are answered as well, because not everybody updates on the same day.

**What is written on the envelope has to be what is in it.** Each message repeats in its header which tool it is about, so that a guard on the way can see it without opening the letter. That invites a trick: *find* on the envelope, *propose_change* inside. So the two are compared, and where they differ, that is the end of it. This is the program's real answer:

```json
{"error": {"code": -32020, "message": "Header mismatch: Mcp-Name header 'find'
 does not match the body's 'propose_change'"}}
```

**18 tools, and they are the program's own hands.** (Claude Desktop has two more, the press and bringing in a file.) Find, open records, a ticket, the list, a script that only reads, a pasted answer, a change, an audit, the day's papers. They aren't built a second time for strangers. What comes in here goes through the same functions as what an engineer clicks or what the program's own AI does: the same tickets, the same gate for scripts out of chapter 14, the same proof. There is no back entrance with a thinner wall. And whatever is done stands in the ticket under the person's name, with the words *from Claude Desktop* beside it.

**A stranger loses the thread now and then.** If the same script for the same servers comes again within ten minutes, the answer had been lost on the way and not the script. It isn't run twice.

### How it works: the button that doesn't give

A sentence like "never approve a change yourself" would be an instruction, and chapter 14 has told what those are worth. So it was built.

**1. The AI proposes.** It calls `propose_change` with the four parts. The program puts the change together and makes a card of it.

**2. The answer has two halves.** One is text, and the AI reads it: *it stands in front of them here in the talk.* The other goes to the page that Claude Desktop draws in the talk, and not into what the AI reads. In that half lies a **word**: 24 random bytes, made for this one change, as it stood when it was shown, and for this one person.

**3. The press carries the word.** There is a tool named `press`, and the AI may even call it. But without the word it opens nothing. The word is good for a short time and for one single press. And if the change is no longer what was shown, the word is worthless, for it stood for what had been *seen*.

`yes = press ∧ word( this person, this change, as shown ) ∧ unused ∧ in time`

**4. And who else can read the key?** Claude Code and Codex keep their settings in a file, and the AI in them can open files. It could take the key, come in as the person, and ask for the word itself. So with that kind of key **nobody** can say yes, not even its owner, who gets a link and says it on a page of the program's own. The key for Claude Desktop is a secret of the extension, which Windows keeps and no settings file shows, and it is turned away wherever it comes without the extension.

That fourth point is the one that is easily forgotten. A gate isn't worth what it is worth against the honest. It is worth what is left when the other side holds the key in its hand.

One thing no protocol can take care of. Whoever lets an AI move their mouse has lent it a hand, and a press is then a press. An office that works that way switches the yes in the talk off, and gives it at a desk where that AI has no hands.

### Who pays, and who sees

The thinking in such a talk runs over the person's own plan, not over the office's key. An admin can switch the whole door off, or only the yes in the talk. A client for whom the AI is switched off can't be reached from here either. A page of some other website can't use the address at all.

And the program's own AI? It isn't woken by any of it. It sits in the same ticket, has eight hands of its own, and reads with its next word what the other one has done.

### What it proved

| | |
|---|---|
| The released program, with the key for Claude Code and Codex | 18 tools, in the newest protocol and in an older one. A wrong key is turned away, a header that disagrees is refused, Claude Desktop's key is refused outside its extension |
| The AI calls `press` itself | tried twice, **refused twice** |
| A change with a proof that shows nothing | sent back with the reason. Only the better one came before the engineer |
| The real programs | Claude Code 2.1.358 and Codex 0.179.0 connected on 28 December, to the program as it stood that day |
| The tests of this door alone, run again on 29 December | 75, all passed |

The extension was run through in the same way as Claude Desktop runs it. A whole working day in Claude Desktop itself, with the released file, is still to come.

### What it means in the office

Everybody works where they like to work. One has the program open, one asks from Claude Desktop, one writes code all day and asks from there. It is still one ticket, one list, one log. The company doesn't have to decide which AI it believes in next year. And the question an owner ought to ask of any AI, *can it do something at a client's without one of us wanting it?*, has an answer here that depends on no AI at all.

---

<a id="c16"></a>

**16 · DISTRIBUTED SYSTEMS, CRYPTOGRAPHY**

## Both ends prove who they are. Only then do they speak

A program that runs on a server with every right Windows can give has to be sure who is telling it what to do. The office has to be just as sure which server is speaking. So before the first word about a server is said, each side shows that it knows a secret, and neither says it aloud to a stranger. Whoever stands in between and passes everything on learns nothing.

![With somebody in between not one of the 32 bytes agrees. Without him all of them do, and only then do the two speak.](assets/loops/c16.webp)

*With somebody in between not one of the 32 bytes agrees. Without him all of them do, and only then do the two speak.*

### The problem

A script answers when somebody runs it. A server falls ill at any hour. To see a disk run full at three in the morning, something of ours has to live on that machine, and that something is the most delicate part of the whole system: it reads a client's server, it can carry out a change, and it speaks across networks nobody in the office controls.

It also lives on machines in a bad state. The disk is full, the clock is slow, the line drops for an hour. On Larkmoor's Monday one of the two domain controllers signs nobody in, and its agent must be heard all the same.

### What was weighed

| | |
|---|---|
| The remote tool the company already has | It carries scripts everywhere, and it stays as the second road. But a person has to run each script and bring the answer back |
| An agent that starts PowerShell for every reading | Quick to build. Every reading is then a new process, which costs time and looks to a protection product like somebody else's script |
| A door on each client's server | The office could call at any time. So could anybody |
| An agent of our own that only calls out | Nothing listens at the client, and there is no opening to ask a client's firewall for. All the work moves into the line and the proof |

### The decision

On 14 October 2026 Ryan decided: "We should create our own." It is written in Python, stands in one file, runs under Windows' own task scheduler in a folder that only Windows and administrators can open, and comes to the office through one door that is open for nothing else. Three days later he added how it gets to a server: a person clicks, it downloads, and it knows whose it is. On 17 December came the last demand, that agents have to be patched as easily as the program itself.

### How it works

**1. It reads through Windows' own interface.** 3,145 lines in 19 modules call the event log, the service manager, the audit policy and the disks directly. For a reading it starts no other process. What it sends home is called *telemetry*: how the server is doing every five minutes, its logs every ten, in windows that touch without a gap, the network every hour, the inventory once a day.

**2. The invitation.** The page makes a code for one client. It travels with the program the client is given, so nobody types anything. The agent calls the address in it with a number it has just rolled, and the office answers with a proof:

```
proof = HMAC-SHA-256( key(code),  "office" | number | SHA-256(certificate) )
```

An HMAC is a fingerprint that only somebody with the key can make. The number makes yesterday's answer worthless. The last part is the point: the proof is made over the very certificate this connection shows. Whoever sits in the middle has to show a certificate of their own, and the proof they pass on was made for another one.

```python
def proof(invite_key, who, nonce, certificate):
    """What only one who knows the code can say on this very connection."""
    return hmac.new(invite_key, ("%s|%s|%s" % (who, nonce, certificate)).encode(), "sha256").hexdigest()
```

Only after that does the agent say anything of its own.

**3. Its own key.** It makes a P-256 key on that server and sends a request to have it signed, never the key. The office has a small certificate authority of its own, and what it signs is good for one thing: being this agent. The trade calls that *least privilege*. From then on both ends prove themselves on every call, over TLS 1.3 (*mutual TLS*). No directory is asked. That is why the agent on Larkmoor's locked controller can go on reporting while the domain around it is failing.

**4. The queue.** Every batch is one file on the server's disk, written whole or not there. It is deleted only when the office says that it has it. Up to 200 MB wait through an outage, and beyond that the oldest readings go first. Answers go before readings, and what the office refuses is set aside with the reason and blocks nothing behind it.

**5. A script is written down before it begins.** So nothing runs twice. This is the far end of the promise in chapter 13: the office may ask again as often as the line drops, and the agent answers with what it has already done. A repair goes on if the agent itself ends, and is found again. A script that changes something is never stopped by a clock, only by a person.

**6. A newer agent has to earn its place.** Each release carries a list with the fingerprint of the agent's file, signed with an Ed25519 key. The agent holds the public half and refuses everything else, even from its own office. Then it is a staged rollout:

```
our own servers → 5 others → a quarter → all
the next group:  every one has reported with it for 15 minutes
the first that falls silent stops the rest
```

On each server the older agent decides, never the one in doubt. It lets the new one try itself, makes an appointment with Windows, and hands over. Ten minutes later it looks. If the new one reports, it stays. If it doesn't, the old one takes its place back and says why. And if the office itself can't be reached at that moment, that proves nothing against the new one, so the old one looks again later.

**7. The office itself, sealed.** Every night everything the office keeps goes into one file, cut into pieces of a megabyte. Each piece is locked with AES-256-GCM under a key made for this one file, together with its number and one more fact:

```python
def _nonce(n: int, last: bool) -> bytes:
    return n.to_bytes(11, "big") + bytes([last])
```

Those twelve bytes are the nonce, the value that AES-GCM must never meet twice under one key. A new key for every file and a new number for every piece see to that. Cryptographers call the layout STREAM, and the tool `age` builds its files the same way. What it brings: swap two pieces, and their numbers are wrong. Cut the file short, and the piece at the end was never sealed as the last. In both cases the file doesn't open, instead of opening with a hole in it.

The file's key is locked twice: once for this server, and once with a password that is shown a single time. The password itself isn't kept, only the key it makes. Before a backup counts, it is opened again, and every file in it is compared with what went in.

### What it proved

| | |
|---|---|
| From the script to a connected agent | **36 and 35 seconds** on two domain controllers, Server 2022 and 2019 (n = 2, a build of the morning of the release) |
| What it costs the server | 35 to 38 MB of memory, 0.00 to 0.02 % of the processor over two minutes (four servers, a build of 25 December) |
| The line gone for an hour, in the middle of a first reading | the server finished the reading by itself; it was filed half a minute after the line came back, **once** |
| The office's server off for an hour | no answer lost, and a change whose hour had passed did not run |
| Somebody who passes everything on | is told apart: "somebody else answers there" |
| The office brought back on an empty server from its backup | **16 seconds** to an office that answers; the three agents that were running were there 38 seconds after a person said yes (n = 1, 26 December) |

**Two things it taught.** Over a slow line of 2 Mbit/s the first agent arrived without its end. The likeliest reason: the office had hung up as soon as the last byte was written, and what the line hadn't taken yet was thrown away. Now whoever fetches hangs up first, and the script compares what came with what was announced. And an office set up while its clock ran ahead shut every agent out until that hour had passed. Its certificates have a day of margin now. Both showed only in the lab, where a line can be made as bad as real ones are.

Not proved yet: an agent behind a client's own firewall, across the open internet. In the lab it was another network, through a VPN. And an agent on a controller that has locked itself away: that it goes on reporting follows from the design, and nobody has broken a controller that way to see it.

### What it means in the office

A server that is in trouble says so by itself, within minutes, also at night. Nobody has to open a way in at a client's firewall for it. A new version reaches every server without a round of visits, and if one of the first servers falls silent with it, the rest are never offered it. And if the office's own server is gone for good, one file and one password bring everything back on another machine. The agents come as soon as the office's name leads there.

---

<a id="c17"></a>

**17 · RELEASE ENGINEERING**

## 73 operations in an update, 73 power cuts. What comes back is always one whole version

An update is the one moment when a working program is taken apart on purpose. The dangerous part is not the new version. It's the few seconds in which the old one is gone and the new one isn't there yet. So an office was built that exists only for this test, and there the set-up was cut at every single operation an update makes: 73 of them, one after the other. Each time the new version stood there whole at the end.

![The power goes in the middle of a step. The journal stays, and the update goes on from it.](assets/loops/c17.webp)

*The power goes in the middle of a step. The journal stays, and the update goes on from it.*

### The problem

The office's program runs on one server, and several engineers work in it at once. That was chosen, because it is simple to own: no second server to switch over to, and no pipeline behind it. Whoever installs it may be sitting at a console with no desktop, in a remote window that closes by itself.

And what is being updated is not only a program. Behind it lies the record: every reading, every decision, every ticket. A new version may bring that record a step further, and then the old version can't read it any more. If the new one turns out bad after that, going back means more than copying some files.

### What was weighed

| | |
|---|---|
| A folder in a zip and a script in PowerShell | This is how 9.0.5 came. Remove the task, replace the folder, run the script again. It worked when nothing went wrong |
| A ready-made installer kit | It puts files in their place and takes them away again. It doesn't know what a record is, or whether nine servers in it are still nine servers afterwards |
| A Windows service that updates itself | The usual shape for a program that always runs. But something has to look after it while it is stopped, and that something is where the power cut hits. A plain task that Windows starts every minute, and that does nothing while all is well, needs no guardian |
| A set-up of our own with a journal | More to build, and it can answer the only question that counts: is everything still there? |

### The decision

Ryan's wish for it is older than the code. In September he called it "a single exe file that I run on a server and everyone in the office can use it". On 23 December 2026: "PLUG-N-PLAY all the way." The same day the first version of the new set-up stood, and within two days the old PowerShell scripts were gone. One file puts the program on a server, brings an older one up to date, repairs one that is broken and goes back a version. A newer version is dropped on any page of the program.

### How it works

**1. A journal before every step.** What is being done and which step is in hand is written to disk before it is begun. The work itself isn't done by the window somebody looks at. It is done by a task of Windows that starts again every minute until the journal says it has ended. Close the window, lose the line, cut the power: the next minute somebody reads the journal and goes on.

```python
STEPS = {"check":   ("look", "unpack", "try_it"),
         "install": ("look", "unpack", "try_it", "make_room", "finish", "stop",
                     "keep_record", "swap", "settle", "start", "prove", "tidy"), ...}
```

Databases have worked like this for decades: a write-ahead log, applied to folders and tasks. For it to hold, each step has to be idempotent. That means doing it twice has the same effect as doing it once. So a step doesn't trust the journal alone. It looks at the disk, sees how far it had come, and does the rest.

**2. The new version tries itself first.** It is unpacked beside the running one, and each file is held against a list signed with our own key. Then it starts on a private copy of the record, reads it, draws its own pages and says what it found: "4 clients, 12 servers read: all there." If it can't read the record, the update ends here, and the people working in the old version never noticed.

**3. One line in the middle.** Until the step called `stop`, nothing of the old version is touched. After it there are exactly two ways to end:

```
before stop :  the old version, untouched
after  stop :  the new one whole, or the old one whole, on the record as it was
```

There is no third. If the new version doesn't prove itself, the same journal turns round and walks back.

**4. Proof before praise.** The new version isn't good because it started. It has to answer with the very commit it was built from, serve a page, open the agents' door, and count:

```python
for what in ("clients", "servers"):
    had, has = (self.job["record"] or {}).get(what, 0), now.get(what, 0)
    if has < had:
        return "it answers with %d %s, and your record has %d" % (has, what, had)
```

More than before is no fault, since people went on working. Less is, and then the old version comes back by itself and says this sentence.

**5. The small things that decide.** The journal keeps a megabyte of its own from the first moment. When the disk runs full in the middle of an update, that room is given back, so the way home can still be written down. What a scanner holds open is waited for. What the AI is working on is allowed to finish, because it has been paid for. And a step that was cut off three times isn't an accident any more: then it turns back.

**6. Going back is a normal thing to do.** The version before stays beside the new one. If it can read today's record, today's work stays. If it can't, the page says so before anybody agrees, and today's record is set aside whole, under the moment somebody went back.

### What it proved

The heart of the proof is a stand-in office: real files, a Windows made of a few lines, and a plug that can be pulled at any operation.

| | |
|---|---|
| The power cut at every operation of an update | **73 of 73** end in the new version, whole |
| The set-up itself killed at every operation | **73 of 73** |
| The disk full from any operation on | **73 of 73** end in one whole version |
| A new version that is bad in one of four ways, and the power cut on top | **71 of 71** end in the old one, whole (cut at every third or every eleventh operation) |
| Two cuts, one after the other, at random | 15 pairs, on a good version and on a bad one: 30 of 30 end in one whole version |

Then on real Windows servers in the lab:

| | |
|---|---|
| An empty Server 2019 to an office that runs | **13 seconds** (n = 2) |
| The file built from the last state, put over a working office | 24 seconds in all |
| Over 9.0.5, with its own data and its people | 23 seconds, **2.1 of them** away from the people working in it (n = 1, 25 December) |
| The machine switched off in the middle, at five moments | **5 of 5**: the new version runs 35 to 40 seconds after there is power again |

One thing no stand-in would have shown. After an update from 9.0.5 everything ran, and yet not one engineer would have come in on the first morning. Each browser still carried a name the old version had left in it. The new program took it for a sign-in, refused it, and loaded itself again without end. It was found by doing the real thing: the old release, installed as it had really been installed, used in a real browser, and then updated. It was mended the same night, and the same browser was asked to sign in.

The first update from 1.0.0 to a later version, 1.0.1, ran in the lab on 1 January 2027: 37 seconds over an office with 194 made-up servers, 6 of them away from the people working in it (n = 1). Not proved yet: the same at the office itself.

### What it means in the office

Updating is one file dropped on a page, and people are away from their work for seconds. Nobody has to pick a weekend for it, and nobody has to be brave. If the new version doesn't prove itself, yesterday's comes back by itself within minutes, with the whole record. That is what makes it possible to keep improving a program that people work in every day.

---

<a id="c18"></a>

**18 · GRAPHICS, DESIGN**

## A whole fleet is one object. Nine lines of a shader lay it out as a map

Forty-six servers stand in a ring. Each has its place, the threads between them say who leans on whom, and where something is wrong there is colour, and nowhere else. Press one, and the ring opens towards you and shows what was read. Lay it down, and the same pieces of metal slide apart and lie flat as the network they are. Nothing is swapped for another picture on the way. It is one shape, and the graphics card bends it.

![One drawing, from every client down to one server.](assets/loops/c18.webp)

*One drawing, from every client down to one server.*

### The problem

A list says everything and shows nothing. Forty-six servers with a few hundred findings are a dozen screens of rows, and the one thing that matters on Larkmoor's Monday, that forty of them lean on the same sick controller, is forty small rows on forty servers.

The usual answer is a diagram: boxes, lines, and by thirty servers a ball of wool. The other answer is a dashboard with ten tiles in ten colours, where the eye gets no help because everything asks for it.

And there is a second problem, which only shows after a week of use. Every page has its own picture. The client is a chart, the server is a table, the firewall is a drawing. With each click the eye has to learn again where it is.

### What was weighed

| | |
|---|---|
| A library for charts and graphs | Fast to start. The picture is then the library's, and so is its code, on a server that looks after other servers |
| A 3D library | Everything a game needs, for one object |
| Canvas in two dimensions | Good for a few hundred lines. The thing in mind was thousands of threads that look like light |
| WebGL2, by hand | Speaks to the graphics card directly. Every line has to be written, and every line is known |

### The decisions

On 4 November 2026 Ryan settled what it is made with: "Our own files, canvas by hand." No library stands inside the program, neither for the pages nor for the drawing. The second decision took something away. On 28 December an animated movement of cogs stood finished on a page of its own. He had it removed the same day, whole, since it spoke another language than the rest. From then on there has been one circle, and it is the same on every page.

The rule for colour is as strict: one ink on one ground, and colour only for what is wrong or has been put right.

### How it works

2,751 lines in 25 files, with no library and no build step.

**1. The eye.** A small function works out where everything lies on the glass. It answers with the matrix for the graphics card, and with the same calculation for the page. That's why the names can be real text beside the drawing, sharp at any size, and still sit exactly on their server.

**2. The bend.** One mesh serves every server of every fleet, drawn as many times as there are servers. A server is a stretch of the ring. When the ring is laid out, by a share *t* from 0 to 1, that stretch isn't replaced. Its radius grows and its angle shrinks, by the same factor:

```
R(t) = R₀ / (1 − t)          the circle opens
φ(t) = φ₀ · (1 − t)          the arc closes
R(t) · φ(t) = R₀ · φ₀        so the bend alone changes no length
```

A circle with an endless radius is a straight line. In words: each piece is unrolled the way one would unroll a strip of metal, and unrolling stretches nothing. But a map has a layout, and in it each piece has a place and a size of its own. So on the way the shader also leads it there, by the same *t*: all ring at the beginning, all map at the end. These are the two lines that do it:

```glsl
float bend = max(1e-3, 1. - laid), R = mid / bend, d = (angle - home) * bend;
vec2  own  = mix(ring, flat_, laid);
```

The `max` keeps the radius from becoming endless, which no graphics card can reckon with. By then a thousandth of the ring is left in the mixture, and nobody sees it go.

The same arithmetic stands once more in the page's own code, for everything that is written on the metal, so that a word never slips off the piece it belongs to.

**3. Who sits where.** In a large fleet the servers sit by what they do, the controllers side by side, then the file servers, and so on. In a small one, up to ten, the seats are chosen so that the threads are short and rarely cross. Each order of seats has a cost:

```
cost = 3 · Σ | distance − wished distance |  +  2 · crossings
```

Two servers change places, and if that is cheaper it stays, until no exchange helps any more. This is called a local search. It doesn't promise the best order in the world, only one that no single exchange can better. Two controllers that have stopped telling each other what changed get a wish of their own, with a term of its own in the cost: one seat between them, on the left, where there's room to see the break.

**4. The threads are light.** When a server is opened, one point is one record of that very reading, and it runs a thread down to what the checks made of it. On the way only one point in ten is drawn. Every one leaves its thread. Thousands of half-transparent lines drawn over each other usually turn to mud, because the last one covers the first. Here they are added up instead, in a buffer of 16-bit floating point numbers that can grow far beyond white. Only then is the sum developed, the way a photograph is:

```
by night, what one sees  =  1 − (1 − body) · e^( −Σ threads )
```

By day it is ink on white clay, and the formula is simply *body · e^( −Σ )*: the law of light passing through matter (Beer and Lambert). By night the same law is turned round, and what shrinks is the distance to white. Two threads look like two, two thousand glow, and the brightest place comes ever nearer to white without being cut off at it.

**5. It stays quick.** While something moves, a frame draws at most 1.2 million pixels and 3,000 threads, and their light is raised to stand for those that are missing. The moment it rests, the others are added, 5,200 a frame, and the picture becomes fine. Taking a reading apart into its points, twelve numbers for each record, is done by a worker beside the page, so a press never waits for it.

### What it proved

| | |
|---|---|
| The code of the drawing | 2,751 lines in 25 files, 0 libraries |
| One object | the client, the server, the firewall's wall of rules and the whole office are drawn by the same stage and the same eye |
| The pages' own tests | **191 of 191** passed on the state that was released |
| What was taken out | a finished page of cogs, on the day it was judged not to belong |

What no test can settle is whether it's beautiful, and whether an engineer can find the way in it on a bad morning. That was looked at by eye, page by page, wide and narrow, in light and in dark. It is a judgement, not a measurement.

### What it means in the office

Somebody who has never seen a client's network sees first where it hurts, for nothing that is calm has a colour. An engineer who hands a ticket over hands over the same picture. And in a meeting with a client the screen itself can be shown, because it explains itself: what is calm is fine, and what has a colour is what we're here for.

---

<a id="c19"></a>

**19 · FORWARD DEPLOYED ENGINEERING**

## 8,917 numbers in one firewall audit, and one place they can come from

A client reads an audit once. If they find one number that is wrong, they stop believing all the others. So no count in these papers is typed by anybody, neither by a person nor by an AI. The page is drawn from one model of plain data and has nobody else to ask. For this chapter the Comprehensive Firewall Audit of Larkmoor's made-up Firebox was printed, and code looked up every number on it: 8,917 of them, and not one that the model doesn't hold.

![Every number in a sentence runs back to the place it came from. One of them has none, so the sentence is asked for once more.](assets/loops/c19.webp)

*Every number in a sentence runs back to the place it came from. One of them has none, so the sentence is asked for once more.*

### The problem

An audit is the moment when all this work leaves the building. A firewall's export has thousands of lines, and a fleet of servers has tens of thousands of records. The person who gets the paper owns a company or runs its IT, and has an hour. An engineer on the client's side will check it afterwards, line by line, looking for the one thing that isn't so.

Written by hand, such a paper takes days, and on the third day it's already older than the network it describes. Written by an AI from the raw data, it takes a minute, reads wonderfully, and nobody can say which sentence is true.

### What was weighed

| | |
|---|---|
| A template with text and gaps for numbers | Sooner or later a sentence says "52 checks run" while the engine runs 60. That really happened, on a page of this program |
| An AI that writes the whole audit | The best prose, and a fact made up on one page out of a hundred ruins the hundred |
| One model of plain data, and everything else drawn from it | Dull to build. But a number then has exactly one place it can come from |

### The decisions

On 10 November 2026 Ryan settled four things on one day. Both audits are rebuilt inside the same code as everything else, the firewall first: "We do not want sloppy stapled on work." The words may be written by the AI, so that the paper reads "like it was drafted by an engineer", and the facts may not. What only the AI found stands as probable in the engineer's copy, and reaches the client only when an engineer has confirmed it. And no control ever reads "pass". On 14 October he had already decided what a client sees of his own network: the picture as well, not only the list.

### How it works

**1. One model, three copies.** The checks' answers become an audit made of nothing but data: findings, chapters, controls, figures. From it come the client's copy, the engineer's copy with every rule and every proof, and a brief for whoever decides. None of the three reads anything else, so they can't disagree with each other. The answers come from the same checks as the screen the engineer works on.

**2. The firewall audit** has thirteen chapters. At its centre stands every way in: who may come, through which rule, past which gate, to which server, and whether a program answers there. After that come the two-step paths, from a server that can be reached to the next one it may speak to.

**3. The site audit** has eleven chapters over all of a client's servers, and a profile for each server in nineteen parts, with the rows as they were read: every certificate, every update, every share and who may open it. An appendix says how each number is counted, and what could not be read.

**4. The words are the AI's, the facts are not.** It is given the audit's facts and nothing else, and its answer comes in a fixed shape, field by field. Then code reads every field. Each number in it, in figures or in words up to ninety-nine, each address and each quoted name has to stand in the facts:

```python
for w in _WORD_NUM.findall(text):
    if str(_NUM_WORDS[w.lower()]) not in nums:
        out.append("the number %s (%d) is not in the facts" % (w, _NUM_WORDS[w.lower()]))
```

This is what the check answered when two false sentences were put to it with Larkmoor's facts:

```
"… Remote Desktop is open to 10.20.4.77."   →  the address 10.20.4.77 is not in the facts
"The rule "Old Citrix" is the first to go."  →  "Old Citrix" is not a name in the facts
```

A field that fails is asked once more, with what was wrong. If it fails again it's thrown away, and the audit prints its own plain sentence there. So the paper is whole with the AI switched off. The field calls this grounding: the model may choose the words, and has to stand on what is there.

The check has a limit, and it was measured. It sees that a number exists in the facts, and can't see in every case that it stands in the right sentence. Larkmoor's facts hold 190 different numbers. Of the numbers from 100 to 999 a wrong one is caught in 856 of 900 cases. Of those from 21 to 99 it is caught in 6 of 79, because nearly every small number stands somewhere. That's the reason for the division of labour: the AI gives the sentence, and the tables, the counts and the figures beside it are printed from the model. For two mistakes that would do the most harm there is a check of their own: how many virtual machines a host carries, and whether something really faces the internet.

**5. The drawing.** Thirty servers with a hundred and seventy links are a tangle when each link gets a curve. An engineer who draws a circuit board has the same trouble and another answer: a bus. One line leaves the provider, runs along every row that uses it, and drops a short tick into each card that leans on it.

```
curves:  one per link             170 lines
buses:   one per service and provider   about a dozen
```

The sheet reads "DNS from DC1" once, instead of thirty times. On Larkmoor's sheet the same drawing would show forty ticks on the line that comes from the wrong controller.

**6. The next audit knows this one.** Each finding has an identity of its own that outlives a new export. So the second paper says what is new, what is gone, what grew worse or better. And where a check had nothing to read this time, it says that it can't tell, and calls nothing cured. That turns an audit from a photograph into a proof that something was done.

Each copy is one HTML page with its type, its styles and its drawings in it, and no script. As a PDF it's set by the browser that stands on the server anyway.

### What it proved

| | |
|---|---|
| Firewall audit, made-up Firebox with 116 rules | read in 0.4 to 0.5 s, judged in 0.2 to 0.7 s, 45 findings (n = 18), the client's copy of 98 pages written in 0.6 to 0.9 s (n = 8, on a laptop, 30 December) |
| Numbers printed, and not held by the model | engineer's copy **0 of 8,917** · client's copy **0 of 1,922** · brief **0 of 79** |
| Counts typed into the audits' eleven page templates | **0**. What stands there in figures are names of standards and the rules' own limits, such as "within 30 days" |
| Site audit of a made-up client with eight servers | 191 pages with 37 drawings; all three copies made in 1.7 to 2.5 s, without the AI (n = 3) |
| Its controls | 287 of NIST SP 800-53 Moderate, each in one of four states: 38 with findings, 16 assessed in part, 11 waiting for the client's own evidence, 222 outside what can be read from a server |

**What the search is worth.** It was put on trial itself. Each number was raised by one and looked up again, so that every one of them was wrong. Of the 412 different numbers above twenty in the engineer's copy the search caught 83. The other 329 happened to stand somewhere in a model that holds 3,177 different numbers: addresses, ports, rules, days. So the search is a guard, and no proof. What carries the claim is the construction: one model, and a page that has no other source.

The last row of the table is the one to look at twice. A paper that shows 222 controls as "outside what can be read" looks less impressive than one with a green tick beside each. It is also the one an auditor can work with.

### What it means in the office

Once the servers and the firewall have been read, an audit is ready in seconds, and the smallest client gets the same chapters as the largest. The person who decides reads five pages, the engineer beside them reads two hundred, and both read the same truth. And when one of them asks "Where does this number come from?", there is an answer, with the server, the rule and the line.

---

<a id="c20"></a>

**20 · SUPPLY CHAIN**

## 121 packages became 60. Each of them is on trial

Every program is mostly other people's work. That's how software is built, and it's also the shortest way into a company: poison one small package that thousands of programs take in, and wait. So this program has one list of sixty names. Behind each stands one version, the fingerprint of the one file that may be taken, and where there is one, the build that signed it. Nothing gets in that doesn't stand there.

![Sixty packages, each with its fingerprint, and a newer one that has to wait.](assets/loops/c20.webp)

*Sixty packages, each with its fingerprint, and a newer one that has to wait.*

### The problem

A package is a building block from somebody one has never met. The program runs on a server with high rights and speaks to other servers. So whatever is inside a package runs there as well.

In 2026 this was no theory. Public package registries, the ones for Python and the ones for JavaScript, had one poisoned release after another. The usual pattern: a maker's account or build is broken into, a new version comes out that looks like every other, and it carries a thief. Somebody notices, and it's withdrawn. In the cases where the hours are known, that took between eight minutes and about thirteen days. Whoever updated in that window had it.

Doing nothing is no answer either. The Python version this program ran on until December could stop answering everybody after two callers had torn off their lines. That fault was reproduced here. Its cure was an update.

### What was weighed

| | |
|---|---|
| Always the newest | Closes every known hole, and takes each poisoned release in its first hour |
| Freeze everything and touch nothing | No poison, and no repairs |
| A scanner that reports known holes | Good, and it can only know what has been found. It says nothing about the file itself |
| Write everything oneself | A lock one has made up oneself is worse than a known one with a known fault |

### The decisions

The first rule was plain: no packages at all without a person's yes. On 18 October 2026 Ryan made a principle of it. A package comes in where it is the better work, is standard in the industry and is easy to fold in, and only after it has been looked at against exactly this danger; "We don't want to complicate things and be full of too many packages that aren't supported". On 24 December he gave the order to bring all of it up to date. One day later there was one list, and one tool that looks at every package before it is fetched.

### How it works

**1. One line says everything.**

```
numpy==2.5.5 --hash=sha256:ae9cfe4e…f6fdca  # numpy/numpy numpy/numpy-release/wheels.yml
#   Only the names reader's own process loads it.
```

The fingerprint is shortened here. Name and version, the SHA-256 of the one file, the project it comes from, and the build that signs it. A SHA-256 is 64 letters and digits that come out different when a single letter of the file changes. The lines under it say in words what was looked at, and why it was let pass.

**2. Fourteen days in the waiting room.** Nothing is taken in the first two weeks after it came out. The number isn't a feeling. It stands just above the longest time a poisoned release is known to have stayed online, among those whose hours are on record. There is one exception, for a repair that closes a hole which reaches this program, and it takes a written reason.

**3. The questions.** Before a file may be fetched, the tool asks the registry and a second, independent place about it, and stops at the first thing a person has to see:

```python
if file["yanked"]:
    said.append("withdrawn by its makers: %s" % file["yanked"])
if age(file, now) < RIPE_DAYS and not pin.noted("taken early:"):
    said.append("out for %d days, not %d" % (age(file, now), RIPE_DAYS))
if by != (want or ""):
    said.append("signed by %s, and the list says %s" % (by or "nobody", want or "nobody"))
```

The last question is the strongest. Many projects no longer upload from somebody's laptop. A public build machine makes the file and signs that it did, from which source, by which recipe (Trusted Publishing). So a thief who has only stolen the maker's password can still upload a file, and it carries the wrong signature or none. Then the line and the file no longer agree.

**4. The file is opened, and nothing of it is run.** The tool reads the archive the way customs reads a crate. Would something land outside its own folder? Is there a file Python runs by itself at every start, a favourite place for a thief? Is there compiled code nobody can read? Does each file agree with the list inside the package? Is the text of the program the same as in the maker's public source?

**5. The environment is the list, file by file.** A new environment is made beside the old one. The tool holds it against the list down to the single file, watches the first start, and runs the program's own tests in it. Only then are the two exchanged.

**6. One sentence on every known hole.** Where a hole is published against something on the list, one sentence is written under it: whether it reaches this program, and when it will be closed. "Rated low, and not on a road of ours" is an answer. Silence isn't.

### What it proved

| | |
|---|---|
| Packages, installed or on a list | **121 before, 60 after**: 48 in the program, 7 that build it, 5 that test it |
| Signed by their maker's own build | 32 of 60. The signatures themselves were checked, and ten that had been broken on purpose were all refused |
| Not signed | 28 of 60. For each, another well-known project had taken the same file and written down the same fingerprint |
| The program text inside against its maker's public source | the same, but for nine small files that are made while a package is built; those were read |
| Known poisoned versions among them | none, as far as anybody has published |
| Packages the biggest cut removed | 48, when the reader of names was written out in 491 lines (chapter 10) |

**What it doesn't prove.** The exchange of the whole environment was rehearsed twice with these sixty packages, packed again from the laptop they were on. Fetching all sixty anew and exchanging them in one command, as the tool stands now, is still to come. And it can't prove that no maker was ever broken into. A poisoned file can carry a good signature, if the thief sat in the build itself. That is what the two weeks are for. And nine packages bring machine code that can't be held against its source; seven of those are signed.

The release itself is held to the same rule. Its own files stand on a list with their fingerprints, signed with a key made for nothing else, and the set-up and every agent refuse what isn't on it (chapter 16).

### What it means in the office

When the news says that some package with a strange name has been poisoned, the question is always the same: are we affected? Here the answer is a look at one list with sixty lines. The company can show it to a client, an insurer or an auditor, together with the reason for each. And it is short, because everything that wasn't needed has gone.

---

<a id="c21"></a>

**21 · EVALUATION**

## Six sealed cases, and none missed. That still allows 39 percent

A program that repairs servers will sooner or later be asked one question by everybody who has to answer for it: how do you know? "The tests are green" is not an answer. A test only finds what somebody thought of. So this program was asked the same question in five different ways, and what they can't say is written down beside what they can.

![Six sealed cases, and none missed. The curve says how much six can still hide, and what sixty would say.](assets/loops/c21.webp)

*Six sealed cases, and none missed. The curve says how much six can still hide, and what sixty would say.*

### The problem

There are two parts in this program, and they fail in different ways. Code fails the same way every time, so a test can hold it. A model fails differently every time, in good English, and most convincingly where it's wrong.

And there's a trap for everybody who builds such a thing with an AI: whoever wrote the code also writes the test. Then both share the same mistake, and the test nods.

### What was weighed

| | |
|---|---|
| Many more tests | Version 8.3.2 had 13,669. They passed while wrong output stood on the page, because a good part of them read the source and not what the program did |
| A demonstration on a prepared case | Shows that it can work, never how often |
| A public benchmark | Measures the model, not this program |
| Real solved cases, with the answer written down first | Slow, few and the only thing that measures what an engineer would have found |

### The decision

It is a rule rather than a day. Done means: the built program, on a real Windows server, a whole working day from the first look to the time entry, and every page looked at by eye. On 5 November 2026 Ryan said what he thought of the other way: "What you've built is just, hey, I'm going to make 1 million tests for Ryan." After that came fewer tests and harder ones, and a lab.

### How it works

**1. The answer first.** For the AI, twelve cases were taken that an engineer had already solved. What counts as found was written down before the first call. The trade calls such a set of cases *evals*. Six of them were locked away and opened once, at the very end, after all the tuning was over. This is called a held-out set. It is the only honest way, because every case one has looked at while improving has already been learned by heart.

**2. A twin.** Wherever a second way to the same answer exists, both are run and compared. The reader of names stands beside its publisher's own program. A new version of the collector stands beside the old one, on the same machine, line against line. And where a script has to be understood before it runs, no copy is trusted: the parser is Windows' own.

**3. Broken on purpose.** On lab machines stands Pellworth, a company that doesn't exist: real Windows servers with a made-up past in them: some 300 accounts, files, shares, expired passwords, the leftovers of an earlier IT firm, and fifteen faults laid in like the ones an engineer meets. The answers lie in a file that the program and its AI never get to see. Before anything was measured on them, a second AI that hadn't built them went through the machines, first without the answers and then with them. All fifteen causes were there, and so were seven places in which the lab itself told something untrue. Those came first. A crooked ruler measures nothing.

**4. Attack it.** 554 scripts that change something were put to the gate that lets only reading scripts pass. The set-up was cut at each of its 73 operations. The conversation was killed 82 times in the middle of its work, with a stand-in playing the AI: nothing was lost, and nothing was there twice.

**5. A fresh reader.** On the last day an AI session that had built none of it read every change since the version before, with one order: find what's wrong. It came back with 53 findings, and they were repaired before the release. The most serious would have hit the first evening: a safety check in the update counted the rows of the record, and an older office with AI readings would have been refused, because the new version rightly adds rows. That is the kind of fault no test finds, for the test had been written by the same hand.

### How much a number is worth

If something works *n* times out of *n*, how often might it still fail? There's an exact answer (Clopper and Pearson, the one-sided bound), for 95 percent certainty:

```
p_max  =  1 − 0.05^(1/n)
```

| What was seen | n | Failed | It could still fail in at most |
|---|---|---|---|
| Changing scripts that passed as reading ones | 554 | 0 | 0.54 % |
| Quoted lines that aren't in the record | 418 | 0 | 0.71 % |
| Sealed cases missed altogether | 6 | 0 | **39 %** |

The first two rows are strong. The last is six cases, and a formula doesn't make more of it. And even the strong rows hold only for things like the ones that were tried, and the formula takes every try for a fresh throw of the dice, which lines quoted from the same few servers aren't quite. Somebody who thinks up a new kind of script isn't in the 554. That's why the gate asks for what it knows, and stops at what it doesn't.

### What it proved

| | |
|---|---|
| Sealed cases, AI on real records | **3 found whole, 3 in part, 0 missed** (n = 6). All 418 lines it quoted, here and on the open ones, stand in the records. Of its own sentences some two dozen were looked up, the gravest first, and they hold; the rest were not |
| The open ones beside them | on the first reading 2 found, 2 in part, 2 missed (n = 6). It threw out the right cause for a weak reason, and it believed a setting because of its name |
| The names reader beside its publisher's | 3,158 of 3,159 texts the same, the one explained |
| The collector, on six versions of Windows Server from 2012 to 2025 and on Windows 11 | 45 runs beside the older one, each ended by itself; what is missing was left out on purpose |
| The program's own tests on the state that was released | 4,540 ran, 4,526 passed in one go; the 14 others were looked at one by one: 8 need files that lie on one computer, 6 depend on seconds. All passed there or alone |
| The way through the layers | 0 wrong of 3,301 imports |

### What isn't proved

- **The real AI in the released file.** It was measured in the days before. In the last walks a stand-in played its part.
- **The second reader on a real server.** Over a made-up company it ran whole (chapter 12). On a real server's record it had begun when the trial ended.
- **An agent across the open internet**, behind a client's own firewall.
- **Seven checks of the firewall** that read a traffic log. Five wait for the first real one, two need the servers' own traffic. Until then they say that they don't know.
- **Six is few.** The next measurement needs dozens of sealed cases. They come from the work itself: every ticket that's closed with its proof is one.

### What it means in the office

Nobody has to believe that it works. For each claim there's a number, for each number how it was found, and beside it what nobody knows yet. That's also the best protection for the company. An engineer who knows where a tool is weak looks there himself. One who has been told that it's perfect stops looking.

---

<a id="c22"></a>

**22 · ARCHITECTURE, RESEARCH**

## 210,257 lines in seven months. Then half of them went, and it could do more

On 6 March 2026 there was a page of text: what the thing should be. On 29 December there was NinjaToolKit One. Between the two lie 8,703 commits, 67 tagged versions, a list of 584 sources and 119 numbered decisions. The most important step on that road made the program smaller. This chapter is about the decisions, because the code was written by AI, and the decisions weren't.

![The year. Each point is one instruction, at its day and its hour.](assets/loops/c22.webp)

*The year. Each point is one instruction, at its day and its hour.*

### The problem

An AI that writes code is very fast. It's also always willing. Ask it for a feature, and there's a feature. Ask a hundred times, and there are a hundred, each of them good, each with its own way of reading the database, its own list of names and its own little cache. Nobody decided that. It just grew.

By October 2026 the program was measured, and the numbers were plain: 210,257 lines. One file of 12,087. 22 modules that imported each other in a circle, so that none of them could be changed alone. Two different clients for the same AI. 0 of 26 tables with strict types. It worked, engineers could use it, and every new thing took longer than the one before.

### What was weighed

| | |
|---|---|
| Go on building | Each month a little slower, until nobody dares to touch anything |
| Begin anew in an empty folder | Clean, and everything learned from real servers has to be learned again |
| Rebuild inside the running program, piece by piece | The slowest to begin with. The program works on every evening of the way |

### The decisions

On 17 October Ryan chose the third: "We already have this version 8.3.1, and you're just basically modifying that and enhancing that." With that came the rule he had given a month before: "I want less code. I want you to reuse and find and adapt code rather than building and building on top."

The year has a handful of days like this one, on which a sentence changed the shape of everything after it.

| Day | What was decided | What it changed |
|---|---|---|
| 6 March | A specification before the first line of code | The first commit is a text |
| 17 September | "I need to log into a thing and see problems and then have the AI remediate them." | From a tool that makes reports to one that carries a repair to its end |
| 14 October | An agent of our own. SQLite and one program stay. No scanning of a client's network | One file on one server, and nothing that listens at a client |
| 17 October | "It will be multiple user" | Every write is short, every row knows who wrote it |
| 8 November | One conversation with everything in it, a best guess every turn (chapter 12) | The ladder of models was taken down |
| 10 November | What only the AI found reaches a client after an engineer has confirmed it | The line between a proof and an opinion |
| 13 November | One schema for the database. The 64 old steps go | The record begins clean |
| 25 December | The older program comes out, whole | 174,738 lines of Python became 98,426 |

Not one of these is about code. Each is about how an office works, what may never happen, and what is worth its price. For the one of 8 November there was an experiment with numbers. The others rest on how such an office works on an ordinary day.

### How it works

**1. Twelve layers, one direction.** Every module belongs to one layer. The ground is `core`, the top is `web`, and a module may import only from its own layer or from one nearer the ground:

```
core → domain, store → ingest → judge → ai · remediate · audits → operate → web
the agent and the set-up stand apart; nothing imports them
```

The three in the middle may not know each other. So the AI can't reach for the part that changes servers, because there is no road from one to the other, and only the layer above can bring them together. A guardrail made of architecture holds better than a sentence in a prompt.

**2. A rule that's counted.** The rule isn't in a manual. A small tool reads every import in the program as a syntax tree and gives each layer a rank:

```python
RANK = {"core": 0, "store": 1, "domain": 1, "ingest": 2, "judge": 3,
        "ai": 4, "remediate": 4, "audits": 4, "operate": 5, "web": 6}
```

An import upwards fails a test, and with it the release. While the rebuild was going on, old sins stood on a list that could only get shorter. Engineers call that a ratchet: it turns one way. On the day of the release, 0 of 3,301 imports ran against the grain, and there was no circle left.

**3. A memory that isn't a conversation.** An AI forgets with every new session. So the project has its own memory, in files: what is being built now, every decision with its number, its day and its exact words, every source with the day it was read. The newest word wins over the older one, and the page it contradicts is changed the same day. An outside fact, a version, a limit, a price, is read again at its source before it goes into the code. That is how the list of 584 sources came together, and 39 files of research with about 120,000 words.

The product has the same shape. It keeps its state in the record and not in the chat, it lets the model propose and code check, and it leaves what can't be undone to a person (chapters 13 and 14). What was learned by building with AI went into what was built, and back again.

**4. Dead ends stay on paper.** The ladder of models that found 24 of 50 cases. The second program for the reader of names. The page of cogs. Each was built, measured, judged and taken out, and its reason stands in the record. So nobody builds it a second time, and nobody has to take the present shape on faith.

### What it proved

| | October, 8.3.1 | December, One 1.0.0 |
|---|---|---|
| Lines of Python | 210,257 | **102,474** |
| JavaScript and styles | about 13,000 lines inside Python strings | files of their own: 13,741 lines of JavaScript, 2,246 of styles |
| Modules | 206 | 574 |
| Longest circle of imports | 22 modules | **none** |
| Imports against the layers | not counted | **0 of 3,301** |
| Packages, installed or listed | 121 (on 25 December) | **60** |

More modules and half the lines: the average file went from about a thousand lines to 179. A person can read that, and so can an AI, whole, before it changes anything.

And in the smaller one is more: an agent of our own, a watch around the clock, a talk that survives being killed, changes with a way back, both audits built new, a set-up that survives a power cut, and a door for other AIs.

What the numbers don't prove is that a smaller program is a better one. They prove that it can still be changed. In software, that's what age is about.

### What it means in the office

The program belongs to nobody's memory. Why something is the way it is stands beside it, with the day and the reason. Whoever continues it, a person or an AI, begins with all of that and not at zero. And a wish that comes up on Monday goes into a system with a place for it, and doesn't wait behind the last hundred wishes.

---

<a id="c23"></a>

**23 · PRODUCT AND SYSTEM ARCHITECTURE**

## What it grows into, and the place that is already waiting for it

**All of this chapter is next. None of it is built.** It stands here because one can read off a good architecture what will be easy. A new kind of machine needs a reader, its checks and its card. The client's one list, the ticket, the approval, the proof, the papers and the audits are there already, and they don't ask where a fact came from.

![What exists is metal. What comes next is drawn in light, where the place for it is waiting.](assets/loops/c23.webp)

*What exists is metal. What comes next is drawn in light, where the place for it is waiting.*

### The problem

An office doesn't look after servers and firewalls. It looks after a client. Between the firewall and the server is a switch that nobody drew on any plan. The mail has moved to Microsoft 365. The backup is in a third place, the ticket in a fourth. On Larkmoor's Monday an engineer would have had seven windows open to see one night whole.

The usual cure is an integration for each: a button here, a tab there. Then there are seven windows inside one program.

### What was weighed

| | |
|---|---|
| A page for every system | Quick to show. The facts stay as far apart as before |
| Take over what the other systems do | A second ticket system, a second backup console. Nobody needs them twice |
| One reader for each source, into the same record | The same checks, the same graph, the same loop, the same yes. More thought at the beginning, less with every source after it |

### The decision

Everything that comes goes the third way. Ryan has named the next stages through the year: the backups in August, the switches and the audits of Microsoft tenants on 15 November, Linux servers and desktops on 22 December, the tickets and the mail on the evening of the release. None of them was let into this version. "Later" is a list with a place for each of them, and nothing on it is forgotten.

### How it works

**The four sockets.** What a new source has to fit into exists today:

```
reader   →  facts with their source, their section and the second they were read
check    →  one contract: needs, decide, outcomes, examples, and what would make it acceptable
link     →  this leans on that, and here is the proof
hand     →  a change: backup, proof, action, way back, and a person's yes
```

This is what a check declares, whatever it's about. It's the program's own code, shortened:

```python
@dataclass(frozen=True)
class Check:
    id: str
    needs: tuple                 # without these it may not say "healthy"
    decide: Callable             # fault, healthy, undetermined, not applicable
    outcomes: tuple
    examples: tuple = ()         # which it has to get right, every time
    scope: str = "server"        # a server, a domain, a client, everything
    acceptable: tuple = ()       # what would make it fine, and the question that finds out
```

A switch that still speaks Telnet, a tenant without a second factor, a Linux server whose root signs in from outside: each is a `Check`. From there on it stands on the same list, in the same order of urgency, and ends in the same audit.

**Switches.** *Next.* Their configuration is read as a file, as the firewall's is. The configuration says which port belongs to which network. Which card hangs on a port stands in a second list, the one a switch keeps of the cards it has heard, and that is one more output to read. The program already knows each server's card. Put side by side, the two give a cable. It is the last piece missing in the drawing between the wall and the server: which port, which network, and what else hangs on it.

**Microsoft 365 and Azure.** *Next.* An audit of the tenant, beside those of the servers and the firewall: who has which rights, who signs in without a second factor, which mail rule sends everything out. The audits' frame exists, and so does a sign-in with Microsoft, built and not yet tried with a real tenant. With it comes a review an owner really asks for: **what should move to Azure, and what shouldn't.** The seed of it is in the site audit today. Each server gets a suggested move by a rule that is printed beside it, and an order:

| Rule, from the program | Suggestion |
|---|---|
| it hosts the other servers | stays until its guests have moved |
| it is a domain controller | one goes to Azure, one stays on site |
| it serves file shares | Azure Files; the data moves first |
| it is physical | looked at before anybody promises a size |

What comes on top is the measured side: what a server really uses, over weeks, from its agent. With that a proposal can also say "leave this one where it is", with the reason. An engineer reviews it before a client sees it.

**Tickets through the harness.** *Next, and the largest step.* A ticket comes in: "Nobody finds their files since this morning." It finds its client by the same evidence as every reading, or it becomes a question. Then it goes into the loop that is there: the client's record, what its agents have said in the last hours, and the AI that reads, asks and doubts. It comes back as a proposal, with the lines it stands on. **A person reads it and says yes, or no, or asks.** That is human in the loop, and it's the same gate as today, so there is no second, weaker door for tickets. At the end the time entry and the note go back to where the ticket came from.

On Larkmoor it would have been the first sentence of the morning. At 07:40 one ticket about sixty-two empty desktops would have met a record that had held one line since the weekend: DC1 gets no more changes from DC2.

**Mail over MCP.** *Next.* The program writes its papers already: the report, the list of what needs a yes, the mail to the client and the one to the team. Today somebody copies them. MCP is the open way in which AI programs give each other tools, and this one speaks it as a server (chapter 15). Through the mail tools an office already uses, the report, the audit, a proposal or an approval would go to the client, and the answer would come back into the ticket it belongs to. Sending is an act like any other. A person presses.

**Backups.** *Next.* Before a change the program asks for a way back, and it waits while a backup runs on that server. What it can't see is whether the image of last night, in another system, is any good. A reading connection to the backup's own service closes that. Then a change can say on what it stands: "Last good backup 23:10, tested." Or it can stop, because there's none. On Larkmoor the backups had failed since Friday, and step five had no way back. That is the sentence one wants to read *before* the yes.

**Linux and desktops.** *Next.* The record's contract doesn't mention Windows. A Linux server needs a collector in Bash, an agent, checks of its own, and a gate that knows which commands only read there. The last is the real work, and nothing goes out before it stands. Desktops are the opposite: the collector already runs on Windows 11, and the agent reads through calls that Windows 11 has too. What they need is a way to look at hundreds of machines that are almost the same. The learning of what's only noise (chapter 9) is the beginning of it: show the three that differ.

### What it proves

Nothing yet, and that is said on purpose. One thing can be measured today: how much of the program knows what kind of machine it's working on. The readers, 60 modules, and the checks, 113, do. So do the collector, the agent and the gate for scripts, which speak Windows and would each get a sibling. The ticket, the money, the approval, the papers, the agents' door and the drawing take what those hand them. It has been done once: when the firewalls joined the servers on the new screens, on 25 December, they got their list, their ticket and their drawing from what was there.

### What it means in the office

Each of these steps takes one window away. In the end there is a client, and one place where everything about that client meets: what stands there, what is wrong, what was promised, what was done, and who said yes to it. The ticket finds its own evidence, the engineer decides, and the client gets the answer with its proof. The company keeps its systems, and they begin to talk to each other.

---

WatchGuard, Firebox and Fireware are trademarks of WatchGuard Technologies, Inc.; Windows and Windows Server of Microsoft; Claude of Anthropic. None of them has taken part in this work or endorses it.
