# Windows Lab

A course in the Windows command line, taught in a simulated company network that runs entirely in the browser. It is the sister of Linux Lab: plain HTML, CSS and JavaScript modules, no build step, no dependencies.

**Part 1, Command Line Foundations** goes from the first `dir` to your own diagnosis: the Command Prompt, PowerShell and its objects, users and permissions, processes and services, networking, scripting, troubleshooting, difficult customers, the ticket desk, a midterm, a final exam and a capstone.

**Part 2, Remote Administration and Support** is about machines that you never touch: PowerShell remoting, SSH and Remote Desktop, the help desk, Active Directory, DNS, DHCP and a switch, servers and storage, security, Microsoft 365 with Entra ID and Exchange Online, monitoring, automation, virtual machines and recovery, professional practice, a night on call and a final project.

**Exam Preparation: A+ Core 2** goes through all 36 objectives of CompTIA A+ Core 2 (220-1202, document version 4.0): what the first two parts do not teach, from file systems and macOS to malware removal, Wi-Fi, disposal, safety, licenses and AI. It has hands-on lessons, matching tasks in the style of performance-based questions, and a practice exam with 90 questions, a clock and a result by area. The questions are our own. The course is independent and not endorsed by CompTIA, and it does not cover Core 1.

**Exam Preparation: Network+** goes through all 25 objectives of CompTIA Network+ (N10-009, document version 5.0). The learner configures a simulated router and core switch over SSH: static routes, subinterfaces, PAT, HSRP, VLANs, trunks, LACP, spanning tree, port security, access lists. Six scenarios with faults on these devices have to be found and repaired. It also has matching tasks, conversations and a practice exam with the weights of the real one. A short reading names what is expected in the successor, N10-010.

**Practice Scenarios** are 100 tickets in five levels: the help desk (20), the remote desk (20), difficult customers (15), servers and the network (25) and major incidents (20). A ticket contains the words of a user and a network in which something is wrong. There are no grades and no commands to copy: the learner hands in the work, and it is a pass or a fail, with the reason for each expectation that is not met. In the tickets with difficult customers, a conversation counts as well. Opening the solution ends the attempt, so a pass is always the learner's own work. The passes lead to a printable **work record**: fields of work, tickets resolved, and the commands that were used.

After a pass, the learner closes the ticket: a priority, and a note with symptom, cause, fix and proof. The lab says what a colleague would miss in it, and which priority it would have given. Five questions help to turn the ticket into a story for an interview.

**Daily review** (`#/review`) brings finished lessons back after 1, 3, 7, 16, 35 and 90 days, with the task alone. **Interview practice** (`#/interview`) has twelve questions with strong answers. **Exams** (`#/exams`) shows what fits CompTIA A+, Network+, AZ-802 and MD-102, what does not, and where each objective of A+ Core 2 and Network+ is taught. The Field Guide has the acronyms of both (`#/guide/acronyms`). The percentages there come from the pages of CompTIA and Microsoft and have to be checked now and then; the date is in `js/exams.js`.

**For employers** there is a page of its own (`#/employers`): what a work record shows and what it does not, a sample record of an invented person, a ticket to try, and how to check a record in ten minutes. A learner can share a record as a link. The link carries the name, the tickets and the dates, and nothing is stored on a server.

Together: 213 lessons, 65 scenarios, 13 conversations, 122 readings, 40 matching tasks, 100 tickets, 40 knowledge checks, a midterm and four long exams. Every item has its own technical plate as artwork.

## Run it

