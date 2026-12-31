/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Turns a line (or a whole script) of PowerShell into a tree that eval.js can walk.
// PowerShell reads text in two moods: "command mode", where words are arguments, and "expression mode", where words are
// operators and numbers. Most of the surprises of the language come from that split, so it is kept here on purpose.
export class PSParseError extends Error { constructor(m, more = false) { super(m); this.more = more; } }

const OPS = {
  or: ['-or', '-xor', '-and'],
  cmp: ['-eq', '-ne', '-gt', '-ge', '-lt', '-le', '-like', '-notlike', '-match', '-notmatch', '-contains', '-notcontains', '-in', '-notin', '-is', '-isnot', '-replace', '-split', '-join', '-as',
    '-ceq', '-cne', '-clike', '-cmatch', '-creplace', '-ieq', '-ilike', '-imatch', '-ireplace', '-cnotmatch', '-band', '-bor'],
};
const KEYWORDS = new Set(['if', 'foreach', 'for', 'while', 'do', 'function', 'try', 'return', 'throw', 'break', 'continue', 'param', 'switch', 'filter']);
const UNIT = { kb: 1024, mb: 1024 ** 2, gb: 1024 ** 3, tb: 1024 ** 4 };

export function parse(src) {
  let i = 0; const n = src.length;
  const more = m => { throw new PSParseError(m, true); }, bad = m => { throw new PSParseError(m); };
  const at = s => src.startsWith(s, i);
  const ci = s => src.slice(i, i + s.length).toLowerCase() === s;
  // blanks; `nl` also skips line ends and semicolons
  function ws(nl = false) {
    for (;;) {
      const c = src[i];
      if (c === ' ' || c === '\t' || c === '\r') i++;
      else if (c === '`' && (src[i + 1] === '\n' || (src[i + 1] === '\r' && src[i + 2] === '\n'))) i += src[i + 1] === '\n' ? 2 : 3;
      else if (c === '#') { while (i < n && src[i] !== '\n') i++; }
      else if (at('<#')) { const e = src.indexOf('#>', i); if (e < 0) more('The comment is not closed.'); i = e + 2; }
      else if (nl && (c === '\n' || c === ';')) i++;
      else return;
    }
  }
  const nlws = () => { for (;;) { ws(); if (src[i] === '\n') i++; else return; } };

  function block(end) { // statements up to `end` ('}' or ')') or the end of the text
    const out = []; ws(true);
    while (i < n && src[i] !== end) { if (src[i] === '}' || src[i] === ')') bad(`Unexpected token '${src[i]}' in expression or statement.`); out.push(statement()); const b = i; ws(true); if (i < n && src[i] !== end && b === i && !/[\n;]/.test(src[i - 1]) && out.at(-1).t !== 'param') { bad(`Unexpected token '${word()}' in expression or statement.`); } }
    if (end) { if (i >= n) more(end === '}' ? "Missing closing '}' in statement block or type definition." : "Missing closing ')' in expression."); i++; }
    return out;
  }
  const word = () => (src.slice(i).match(/^\S+/) ?? [''])[0];
  function braces() { nlws(); if (i >= n) more("Missing statement block."); if (src[i] !== '{') bad("Missing statement block after the condition."); i++; return block('}'); }
  function parens() { nlws(); if (i >= n) more("Missing '('."); if (src[i] !== '(') bad("Missing '(' after the keyword."); i++; nlws(); const e = pipelineStmt(); nlws(); if (i >= n) more("Missing closing ')'."); if (src[i] !== ')') bad("Missing closing ')' after expression."); i++; return e; }

  function statement() {
    ws(); const at0 = src.slice(i).match(/^\[\s*(cmdletbinding|outputtype|diagnostics\.codeanalysis\.suppressmessage(attribute)?)\s*\(/i);
    if (at0) { let d = 0, a = i; do { if ('[('.includes(src[i])) d++; if ('])'.includes(src[i])) d--; i++; } while (i < n && d); if (d) more("Missing ']' at end of attribute."); const text = src.slice(a, i); nlws(); if (!/^(\[|param\b)/i.test(src.slice(i))) { if (i >= n) more('Missing param block.'); bad(`Unexpected attribute '${at0[1]}'.`); } const p = statement(); if (p.t === 'param' && /^cmdletbinding/i.test(at0[1])) { p.adv = true; p.should = /supportsshouldprocess/i.test(text); } return p; }
    const k = (src.slice(i).match(/^[a-zA-Z]+(?![\w-])/) ?? [''])[0].toLowerCase();
    if (KEYWORDS.has(k)) {
      const s = i; i += k.length;
      switch (k) {
        case 'if': { const arms = [[parens(), braces()]]; let other = null; for (;;) { const b = i; nlws(); if (ci('elseif')) { i += 6; arms.push([parens(), braces()]); } else if (ci('else')) { i += 4; other = braces(); break; } else { i = b; break; } } return { t: 'if', arms, other }; }
        case 'foreach': { ws(); if (src[i] !== '(') { i = s; break; } i++; ws(); const v = src.slice(i).match(/^\$(\w+)/); if (!v) bad("Missing variable name after foreach."); i += v[0].length; ws(); if (!ci('in')) bad("Missing 'in' after variable in foreach loop."); i += 2; nlws(); const e = pipelineStmt(); ws(); if (i >= n) more("Missing closing ')'."); if (src[i] !== ')') bad("Missing closing ')' after expression in 'foreach' statement."); i++; return { t: 'foreach', v: v[1], e, body: braces() }; }
        case 'while': return { t: 'while', c: parens(), body: braces() };
        case 'do': { const body = braces(); nlws(); const u = ci('until'); if (!u && !ci('while')) more("Missing 'while' or 'until' keyword in do loop."); i += 5; return { t: 'do', body, u, c: parens() }; }
        case 'for': { nlws(); if (src[i] !== '(') bad("Missing opening '(' after keyword 'for'."); i++; const part = e => { ws(); const x = src[i] === e ? null : statement(); ws(); if (i >= n) more("Missing ')'."); if (src[i] !== e) bad(`Missing '${e}' in for loop.`); i++; return x; }; const a = part(';'), c = part(';'), b = part(')'); return { t: 'for', a, c, b, body: braces() }; }
        case 'filter': case 'function': { ws(); const m = src.slice(i).match(/^[\w-]+/); if (!m) bad('Missing name after function keyword.'); i += m[0].length; ws(); if (src[i] === '(') { i++; const p = params(')'); const b = braces(); return { t: 'function', name: m[0], params: p, body: b }; } const a = i; const body = braces(); return { t: 'function', name: m[0], params: null, body, text: src.slice(a, i) }; }
        case 'param': { nlws(); if (src[i] !== '(') bad("Missing '(' after param."); i++; return { t: 'param', params: params(')') }; }
        case 'try': { const body = braces(); const b0 = i; let c = null, f = null; nlws(); if (ci('catch')) { i += 5; nlws(); while (src[i] === '[') { while (i < n && src[i] !== ']') i++; i++; nlws(); } c = braces(); const b = i; nlws(); if (ci('finally')) { i += 7; f = braces(); } else i = b; } else if (ci('finally')) { i += 7; f = braces(); } else { if (i >= n) more('The Try statement is missing its Catch or Finally block.'); i = b0; bad('The Try statement is missing its Catch or Finally block.'); } return { t: 'try', body, c, f }; }
        case 'switch': { let mode = ''; for (;;) { nlws(); const f = src.slice(i).match(/^-(wildcard|regex|exact|casesensitive)\b/i); if (!f) break; mode += ' ' + f[1].toLowerCase(); i += f[0].length; } const e = parens(); nlws(); if (src[i] !== '{') more("Missing '{' in switch."); i++; const arms = []; ws(true); while (i < n && src[i] !== '}') { const d = src.slice(i).match(/^default\b/i); let m = null; if (d) i += 7; else if (src[i] === '{') m = primary(); else if (/['"$\d(-]/.test(src[i])) m = unary(); else { const w = src.slice(i).match(/^[^\s{]+/); i += w[0].length; m = { t: 'str', v: w[0] }; } arms.push([m, braces()]); ws(true); } if (i >= n) more("Missing closing '}' in switch."); i++; return { t: 'switch', e, arms, mode }; }
        case 'return': case 'throw': { ws(); const e = i >= n || /[\n;})]/.test(src[i]) ? null : pipelineStmt(); return { t: k, e }; }
        default: return { t: k };
      }
    }
    return pipelineStmt();
  }

  function params(end) {
    const out = []; nlws();
    while (i < n && src[i] !== end) {
      let type = null, mandatory = false, set = null;
      while (src[i] === '[') { const s = i; let d = 0; do { if (src[i] === '[' || src[i] === '(') d++; if (src[i] === ']' || src[i] === ')') d--; i++; } while (i < n && d); const a = src.slice(s + 1, i - 1); if (/^parameter/i.test(a)) mandatory ||= /mandatory(?!\s*=\s*\$false)/i.test(a); else if (/^validateset/i.test(a)) set = [...a.matchAll(/['"]([^'"]+)['"]/g)].map(m => m[1]); else if (!/^(cmdletbinding|validate|alias)/i.test(a)) type = a.toLowerCase(); nlws(); }
      const m = src.slice(i).match(/^\$(\w+)/); if (!m) { if (i >= n) more("Missing ')' in function parameter list."); bad("Missing variable in the parameter list."); } i += m[0].length; nlws();
      let d = null; if (src[i] === '=') { i++; nlws(); d = expr(1); nlws(); }
      out.push({ name: m[1], type, d, mandatory, set }); if (src[i] === ',') { i++; nlws(); } else if (src[i] !== end) { if (i >= n) more("Missing ')' in function parameter list."); bad(`Missing ')' in function parameter list.`); }
    }
    if (i >= n) more("Missing ')' in function parameter list."); i++; return out;
  }

  function pipelineStmt() {
    let l = pipeline();
    for (;;) { ws(); if (at('&&') || at('||')) { const op = src.substr(i, 2); i += 2; nlws(); if (i >= n) more('Missing statement.'); l = { t: 'chain', op, l, r: pipeline() }; } else return l; }
  }

  function pipeline() {
    ws(); const start = i;
    // an assignment?
    const many = src.slice(i).match(/^\$[\w:]+(?:\s*,\s*\$[\w:]+)+\s*=(?!=)/); // $a, $b = 1, 2
    if (many) { const items = many[0].match(/\$[\w:]+/g).map(x => ({ t: 'var', v: x.slice(1) })); i += many[0].length; nlws(); if (i >= n) more('Missing expression after assignment.'); return { t: 'assign', target: { t: 'array', items }, op: '=', e: statement() }; }
    const closed = () => { let d = 0, k = i; for (; k < n; k++) { if (src[k] === '(') d++; else if (src[k] === ')' && !--d) break; } return /^\.\w[\w.]*\s*[-+*/]?=(?!=)/.test(src.slice(k + 1, k + 200)); }; // (Get-Item x).IsReadOnly = $true
    if (src[i] === '$' || src[i] === '[' || (src[i] === '(' && closed())) {
      const save = i; try { const target = unary(); ws(); const m = src.slice(i).match(/^(\+=|-=|\*=|\/=|=(?!=))/); if (m && ['var', 'member', 'index', 'cast'].includes(target.t) && !(src[save] === '(' && target.t !== 'member')) { i += m[0].length; nlws(); if (i >= n) more('Missing expression after assignment.'); return { t: 'assign', target, op: m[0], e: statement() }; } } catch (e) { if (e.more) { /* read it again as an expression */ } }
      i = save;
    }
    const parts = [element()];
    for (;;) { ws(); if (src[i] === '|' && src[i + 1] !== '|') { i++; nlws(); if (i >= n) more('An empty pipe element is not allowed.'); parts.push(element()); } else { const b = i; nlws(); if (src[i] === '|' && src[i + 1] !== '|') { continue; } i = b; break; } }
    const redir = []; for (;;) { const r = redirect(); if (!r) break; redir.push(r); }
    if (parts.length === 1 && !redir.length && parts[0].t !== 'command') return { ...parts[0], text: src.slice(start, i).trim(), stmt: true };
    return { t: 'pipeline', parts, redir, text: src.slice(start, i).trim() };
  }

  function redirect() {
    ws(); const m = src.slice(i).match(/^([1-6*]?)>(>|&1)?/); if (!m) return null;
    i += m[0].length; if (m[2] === '&1') return { from: m[1] || '1', merge: true }; ws(); if (i >= n) bad('Missing file specification after redirection operator.');
    const to = argument(); return { from: m[1] || '1', append: m[2] === '>', to: to.t === 'num' ? { t: 'str', v: to.raw } : to };
  }

  const exprStart = () => { const c = src[i]; return c === '$' || c === '(' || c === '{' && true || c === '[' || c === '"' || c === "'" || c === '!' || at('@(') || at('@{') || at("@'") || at('@"') || /^-?(\d|\.\d)/.test(src.slice(i, i + 3)) && /^-?(0x[\da-f]+|[\d.]+(e[+-]?\d+)?)([kmgt]b)?(?=$|[\s;|)},.*\/+%-])/i.test(src.slice(i)) || /^-(not|join|split)\b/i.test(src.slice(i)) || at('++') || at('--'); };

  function element() {
    ws(); if (i >= n) more('An empty pipe element is not allowed.');
    if (src[i] === '&' && src[i + 1] !== '&') { i++; ws(); return command(true); }
    if (src[i] === '.' && /\s/.test(src[i + 1] ?? '')) { i++; ws(); return { ...command(true), dot: true }; }
    if (src[i] === '|') bad('An empty pipe element is not allowed.');
    if (exprStart() || (src[i] === ',' && /[\w$@('"[]/.test(src[i + 1] ?? ''))) return expr(0);
    if (/[)}\]=,]/.test(src[i])) bad(`Unexpected token '${src[i]}' in expression or statement.`);
    return command(false);
  }

  // ---- command mode
  function command(called) {
    const start = i; const name = called ? (src[i] === '{' ? primary() : argument(true)) : bare(); const args = [], redir = [];
    for (;;) {
      ws(); if (i >= n) break; const c = src[i];
      if (/[\n;|)}]/.test(c) || at('&&')) break; if (c === '&') bad('The ampersand (&) character is not allowed. Wrap an ampersand in double quotation marks ("&") to pass it as part of a string.');
      if (/^([1-6*]?)>/.test(src.slice(i, i + 2))) { redir.push(redirect()); continue; }
      const p = src.slice(i).match(/^-([a-zA-Z_?][\w-]*)(:)?/);
      if (p && (p[2] || /^$|[\s;|(){},]/.test(src[i + p[0].length] ?? ''))) {
        const s = i; i += p[0].length; const a = { k: 'param', name: p[1] }; if (p[2] && !/\s/.test(src[i] ?? ' ')) a.v = argument(); a.raw = src.slice(s, i); a.end = i; args.push(a); continue;
      }
      const s = i, e = argument(); args.push({ k: 'arg', e, raw: src.slice(s, i) });
    }
    return { t: 'command', name, args, redir, text: src.slice(start, i).trim() };
  }

  // one argument, or several with commas between them
  function argument(single = false) {
    const one = () => {
      const c = src[i];
      if (c === '(' || c === '{' || at('@(') || at('@{') || at("@'") || at('@"')) return postfix(primary());
      if (c === '@' && /^@\w/.test(src.slice(i))) { const m = src.slice(i).match(/^@(\w+)/); i += m[0].length; return { t: 'splat', v: m[1] }; }
      if (c === '$') { const m = src.slice(i).match(/^(\$\{[^}]+\}|\$[\w?]+(:\w+)?|\$\()/); if (m && m[0] === '$(') { const s = i, e = primary(); if (i < n && !/[\s;|)},]/.test(src[i])) { i = s; return bare(); } return e; } if (m) { const nx = src[i + m[0].length]; if (nx === undefined || /[\s;|)},.[]/.test(nx)) { const s = i, e = postfix(primary()); if (i < n && !/[\s;|)},>]/.test(src[i])) { i = s; return bare(); } return e; } } return bare(); }
      if (c === '"' || c === "'") { const s = i, e = primary(); if (i < n && !/[\s;|)},.[]/.test(src[i])) { i = s; return bare(); } return src[i] === '.' || src[i] === '[' ? postfix(e) : e; }
      return bare(true);
    };
    const first = one(); if (single) return first; const list = [first];
    for (;;) { const b = i; ws(); if (src[i] === ',') { i++; nlws(); if (i >= n) more("Missing argument in parameter list."); list.push(one()); } else { i = b; break; } }
    return list.length === 1 ? first : { t: 'array', items: list };
  }

  // a bare word: C:\Logs\$name.txt
  function bare(num = false) {
    const parts = []; let s = ''; const s0 = i; let quoted = false;
    while (i < n && !/[\s;|(){},]/.test(src[i])) {
      const c = src[i];
      if (c === '&' && src[i + 1] === '&') break;
      if (c === '`' && i + 1 < n) { s += src[i + 1]; i += 2; }
      else if (c === '"' || c === "'") { quoted = true; const e = primary(); if (e.t === 'str') s += e.v; else { if (s) parts.push(s); s = ''; parts.push(...e.parts); } }
      else if (c === '$' && /[\w{(?]/.test(src[i + 1] ?? '')) { if (s) parts.push(s); s = ''; parts.push(simpleVar()); }
      else if (c === '>' ) break;
      else { s += c; i++; }
    }
    if (i === s0) bad(`Unexpected token '${src[i] ?? ''}' in expression or statement.`);
    if (s || !parts.length) parts.push(s);
    if (parts.every(p => typeof p === 'string')) { const v = parts.join(''), m = num && !quoted && v.match(/^(-?\d+(?:\.\d+)?)([kmgt]b)?$/i); return m ? { t: 'num', v: +m[1] * (UNIT[m[2]?.toLowerCase()] ?? 1), raw: v } : { t: 'str', v, bare: true }; }
    return { t: 'exp', parts };
  }

  function simpleVar(inString = false) { // $name, ${name}, $env:X, $(...)
    if (at('$(')) { i += 2; return { t: 'sub', body: block(')') }; }
    if (at('${')) { const e = src.indexOf('}', i); if (e < 0) more('Missing }'); const v = src.slice(i + 2, e); i = e + 1; return { t: 'var', v }; }
    const m = src.slice(i).match(inString ? /^\$((?:env|global|script|local|using):\w+|\w+|[?^$])/i : /^\$((?:env|global|script|local|using|function):\w+(?:\(\w+\))?|\w+|[?^$])/i); if (!m) { i++; return '$'; }
    i += m[0].length; return { t: 'var', v: m[1] };
  }

  function dq() { // "..."
    i++; const parts = []; let s = '';
    for (;;) {
      if (i >= n) more('The string is missing the terminator: ".'); const c = src[i];
      if (c === '"') { if (src[i + 1] === '"') { s += '"'; i += 2; continue; } i++; break; }
      if (c === '`') { const e = src[i + 1]; s += { n: '\n', t: '\t', r: '\r', 0: '\0' }[e] ?? e ?? ''; i += 2; continue; }
      if (c === '$') { const w = src.slice(i).match(/^\$\w+:(?=[^\w:]|$)/); if (w && !/^\$_:$/.test(w[0]) ) bad("Variable reference is not valid. ':' was not followed by a valid variable name character. Consider using ${} to delimit the name."); const v = simpleVar(true); if (v === '$') s += '$'; else { if (s) parts.push(s); s = ''; parts.push(v); } continue; }
      s += c; i++;
    }
    if (!parts.length) return { t: 'str', v: s }; if (s) parts.push(s); return { t: 'exp', parts };
  }

  // ---- expression mode, from weakest to strongest
  const op = list => { ws(); if (src[i] !== '-') return null; const m = src.slice(i).match(/^-[a-z]+/i); return m && list.includes(m[0].toLowerCase()) ? m[0].toLowerCase() : null; };
  const LEVELS = [
    () => op(OPS.or), () => op(OPS.cmp),
    () => { ws(); const c = src[i]; return (c === '+' || c === '-') && src[i + 1] !== c && src[i + 1] !== '=' && !/^-[a-z]/i.test(src.slice(i)) ? c : null; },
    () => { ws(); const c = src[i]; return (c === '*' || c === '/' || c === '%') && src[i + 1] !== '=' ? c : null; },
    () => op(['-f']),
    () => { ws(); return at('..') ? '..' : null; },
  ];
  // a ? b : c   and   a ?? b, the two weakest operators (PowerShell 7)
  function expr(level = 0) {
    if (level) return expr1(level); let l = expr1(0);
    for (;;) { ws(); if (at('??') && src[i + 2] !== '=') { i += 2; nlws(); if (i >= n) more('You must provide a value expression following the ?? operator.'); l = { t: 'coal', l, r: expr1(0) }; } else if (src[i] === '?' && /[\s("'$\d]/.test(src[i + 1] ?? ' ')) { i++; nlws(); if (i >= n) more('You must provide a value expression following the ? operator.'); const a = expr(0); nlws(); if (src[i] !== ':') { if (i >= n) more("Missing ':' in the ternary expression."); bad("Missing ':' in the ternary expression."); } i++; nlws(); l = { t: 'tern', c: l, a, b: expr(0) }; } else return l; }
  }
  function expr1(level) {
    if (level === LEVELS.length) return comma();
    let l = expr1(level + 1);
    for (;;) { const o = LEVELS[level](); if (!o) return l; i += o.length; nlws(); if (i >= n) more(`You must provide a value expression following the '${o}' operator.`); l = { t: 'bin', op: o, l, r: expr1(level + 1) }; }
  }
  function comma() {
    ws(); if (src[i] === ',') { i++; return { t: 'array', items: [unary()] }; }
    const a = unary(), items = [a]; for (;;) { const b = i; ws(); if (src[i] === ',') { i++; nlws(); if (i >= n) more("Missing expression after ','."); items.push(unary()); } else { i = b; break; } } return items.length === 1 ? a : { t: 'array', items };
  }
  function unary() {
    ws(); if (src[i] === '!') { i++; return { t: 'not', e: unary() }; } if (/^-not\b/i.test(src.slice(i))) { i += 4; return { t: 'not', e: unary() }; }
    if (/^-join\b/i.test(src.slice(i))) { i += 5; return { t: 'ujoin', e: unary() }; } if (/^-split\b/i.test(src.slice(i))) { i += 6; return { t: 'usplit', e: unary() }; }
    if (at('++') || at('--')) { const o = src.substr(i, 2); i += 2; return { t: 'inc', op: o, e: unary(), pre: true }; }
    if (src[i] === '-' && !/\d/.test(src[i + 1] ?? '')) { i++; return { t: 'neg', e: unary() }; }
    if (src[i] === '[') { const s = i, t = typeName(); if (at('::')) { i = s; return postfix(primary()); } ws(); if (i < n && !/[\n;|)},]/.test(src[i]) && !/^-[a-z]/i.test(src.slice(i))) return { t: 'cast', type: t, e: unary() }; i = s; return postfix(primary()); }
    return postfix(primary());
  }
  function typeName() { const m = src.slice(i).match(/^\[\s*([\w.]+(?:\[\])?)\s*\]/); if (!m) bad(`Unable to find type.`); i += m[0].length; return m[1].toLowerCase(); }
  function postfix(e) {
    for (;;) {
      if (src[i] === '.' && /[\w'"$]/.test(src[i + 1] ?? '') && src[i + 1] !== '.') { i++; let name; if (src[i] === '$') name = simpleVar(); else if (src[i] === '"' || src[i] === "'") name = primary(); else { const m = src.slice(i).match(/^\w+/); i += m[0].length; name = { t: 'str', v: m[0] }; } if (src[i] === '(') { i++; e = { t: 'call', e, name, args: callArgs() }; } else e = { t: 'member', e, name }; }
      else if (at('::')) { i += 2; const m = src.slice(i).match(/^\w+/); if (!m) bad("Missing property name after reference operator."); i += m[0].length; if (src[i] === '(') { i++; e = { t: 'static', type: e.v, name: m[0], args: callArgs() }; } else e = { t: 'static', type: e.v, name: m[0] }; }
      else if (src[i] === '[') { i++; ws(); const x = expr(0); ws(); if (i >= n) more("Missing ']' after array index expression."); if (src[i] !== ']') bad("Missing ']' after array index expression."); i++; e = { t: 'index', e, x }; }
      else if (at('++') || (at('--') )) { const o = src.substr(i, 2); i += 2; e = { t: 'inc', op: o, e }; }
      else return e;
    }
  }
  function callArgs() { const a = []; nlws(); while (i < n && src[i] !== ')') { a.push(argExpr()); nlws(); if (src[i] === ',') { i++; nlws(); } else if (src[i] !== ')') { if (i >= n) more("Missing ')' in method call."); bad("Missing ')' in method call."); } } if (i >= n) more("Missing ')' in method call."); i++; return a; }
  function argExpr() { // like expr(), but a comma ends it
    const keep = comma; let l; l = lvl(0); return l;
    function lvl(k) { if (k === LEVELS.length) return unary(); let a = lvl(k + 1); for (;;) { const o = LEVELS[k](); if (!o) return a; i += o.length; nlws(); a = { t: 'bin', op: o, l: a, r: lvl(k + 1) }; } }
  }

  function primary() {
    ws(); if (i >= n) more('An expression was expected.'); const c = src[i];
    if (c === "'") { let s = ''; i++; for (;;) { if (i >= n) more("The string is missing the terminator: '."); if (src[i] === "'") { if (src[i + 1] === "'") { s += "'"; i += 2; continue; } i++; break; } s += src[i++]; } return { t: 'str', v: s }; }
    if (c === '"') return dq();
    if (at("@'") || at('@"')) { const q = src[i + 1], e = src.indexOf('\n' + q + '@', i); if (e < 0) more(`The string is missing the terminator: ${q}@.`); const body = src.slice(src.indexOf('\n', i) + 1, Math.max(e, src.indexOf('\n', i) + 1)); i = e + 3; return q === "'" ? { t: 'str', v: body } : parseExpandable(body); }
    if (at('$(')) return simpleVar();
    if (at('@(')) { i += 2; return { t: 'arr', body: block(')') }; }
    if (at('@{')) { i += 2; const items = []; ws(true); while (i < n && src[i] !== '}') { let k; if (/["'$(]/.test(src[i])) k = postfix(primary()); else { const m = src.slice(i).match(/^[\w.-]+/); if (!m) bad("Missing '=' operator after key in hash literal."); i += m[0].length; k = { t: 'str', v: m[0] }; } nlws(); if (i >= n) more("Missing '=' operator after key in hash literal."); if (src[i] !== '=') bad("Missing '=' operator after key in hash literal."); i++; nlws(); items.push([k, statement()]); ws(true); } if (i >= n) more("The hash literal was incomplete."); i++; return { t: 'hash', items }; }
    if (c === '$') { const v = simpleVar(); if (v === '$') bad("Unexpected token '$' in expression or statement."); return v; }
    if (c === '(') { i++; const s = block(')'); if (!s.length) bad("An expression was expected after '('."); return { t: 'paren', body: s }; }
    if (c === '{') { const s = i; i++; const body = block('}'); return { t: 'sb', body, text: src.slice(s + 1, i - 1) }; }
    if (c === '[') { const t = typeName(); return { t: 'type', v: t }; }
    const m = src.slice(i).match(/^(-?(?:0x[\da-f]+|\d+(?:\.\d+(?!\.\d))?(?:e[+-]?\d+(?!\w))?|\.\d+))([kmgt]b)?/i); if (m) { i += m[0].length; return { t: 'num', v: Number(m[1]) * (UNIT[m[2]?.toLowerCase()] ?? 1), raw: m[0] }; }
    bad(`Unexpected token '${word()}' in expression or statement.`);
  }
  function parseExpandable(text) { return parse('"' + text.replace(/`/g, '``').replace(/"/g, '""').replace(/``\$/g, '`$') + '"')[0]; }

  const r = block(null); return r;
}
