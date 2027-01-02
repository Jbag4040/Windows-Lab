/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// The account inside of the progress window: signing in, a new account, the six words, signing out. The password is turned
// into a key by the module of Linux Lab, in this browser, and never leaves it.
import { errorText } from './account.js?v=20270102020527';
import { esc } from './text.js?v=20270102020527';
const STATE = { on: 'Your progress is saved in your account.', saving: 'Saving …', offline: 'The account server cannot be reached right now. Your progress is safe in this browser and will be sent later.', expired: 'Your session has ended. Please sign in again.' };
export function accountBox(box, account) {
  let mode = null, words = null;
  const draw = (focus) => {
    const user = account.user, st = STATE[account.state];
    if (words) { box.innerHTML = `<h3>Write these six words down</h3><p>They are the only way back into the account if you forget the password. They are shown once.</p><p class="sixwords">${esc(words)}</p><div class="dlgrow"><button type="button" class="primary" data-a="written">I have written them down</button></div>`; }
    else if (user) box.innerHTML = `<h3>Signed in as ${esc(user)}</h3><p role="status">${st ?? ''}</p><p>The same account works in all labs of jmayo-dev.com. The commands that you type stay in this browser.</p><div class="dlgrow"><button type="button" data-a="sync">Save now</button><button type="button" data-a="out">Sign out</button></div>`;
    else if (!mode) box.innerHTML = `<h3>Without an account, it stays here</h3><p>${account.state === 'expired' ? STATE.expired : 'Your progress is kept in this browser, on this device. With a free account it follows you to your phone and to another computer. It is the same account as in Linux Lab, and it needs no email address.'}</p><div class="dlgrow"><button type="button" class="primary" data-a="signin">Sign in</button><button type="button" data-a="signup">Create an account</button></div>`;
    else box.innerHTML = `<h3>${{ signin: 'Sign in', signup: 'Create an account', recover: 'Forgot your password' }[mode]}</h3><form id="acform"><label for="acu">User name</label><input id="acu" name="username" maxlength="20" autocomplete="username" autocapitalize="off" spellcheck="false" required>${mode === 'recover' ? '<label for="acw">Your six words</label><input id="acw" autocomplete="off" autocapitalize="off" spellcheck="false" required>' : ''}<label for="acp">${mode === 'signin' ? 'Password' : 'New password, at least 8 characters'}</label><input id="acp" name="password" type="password" maxlength="200" autocomplete="${mode === 'signin' ? 'current-password' : 'new-password'}" required><p id="acm" role="alert"></p><div class="dlgrow"><button type="submit" class="primary">${{ signin: 'Sign in', signup: 'Create the account', recover: 'Set the new password' }[mode]}</button><button type="button" data-a="back">Cancel</button>${mode === 'signin' ? '<button type="button" data-a="recover">Forgot the password?</button>' : ''}</div></form>`;
    for (const b of box.querySelectorAll('[data-a]')) b.onclick = () => act(b.dataset.a, b); const f = box.querySelector('form'); if (f) f.onsubmit = send; if (focus) box.querySelector('input,button')?.focus();
  };
  async function act(a, b) {
    if (a === 'written') { words = null; draw(true); } else if (a === 'back') { mode = null; draw(true); } else if (a === 'sync') account.sync(); else if (a === 'out') { b.disabled = true; await account.signOut(); draw(true); } else { mode = a; draw(true); }
  }
  async function send(e) {
    e.preventDefault(); const v = i => box.querySelector(i)?.value ?? '', b = box.querySelector('[type=submit]'), say = t => { box.querySelector('#acm').textContent = t; }, u = v('#acu').trim().toLowerCase(), p = v('#acp'); if (!/^[a-z_][a-z0-9_-]{0,19}$/.test(u)) return say(errorText('userBad')); if (mode !== 'signin' && p.length < 8) return say(errorText('passShort'));
    b.disabled = true; say('One moment …'); try { const out = await (mode === 'signup' ? account.register(u, p) : mode === 'recover' ? account.recover(u, v('#acw'), p) : account.signIn(u, p)); words = mode === 'signup' ? out?.phrase ?? null : null; mode = null; draw(true); } catch (x) { b.disabled = false; say(errorText(x?.code)); }
  }
  draw(); return { draw: () => { if (!mode && !words) draw(); }, reset() { mode = null; if (!words) draw(); }, get busy() { return !!words; } };
}
