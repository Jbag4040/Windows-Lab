# Windows Lab

A course in the Windows command line, taught in a simulated company network that runs entirely in the browser. It is the sister of Linux Lab: plain HTML, CSS and JavaScript modules, no build step, no dependencies.

**Part 1, Command Line Foundations** goes from the first `dir` to your own diagnosis: the Command Prompt, PowerShell and its objects, users and permissions, processes and services, networking, scripting, troubleshooting, a midterm, a final exam and a capstone.

**Part 2, Remote Administration and Support** is about machines that you never touch: PowerShell remoting, SSH and Remote Desktop, the help desk, Active Directory, DNS, DHCP and a switch, servers and storage, security, monitoring, automation, virtual machines and recovery, professional practice, a night on call and a final project.

Together: 118 lessons, 35 scenarios, 33 readings, 16 knowledge checks, a midterm and two long exams. Every item has its own technical plate as artwork.

## Run it

- **Windows:** install [Node.js](https://nodejs.org) 20 or newer and double-click `start.bat`.
- **Anywhere:** `node server.js`, then open <http://localhost:8080>.
- **Docker:** `docker build -t windows-lab . && docker run -p 8080:80 windows-lab`
- **GitHub Pages or any web server:** copy the folder. There is nothing to compile.

Opening `index.html` directly from the disk does not work, because browsers do not load JavaScript modules from `file://`.

## How it is made

| Path | What it is |
| --- | --- |
| `js/sim/` | The simulation: a PowerShell parser and interpreter, `cmd.exe`, about 360 cmdlets, about 80 programs such as `ipconfig` and `robocopy`, 13 machines, Active Directory, DNS, DHCP, a firewall, IIS, Hyper-V and a switch |
| `js/course/` | The lessons, one file for each chapter. `lib.js` explains the format |
| `js/art.js`, `js/art-map.js` | The artwork, drawn on a canvas, and which plate belongs to which lesson |
| `js/app.js` | The pages: start, lesson, knowledge checks, Field Guide, record |
| `js/guide-data.js` | The tables of the Field Guide |
| `tests/` | See below |

A lesson is an object with a text, a task, a reference solution and a check. The check looks at the simulated network and not at the typed text, so every way that works is accepted.

## Tests

`npm test` replays the reference solution of every lesson and scenario (each must start unsolved and must be solved by its own solution), tries about 100 other correct answers and 20 wrong ones, compares the simulation with about 130 facts about PowerShell and cmd, checks that every lesson has its own artwork and that the colors are readable, and types thousands of random lines to find crashes. `node tests/run.mjs s4-vlan` shows the full session of one lesson.

## Progress

Progress is stored in the browser of the learner, and nothing is sent anywhere. The button "Progress" shows a code that carries it to another device.

## Before you publish a new version

`npm run bump-version` writes a new version number behind every script, so that browsers do not mix old and new files.

## License

Copyright © 2026 Jonathan Philip Mayo. All rights reserved. See `LICENSE`. The typefaces Atkinson Hyperlegible Next and Mono have their own open licenses in `vendor/fonts`.

Windows, PowerShell, Hyper-V and Active Directory are trademarks of Microsoft. This project is independent and is not connected with or endorsed by Microsoft. Harborpine and its people are invented.
