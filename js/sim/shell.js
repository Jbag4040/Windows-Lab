/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// One terminal window: which shell runs in it, on which machine, as whom. Commands go in as text, coloured pieces come out.
import { createWorld, NB, DOMAIN, connect, findMachine, isLocalAdmin, idsOf, adUser, SYS, nic, dhcpAsk } from './world.js?v=20270102043904';
import { parse, PSParseError, exec, Scope, PSError, Signal, report, CMDS, EXES, ALIAS, resetSteps, callBody, spread } from './eval.js?v=20270102043904';
import { render, obj, str, TYPE, Hash } from './objects.js?v=20270102043904';
import { locate, norm, can } from './fs.js?v=20270102043904';
import { runCmd, cmdNames, CLEAR } from './cmd.js?v=20270102043904';
import './cmdlets-core.js?v=20270102043904';
import './cmdlets-system.js?v=20270102043904';
import './cmdlets-net.js?v=20270102043904';
import './cmdlets-ad.js?v=20270102043904';
import './cmdlets-cloud.js?v=20270102043904';
import './cmdlets-server.js?v=20270102043904';
import './exes.js?v=20270102043904';
import './exes3.js?v=20270102043904';

export { CLEAR };
export function createShell(user = 'alex') {
  let W, stack, log, history, unknown, buffer, base, width = 100, rec = null;
  const S = () => stack.at(-1);
  // A session: a shell on one machine under one account
  function session(m, who, kind = 'ps', o = {}) { const u = who.split('\\').pop(); const home = 'C:\\Users\\' + u; const s = { W, m, who, kind, elevated: false, home, cwd: home, maps: kind.remote ? {} : (m.maps[who] ??= {}), env: {}, scope: new Scope(), aliases: new Map(), st: { ok: true, last: true, code: 0, depth: 0 }, ...o }; s.admin = () => s.elevated && isLocalAdmin(W, m, who); return s; }
  const sh = {
    get unknown() { return unknown; }, W: () => W, session, get stack() { return stack; }, get width() { return width; },
    note(cx, cmd, p, input) { const s = cx.s ?? S(), args = Array.isArray(p) ? p : null; const flatV = v => v?.text ?? (v instanceof Hash ? '@{' + v.entries().map(([a, b]) => `${a}=${flatV(b)}`).join('; ') + '}' : Array.isArray(v) ? v.map(flatV).join(',') : str(v)); const flat = args ? args.join(' ') : Object.entries(p ?? {}).map(([k, v]) => `-${k}${v === true ? '' : ' ' + flatV(v)}`).join(' '); const src = input?.length ? ' < ' + input.slice(0, 50).map(x => x?.Name ?? x?.ProcessName ?? x?.sam ?? (typeof x === 'object' ? '' : str(x))).filter(Boolean).join(',') : ''; const r = { cmd: cmd.toLowerCase(), p: p ?? {}, s: flat + src, on: s.m.name, who: s.who, elevated: s.elevated, ok: true, line: cx.line ?? '', remote: !!s.remote, at: `${flat} @ ${s.cwd}` }; log.push(r); return r; },
    text: items => render(items, 4096).replace(/^\n+|\n+$/g, ''),
    // ---- a program such as ipconfig.exe, started from either shell
    native(x, args, cx, stdin) { const s = cx.s, r = sh.note(cx, x.name, args.map(str)); let res; try { res = x.run(args.map(str), { s, m: s.m, W, sh, cx, stdin, deny: 'Access is denied.\n' }) ?? ''; } catch (e) { if (!(e instanceof TypeError || e instanceof RangeError)) throw e; globalThis.labHole?.(e, x.name); res = { out: `The syntax of the command is incorrect. Try: ${x.name} /?\n`, code: 1 }; } const o = typeof res === 'string' ? { text: res, code: 0 } : { text: res.out ?? '', code: res.code ?? 0 }; s.st.code = o.code; s.st.native = true; s.st.last = o.code === 0; r.ok = o.code === 0; if (o.code) s.st.ok = false; return o; },
    // ---- a .ps1 file
    script(l, p, cx, input, out, a) { const s = cx.s, pol = s.policy ?? s.m.policy; if (!can(s, l, 'RX')) throw new PSError(`Access to the path '${l.full}' is denied.`); const blocked = pol === 'Restricted' ? `File ${l.full} cannot be loaded because running scripts is disabled on this system. For more information, see about_Execution_Policies at https://go.microsoft.com/fwlink/?LinkID=135170.` : pol === 'AllSigned' || (pol === 'RemoteSigned' && l.node.web) ? `File ${l.full} cannot be loaded. The file ${l.full} is not digitally signed. You cannot run this script on the current system. For more information about running scripts and setting execution policy, see about_Execution_Policies at https://go.microsoft.com/fwlink/?LinkID=135170.` : null; const r = sh.note(cx, l.name.toLowerCase(), {}); r.path = l.full; if (blocked) { r.ok = false; throw new PSError(blocked, { cmd: p.name.v ?? l.name, id: 'UnauthorizedAccess' }); } let body; try { body = parse(l.node.d.replace(/\r/g, '')); } catch (e) { r.ok = false; throw new PSError(`${l.full}: ParserError: ${e.message}`); } const sc = new Scope(cx.scope); sc.set('PSScriptRoot', l.full.replace(/\\[^\\]+$/, '')); sc.set('PSCommandPath', l.full); callBody(body, null, { ...cx, scope: sc }, { args: a.args, named: a.named, input }, out); },
    // runs a line of PowerShell inside another command and returns the text it prints
    inner(line, cx) { const o = []; exec(parse(line), cx, { push: v => o.push(v) }); return sh.text(o) + (o.length ? '\n' : ''); }, dhcp: (m, a) => dhcpAsk(W, m, a),
    batch(l, args, cx) { return runCmd.batch(sh, cx, l, args); },
    // ---- opening and closing sessions
    push(s) { stack.push(s); }, pop() { if (stack.length > 1) { const s = stack.pop(); return s; } return null; },
    elevate(kind) { const s = S(); const n = session(s.m, s.who, kind ?? s.kind, { elevated: true, cwd: 'C:\\Windows\\System32' }); stack.push(n); return n; },
    identity(cred, s = S()) { if (!cred) return s.who; const u = cred.who; return u.includes('\\') ? u.toUpperCase().startsWith(NB) ? NB + '\\' + u.split('\\')[1].toLowerCase() : u : u.includes('@') ? NB + '\\' + u.split('@')[0].toLowerCase() : adUser(W, u) ? NB + '\\' + u.toLowerCase() : u; },
    // tries to open a management session: name, service, firewall, rights
    remote(cx, target, { cred, ssh, cfg, ssl } = {}) {
      const s = cx.s, port = ssh ? 22 : ssl ? 5986 : 5985, c = connect(W, s.m, target, port), T = String(target); const f = m => { throw new PSError(`[${T}] Connecting to remote server ${T} failed with the following error message : ${m} For more information, see the about_Remote_Troubleshooting Help topic.`, { id: 'PSSessionStateBroken', target: T, conn: true }); };
      if (c.why === 'dns') f('The WinRM client cannot process the request because the server name cannot be resolved.'); const isIp = /^\d+(\.\d+){3}$/.test(T), who = sh.identity(cred, s);
      if (isIp && !ssl && !trusted(s.m.trusted, T) && !cred?.force) f('The WinRM client cannot process the request. Default authentication may be used with an IP address under the following conditions: the transport is HTTPS or the destination is in the TrustedHosts list, and explicit credentials are provided. Use winrm.cmd to configure TrustedHosts.');
      if (!c.ok) f(c.self ? 'The client cannot connect to the destination specified in the request. Verify that the service on the destination is running and is accepting requests. If the destination is the WinRM service, run the following command on the destination to analyze and configure the WinRM service: "winrm quickconfig".' : c.why === 'refused' ? 'The client cannot connect to the destination specified in the request. Verify that the service on the destination is running and is accepting requests. If the destination is the WinRM service, run the following command on the destination to analyze and configure the WinRM service: "winrm quickconfig".' : 'WinRM cannot complete the operation. Verify that the specified computer name is valid, that the computer is accessible over the network, and that a firewall exception for the WinRM service is enabled and allows access from this computer.');
      if (!c.m) f('The WS-Management service cannot process the request.'); if (cred?.bad) f('The user name or password is incorrect.'); const u = adUser(W, who); if (u && who.startsWith(NB) && (!u.Enabled || u.LockedOut)) f(u.LockedOut ? 'The referenced account is currently locked out and may not be logged on to.' : 'This user account has been disabled.');
      const ids = idsOf(W, c.m, who), jea = cfg && c.m.jea[cfg.toLowerCase()]; if (cfg && !jea) f(`The WS-Management service cannot process the request. Cannot find the ${cfg} session configuration in the WSMan: drive on the ${T} computer.`); if (jea ? !ids.includes(jea.group.toLowerCase()) && !isLocalAdmin(W, c.m, who) : !isLocalAdmin(W, c.m, who) && !ids.includes('remote management users')) f('Access is denied.');
      return session(c.m, who, 'ps', { elevated: isLocalAdmin(W, c.m, who), remote: T, cwd: `C:\\Users\\${who.split('\\').pop()}\\Documents`, fullCred: !!cred?.ssp, jea, scope: new Scope(), policy: undefined });
    },
    editor: null, // app.js puts a function here that opens the editor window
    run, reset, prompt, complete, setWidth: w => { width = Math.max(40, Math.min(200, w)); }, get view() { return view; }, get more() { return !!buffer; }, cancel() { buffer = ''; }, title, commandNames,
  };
  const trusted = (list, t) => list.split(',').map(x => x.trim()).filter(Boolean).some(x => x === '*' || new RegExp('^' + x.replace(/\./g, '\\.').replace(/\*/g, '.*') + '$', 'i').test(t));

  function title() { const s = S(); const k = s.kind === 'cmd' ? 'Command Prompt' : 'PowerShell 7'; return `${s.elevated && !s.remote ? 'Administrator: ' : ''}${s.sw ? s.sw + ' over SSH' : k} (${s.m.name})`; }
  function prompt() { const s = S(); if (s.ask) return s.ask.label; if (buffer) return '>>'; if (s.sw) return s.swMode === 'conf' ? `${s.sw}(config)#` : s.swMode === 'if' ? `${s.sw}(config-if)#` : `${s.sw}#`; return s.kind === 'cmd' ? `${s.cwd}>` : `${s.remote && !s.ssh ? `[${s.remote}]: ` : ''}PS ${s.cwd}>`; }

  // Runs one typed line. Returns pieces of text: [{t, cls}], or CLEAR
  function run(line) {
    const out = []; const add = (t, cls) => { if (t === '' || t === undefined) return; out.push({ t, cls }); }; resetSteps(); W.clock += 7000; const s = S(); for (const m of Object.values(W.m)) m.tick?.(m, W);
    if (!buffer && line.trim() && !s.ask) history.push(line.trim());
    if (s.ask) { const a = s.ask; s.ask = null; try { const r = a.done(line); if (r) add(r); } catch (e) { if (!(e instanceof PSError)) throw e; add(e.message, 'err'); } return finish(out, line); }
    if (s.sw) { const r = s.swRun(line, s); add(r); return finish(out, line); }
    if (s.kind === 'cmd') { const cx = { sh, s, line, st: s.st, scope: s.scope, err: { push: t => add(t, 'err') }, host: (t, c) => add(t, c) }; const r = runCmd(sh, cx, line); if (r === CLEAR) return CLEAR; add(r?.replace(/\n$/, '')); return finish(out, line); }
    const src = buffer ? buffer + '\n' + line : line; if (!src.trim()) { buffer = ''; return []; }
    let tree; try { tree = parse(src); buffer = ''; } catch (e) { if (e instanceof RangeError) { buffer = ''; s.st.last = false; add('The script failed due to call depth overflow.', 'err'); return finish(out, line); } if (!(e instanceof PSParseError)) throw e; if (e.more && !(buffer && !line.trim())) { buffer = src; return []; } buffer = ''; s.st.last = false; add('ParserError:\n' + e.message, 'err'); unknown.push('ParserError'); return finish(out, src); }
    let pend = []; const flush = () => { if (pend.length) { const t = render(pend, width); pend = []; add(t, null); } }; let cleared = false; const cx = { sh, s, line: src, scope: s.scope, st: s.st, err: { push: t => { flush(); add(t, 'err'); } }, host: (t, c) => { flush(); if (t === CLEAR) { cleared = true; out.length = 0; } else add(t === '' ? ' ' : t, c ?? 'host'); } }; s.st.ok = true; s.st.depth = 0;
    const sink = { push: v => { pend.push(v); } };
    try { exec(tree, cx, sink); flush(); } catch (e) { flush(); if (e instanceof Signal) { /* return or exit at the prompt */ } else if (e instanceof PSError) { s.st.last = false; if (!e.done) { try { report({ ...cx, ea: 'Continue' }, e); } catch { /* already shown */ } } else add(`${e.cmd ? e.cmd + ': ' : ''}${e.message}`, 'err'); } else throw e; }
    if (cleared) { const o = finish(out, src); return o.length ? [CLEAR, ...o] : CLEAR; } return finish(out, src);
  }
  function finish(out, line) { if (rec) rec.write(`${line}`, out.map(x => x.t).join('\n')); return out; }

  // ---- what a lesson may look at
  const view = {
    get W() { return W; }, get user() { return user; }, m: n => W.m[n ?? base], get s() { return S(); }, get cwd() { return S().cwd; }, get log() { return log; }, get history() { return history; }, get unknown() { return unknown; }, get elevated() { return S().elevated; },
    // did('get-service|sc', x => ...) : was one of these commands run, and does the test accept it?
    did(names, test) { const n = names.toLowerCase().split('|'); return log.some(x => n.includes(x.cmd) && (!test || (test instanceof RegExp ? test.test(x.s) : test(x)))); }, typed: re => history.some(h => re.test(h)), times: re => history.filter(h => re.test(h)).length,
    file(p, n) { const l = locate(root(n), p); return l.node?.t === 'f' ? l.node.d : null; }, node(p, n) { return locate(root(n), p).node ?? null; }, chain(p, n) { return locate(root(n), p).chain; }, svc(name, n) { return W.m[n ?? base].services.find(x => x.Name.toLowerCase() === name.toLowerCase()); }, rule: (f, n) => W.m[n ?? base].fw.rules.filter(r => r.Enabled).find(f), user_: sam => adUser(W, sam), ad: sam => adUser(W, sam), dns: (h, t) => W.dns.filter(r => r.HostName.toLowerCase() === h.toLowerCase() && (!t || r.RecordType === t)), notes: () => W.notes,
  };
  const root = n => ({ W, m: W.m[n ?? base], who: SYS, elevated: true, home: stack[0].home, cwd: stack[0].home, maps: {} });

  // ---- a fresh network. `o`: {on: machine, kind, elevated, admin, setup}
  function reset(o = {}) {
    W = createWorld(user); base = o.on ?? 'WS-014'; log = []; history = []; unknown = []; buffer = ''; rec = null; const m = W.m[base], who = o.as ? (o.as.includes('\\') ? o.as : NB + '\\' + o.as) : NB + '\\' + (o.admin ? 'adm-' : '') + user;
    stack = [session(m, who, o.kind ?? 'ps', { elevated: !!o.elevated })]; if (o.setup) { const quiet = (...ls) => { for (const l of ls) { const r = run(l); if (r !== CLEAR && r.some(x => x.cls === 'err')) throw new Error(`setup: ${l}: ${r.map(x => x.t).join(' ')}`); } }; const el = stack[0].elevated; stack[0].elevated = true; o.setup({ W, m: n => W.m[n ?? base], sh: quiet, write: (p, t, n) => { const l = locate(root(n), p); if (l.node) l.node.d = t; else if (l.parent) l.parent.c[l.name] = { t: 'f', d: t, mt: W.clock - 36e5 }; else throw new Error('setup: no folder for ' + p); }, node: (p, n) => locate(root(n), p).node, user, s: stack[0] }); stack[0].elevated = el; stack = [stack[0]]; stack[0].scope = new Scope(); stack[0].cwd = o.cwd ? norm(stack[0], o.cwd).full : stack[0].home; }
    if (!o.setup && o.cwd) stack[0].cwd = norm(stack[0], o.cwd).full; log = []; history = []; unknown = []; W.notes = []; view.talk = null; return sh;
  }
  sh.transcript = r => { const old = rec; rec = r; return old; }; sh.root = root; sh.logRef = () => log; sh.historyRef = () => history;

  // ---- Tab completion: commands, parameters, paths
  function commandNames() { return S().kind === 'cmd' ? [...cmdNames(), ...EXES.keys()] : [...[...CMDS.values()].map(c => c.name), ...EXES.keys()]; }
  function complete(text) {
    const s = S(), m = text.match(/("[^"]*|\S*)$/), w = m[0].replace(/^"/, ''), pre = text.slice(0, text.length - m[0].length), first = /(^|[|;({&=]\s*)$/.test(pre); if (first && !/[\\/.~]/.test(w)) { const n = [...new Set(commandNames())].filter(x => x.toLowerCase().startsWith(w.toLowerCase())).sort((a, b) => a.localeCompare(b)); return { pre, list: n, quote: false }; }
    if (/^-\w*$/.test(w) && s.kind === 'ps') { const c = pre.split(/[|;({]/).pop().trim().split(/\s+/)[0]?.toLowerCase(), d = CMDS.get(c) ?? CMDS.get(ALIAS.get(c)?.toLowerCase()); if (d) return { pre, list: d.own.map(p => '-' + p.name).filter(x => x.toLowerCase().startsWith(w.toLowerCase())), quote: false }; return { pre, list: [] }; }
    const cut = Math.max(w.lastIndexOf('\\'), w.lastIndexOf('/')) + 1, dir = w.slice(0, cut), bit = w.slice(cut); const l = locate(s, dir || '.'); if (l.node?.t !== 'd') return { pre, list: [] }; const names = Object.keys(l.node.c).filter(k => k.toLowerCase().startsWith(bit.toLowerCase()) && !l.node.c[k].hidden).sort((a, b) => a.localeCompare(b)).map(k => (dir || (s.kind === 'ps' && first ? '.\\' : '')) + k); return { pre, list: names, quote: true };
  }
  reset(); return sh;
}
export { CMDS, EXES, ALIAS };