- **Windows:** install [Node.js](https://nodejs.org) 20 or newer and double-click `start.bat`.
- **Anywhere:** `node server.js`, then open <http://localhost:8080>.
- **Docker:** `docker build -t windows-lab . && docker run -p 8080:80 windows-lab`
- **GitHub Pages or any web server:** copy the folder. There is nothing to compile.

Opening `index.html` directly from the disk does not work, because browsers do not load JavaScript modules from `file://`.

## How it is made

| Path | What it is |
| --- | --- |
| `js/sim/` | The simulation: a PowerShell parser and interpreter, `cmd.exe`, about 380 cmdlets, about 90 programs such as `ipconfig` and `robocopy`, 13 machines, Active Directory, DNS, DHCP, a firewall, IIS, Hyper-V, a switch, and a tenant of Microsoft 365 |
| `js/course/` | The lessons, one file for each chapter, and the second edition in `x1.js` and `x2.js`. `p1.js` to `p5.js` are the practice tickets, `tp.js` is the chapter on difficult customers, and `c1.js` to `c4.js` are the four areas of A+ Core 2, and `n1.js` to `n4.js` are Network+. `lib.js` explains the format |
| `js/art.js`, `js/art-map.js` | The artwork, drawn on a canvas, and which plate belongs to which lesson |
| `js/app.js` | The pages: start, lesson, knowledge checks, conversations, tickets, Field Guide, course record and work record |
| `js/work.js` | The work record, the page for employers, the sample, and the link that carries a record |
| `js/desk.js`, `js/review.js`, `js/interview.js`, `js/exams.js` | Priorities and notes, the daily review, the interview questions, the map of the exams |
| `js/account.js`, `js/account-ui.js`, `js/report.js` | The optional account, and the button “Something is wrong here” |
| `js/guide-data.js` | The tables of the Field Guide |
| `tests/` | See below |

A lesson is an object with a text, a task, a reference solution and a check. The check looks at the simulated network and not at the typed text, so every way that works is accepted. A conversation is a list of steps with three answers each: good, acceptable, or harmful.

## Languages

The interface is in the seven languages of Linux Lab: English, Spanish, Thai, Japanese, Chinese, German and Latin. The button with the globe changes them. English is the source (`js/course/`); `js/i18n/ui-xx.js` has the interface and all titles, `js/i18n/xx/CHAPTER.js` one chapter. A chapter that is in the list `CHAPTERS` of `js/i18n.js` must exist in all languages; the others are shown in English with a note. What a terminal prints stays English, as on a real server. `scripts/translate.mjs` shows a chapter for translating, and turns the result into the file. `tests/i18n.mjs` compares code, numbers and structure with English. The translations have not been read by native speakers yet.

## Tests

`npm test` replays the reference solution of every lesson and scenario (each must start unsolved and must be solved by its own solution), tries about 145 other correct answers and 40 wrong ones, works on the tickets in 80 other good ways (which must pass) and in 114 tempting wrong ways (which must fail), looks for every subject of the objectives of A+ Core 2 (36) and Network+ (25) in the texts (`tests/exams.mjs`), compares the simulation with about 130 facts about PowerShell and cmd, checks that every lesson has its own artwork and that the colors are readable, and types thousands of random lines to find crashes. `node tests/run.mjs s4-vlan` shows the full session of one lesson.

`npm run test:browser -- firefox` opens every page in a real browser, solves every lesson and ticket through the page itself, and looks for errors, dead links and text that does not fit. It knows `chromium`, `firefox`, `webkit` (the engine of Safari) and `phone` (WebKit in the size of an iPhone), and it needs [Playwright](https://playwright.dev). GitHub runs all of these for every pull request and after every change on `main` (`.github/workflows/tests.yml`).

## Progress

Progress is stored in the browser of the learner. Nobody needs an account, and a code carries the progress to another device.

Whoever wants an account uses the one of Linux Lab: the same Cloudflare Worker (`worker/` in the repository of Linux Lab), the same session in the browser, and the sign-in module of Linux Lab, which is loaded from `/linux-lab/js/auth.js` and not copied. Windows Lab keeps its progress there under `labs.windows`. Two devices are merged, so that nothing is lost, and deleting means deleting everywhere. The commands that a learner types are never sent.

The button “Something is wrong here” sends the lesson, the version and the text to the same Worker, without a name. The reports are read in the console of the owner (`admin.html` in the repository `Jbag4040.github.io`).

## Before you publish a new version

`npm run bump-version` writes a new version number behind every script, so that browsers do not mix old and new files.

If the source of the website (Settings, Pages) is **GitHub Actions**, a change on `main` is published only after all tests have passed. If it is **Deploy from a branch**, it is published at once, and the tests only report.

## License

Copyright © 2026 Jonathan Philip Mayo. All rights reserved. See `LICENSE`. The typefaces Atkinson Hyperlegible Next and Mono have their own open licenses in `vendor/fonts`.

Windows, PowerShell, Hyper-V and Active Directory are trademarks of Microsoft. This project is independent and is not connected with or endorsed by Microsoft. Harborpine and its people are invented.
