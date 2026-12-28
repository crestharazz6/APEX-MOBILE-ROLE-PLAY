// Favicon: the small logo in the browser tab. Added by JavaScript so every page shares it.
var icon = document.createElement('link');
icon.rel = 'icon';
icon.type = 'image/svg+xml';
icon.href = 'logo.svg';
document.head.appendChild(icon);

// Page title: always the short name APEX MOBILE RP.
document.title = 'APEX MOBILE RP';

// Profile card design (the gold Citizen ID card). Added by JavaScript so every page shares it.
var cardStyle = document.createElement('style');
cardStyle.textContent =
  '#pcard{position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.82);display:none;align-items:center;justify-content:center;z-index:9998;padding:16px;perspective:900px}' +
  '#pcard.open{display:flex}' +
  '#pcard .idc{position:relative;overflow:hidden;width:100%;max-width:340px;border-radius:18px;padding:20px;background:linear-gradient(135deg,#1a1405,#0c0c0e 55%,#241b06);border:2px solid #d4af37;box-shadow:0 0 30px rgba(212,175,55,.45);animation:flipIn .7s ease-out}' +
  '@keyframes flipIn{from{transform:rotateY(90deg) scale(.8);opacity:0}to{transform:rotateY(0) scale(1);opacity:1}}' +
  '#pcard .idc::after{content:"";position:absolute;top:0;left:-70%;width:40%;height:100%;background:rgba(255,255,255,.14);transform:skewX(-20deg);animation:idShine 3.2s ease-in-out infinite;pointer-events:none}' +
  '@keyframes idShine{0%{left:-70%}60%,100%{left:140%}}' +
  '#pcard .idh{font-family:Cinzel,serif;color:#f0d36d;font-size:13px;letter-spacing:3px;text-transform:uppercase;text-align:center;margin-bottom:4px}' +
  '#pcard .ids{font-family:"JetBrains Mono",monospace;color:#b58a22;font-size:10px;letter-spacing:2px;text-align:center;margin-bottom:16px}' +
  '#pcard .idr{display:flex;gap:14px;align-items:center;margin-bottom:14px}' +
  '#pcard .ava{flex:0 0 auto;width:64px;height:64px;border-radius:50%;background:#d4af37;color:#050505;font-family:Cinzel,serif;font-size:30px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 0 16px rgba(212,175,55,.6)}' +
  '#pcard .nm{font-family:Cinzel,serif;color:#f0d36d;font-size:20px;word-break:break-word}' +
  '#pcard .rw{display:flex;justify-content:space-between;gap:10px;border-top:1px solid #2a2412;padding:9px 0;font-size:13px;color:#cfccbf}' +
  '#pcard .rw b{font-family:"JetBrains Mono",monospace;color:#f0d36d;font-weight:500;font-size:12px}' +
  '#pcard .btn{display:block;width:100%;margin-top:10px;text-align:center}' +
  '#pcard input{display:none;width:100%;box-sizing:border-box;margin-top:10px;padding:11px;background:#050505;border:1px solid #b58a22;border-radius:10px;color:#f0d36d;font-size:14px}' +
  '#pcard input:focus{outline:none;border-color:#f0d36d;box-shadow:0 0 12px rgba(212,175,55,.5)}' +
  '#pcard .pcm{font-size:12px;color:#f0d36d;text-align:center;margin-top:8px;min-height:14px}';
document.head.appendChild(cardStyle);

// Sign In button and popup design (gold glow, shine, pop-in).
var signStyle = document.createElement('style');
signStyle.textContent =
  '#signBtn{position:relative;overflow:hidden;border:1px solid #f0d36d!important;background:linear-gradient(135deg,#f0d36d,#d4af37 55%,#b58a22)!important;color:#050505!important;font-weight:700;letter-spacing:1px;border-radius:999px!important;animation:signPulse 2.4s ease-out infinite;transition:transform .12s}' +
  '#signBtn:active{transform:scale(.92)}' +
  '#signBtn::after{content:"";position:absolute;top:0;left:-80%;width:45%;height:100%;background:rgba(255,255,255,.55);transform:skewX(-20deg);animation:signShine 3s ease-in-out infinite}' +
  '@keyframes signPulse{0%{box-shadow:0 0 0 0 rgba(212,175,55,.55)}70%,100%{box-shadow:0 0 0 14px rgba(212,175,55,0)}}' +
  '@keyframes signShine{0%{left:-80%}55%,100%{left:140%}}' +
  '#modal .box{border:2px solid #d4af37!important;border-radius:18px!important;box-shadow:0 0 30px rgba(212,175,55,.4);animation:signPop .45s cubic-bezier(.2,1.4,.4,1)}' +
  '@keyframes signPop{from{transform:scale(.7) translateY(30px);opacity:0}to{transform:scale(1) translateY(0);opacity:1}}' +
  '#modal input:focus{outline:none;border-color:#f0d36d!important;box-shadow:0 0 12px rgba(212,175,55,.5)}' +
  '#modal .tabs button{transition:all .2s}' +
  '#modal .tabs button.on{box-shadow:0 0 12px rgba(212,175,55,.5)}' +
  '#modal .btn.gold:active{transform:scale(.96)}';
document.head.appendChild(signStyle);

// Background picture for every page (bg.svg stays fixed behind everything).
var bgStyle = document.createElement('style');
bgStyle.textContent =
  'html{background:#050505!important}' +
  'body{background:transparent!important}' +
  '#bgPic{position:fixed;top:0;left:0;right:0;bottom:0;z-index:-1;pointer-events:none;background:linear-gradient(rgba(5,5,5,.35),rgba(5,5,5,.35)),url(bg.svg) center/cover no-repeat}';
document.head.appendChild(bgStyle);
var bgPic = document.createElement('div');
bgPic.id = 'bgPic';
document.body.insertBefore(bgPic, document.body.firstChild);

// Menu: add the extra tabs to every page that does not have them yet.
var nav = document.querySelector('nav');
var extraTabs = [
  { href: 'staff.html', text: 'Staff' },
  { href: 'players.html', text: 'Players' },
  { href: 'report.html', text: 'Report' },
  { href: 'administrator.html', text: 'Administrator' },
  { href: 'leadership.html', text: 'Leadership' },
  { href: 'faq.html', text: 'FAQ' }
];
if (nav) {
  for (var k = 0; k < extraTabs.length; k++) {
    if (!nav.querySelector('a[href="' + extraTabs[k].href + '"]')) {
      var link = document.createElement('a');
      link.href = extraTabs[k].href;
      link.textContent = extraTabs[k].text;
      if (location.pathname.split('/').pop() === extraTabs[k].href) { link.className = 'on'; }
      nav.appendChild(link);
    }
  }
}

// Firebase settings (APEX project). These are public and safe to show.
var firebaseConfig = {
  apiKey: "AIzaSyB3gU66QJpvgagwK_cI6_fMeUHMWEiECRc",
  authDomain: "apex-mobile-rp.firebaseapp.com",
  projectId: "apex-mobile-rp",
  storageBucket: "apex-mobile-rp.firebasestorage.app",
  messagingSenderId: "308073559091",
  appId: "1:308073559091:web:5231aa168fb8f75bdfdf46"
};

var auth = null;
var fb = null;
var db = null;
var fs = null;
var currentUser = null;
var mode = 'login';

// Roles: the main Owner is known by this Gmail. Other roles are saved in Firestore (roles/{uid}).
var OWNER_EMAIL = 'crestharazz6@gmail.com';
var myRole = null;

function isMainOwner(u){
  return !!(u && u.email === OWNER_EMAIL && u.emailVerified);
}

// Admin tab: only Owner and Admin roles see it in the menu.
function showAdminTab(){
  var old = document.getElementById('adminTab');
    var isAdm = currentUser && (myRole === 'Owner' || myRole === 'Admin' || myRole === 'Moderator' || myRole === 'Helper');
  if (isAdm && !old && nav) {
    var a = document.createElement('a');
    a.id = 'adminTab';
    a.href = 'admin.html';
    a.textContent = 'Admin';
    if (location.pathname.split('/').pop() === 'admin.html') { a.className = 'on'; }
    nav.appendChild(a);
  }
  if (!isAdm && old) { old.remove(); }
}

// Find out the role of the logged-in person.
function loadRole(){
  myRole = null;
    if (isMainOwner(currentUser)) { myRole = 'Owner'; showAdminTab(); fs.setDoc(fs.doc(db, 'roles', currentUser.uid), { role: 'Owner', username: (currentUser.displayName || 'Owner').slice(0, 20) }).catch(function(){}); return; }
  if (isMainOwner(currentUser)) { myRole = 'Owner'; showAdminTab(); return; }
  fs.getDoc(fs.doc(db, 'roles', currentUser.uid)).then(function(s){
    if (s.exists()) { myRole = s.data().role || null; }
    showAdminTab();
  }).catch(function(){ showAdminTab(); });
}

// Load Firebase from Google.
var base = 'https://www.gstatic.com/firebasejs/10.12.2/';
Promise.all([
  import(base + 'firebase-app.js'),
  import(base + 'firebase-auth.js'),
  import(base + 'firebase-firestore.js')
]).then(function(m){
  var app = m[0].initializeApp(firebaseConfig);
  fb = m[1];
  fs = m[2];
  auth = fb.getAuth(app);
  db = fs.getFirestore(app);
  fb.onAuthStateChanged(auth, function(u){ currentUser = u; showUser(); loadRole(); });
}).catch(function(){});

// Save the player's username in the public players list (only once per account).
function savePlayer(u, name){
  if (!db || !u) return Promise.resolve();
  var ref = fs.doc(db, 'players', u.uid);
  return fs.getDoc(ref).then(function(s){
    if (!s.exists()) {
      return fs.setDoc(ref, { username: name, createdAt: fs.serverTimestamp() });
    }
  }).catch(function(){});
}

// Change the username in the public players list (used by the Change Username button).
function savePlayerName(u, name){
  var ref = fs.doc(db, 'players', u.uid);
  return fs.getDoc(ref).then(function(s){
    if (s.exists()) {
      return fs.updateDoc(ref, { username: name });
    }
    return fs.setDoc(ref, { username: name, createdAt: fs.serverTimestamp() });
  });
}

// Celebration: a small "ding" sound made by code (no sound file needed).
function playDing(){
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    var ctx = new AC();
    var notes = [659, 784, 988, 1319];
    for (var i = 0; i < notes.length; i++) {
      (function(n){
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        var t = ctx.currentTime + n * 0.12;
        o.type = 'sine';
        o.frequency.value = notes[n];
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(t);
        o.stop(t + 0.45);
      })(i);
    }
  } catch (e) {}
}

// Celebration: emoji fly up the screen and fade away, with the ding sound.
function celebrate(list){
  var emojis = list || ['🎉', '🥳', '🎊'];
  playDing();
  for (var i = 0; i < 28; i++) {
    (function(){
      var el = document.createElement('span');
      var dur = 1.8 + Math.random() * 1.4;
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.cssText = 'position:fixed;bottom:-50px;z-index:99999;pointer-events:none;opacity:1;' +
        'left:' + (Math.random() * 92) + 'vw;' +
        'font-size:' + (24 + Math.random() * 22) + 'px;' +
        'transition:transform ' + dur + 's ease-out,opacity ' + dur + 's ease-in;';
      document.body.appendChild(el);
      setTimeout(function(){
        el.style.transform = 'translateY(-' + (70 + Math.random() * 40) + 'vh) rotate(' + (Math.random() * 360 - 180) + 'deg)';
        el.style.opacity = '0';
      }, 30 + Math.random() * 400);
      setTimeout(function(){ el.remove(); }, 4500);
    })();
  }
}
// Sign In popup. It is created by JavaScript so every page shares it.
var box = document.createElement('div');
box.id = 'modal';
box.innerHTML =
  '<div class="box">' +
  '<div class="tabs"><button id="tabLogin" class="on">Login</button><button id="tabReg">Register</button></div>' +
  '<div id="msg"></div>' +
  '<input id="user" placeholder="Username" autocomplete="off" style="display:none">' +
  '<input id="email" type="email" placeholder="Email" autocomplete="off">' +
  '<input id="pass" type="password" placeholder="Password">' +
  '<a id="forgot" href="#" style="display:block;text-align:right;color:#f0d36d;font-size:13px;margin:0 0 12px">Forgot password?</a>' +
  '<button class="btn gold" id="go">LOGIN</button>' +
  '<button class="btn outline" id="google">CONTINUE WITH GOOGLE</button>' +
  '<button class="btn outline" id="close">CLOSE</button>' +
  '<p class="note">Your password is handled securely by Google Firebase. This site never sees it.</p>' +
  '</div>';
document.body.appendChild(box);

// Profile card popup (Citizen ID). Opens when a logged-in player taps their name.
var pcard = document.createElement('div');
pcard.id = 'pcard';
pcard.innerHTML =
  '<div class="idc">' +
  '<div class="idh">APEX MOBILE RP</div>' +
  '<div class="ids">CITIZEN IDENTITY CARD</div>' +
  '<div class="idr"><div class="ava" id="pcAvatar">A</div><div class="nm" id="pcName"></div></div>' +
  '<div class="rw"><span>ID NUMBER</span><b id="pcId"></b></div>' +
  '<div class="rw"><span>JOINED</span><b id="pcDate"></b></div>' +
  '<div class="rw"><span>ROLE</span><b id="pcRole">CITIZEN</b></div>' +
  '<input id="pcNewName" placeholder="New username (3-20 letters)" autocomplete="off" maxlength="20">' +
  '<div class="pcm" id="pcMsg"></div>' +
  '<button class="btn outline" id="pcChange">CHANGE USERNAME</button>' +
  '<button class="btn gold" id="pcLogout">LOG OUT</button>' +
  '<button class="btn outline" id="pcClose">CLOSE</button>' +
  '</div>';
document.body.appendChild(pcard);

// Put the change-username part back to its normal (closed) state.
function resetNameEdit(){
  document.getElementById('pcNewName').style.display = 'none';
  document.getElementById('pcChange').textContent = 'CHANGE USERNAME';
  document.getElementById('pcMsg').textContent = '';
}

function openProfile(){
  var u = currentUser;
  if (!u) return;
  var name = u.displayName || u.email.split('@')[0];
  var made = u.metadata && u.metadata.creationTime ? new Date(u.metadata.creationTime).toLocaleDateString() : '-';
  resetNameEdit();
  document.getElementById('pcAvatar').textContent = name.charAt(0).toUpperCase();
  document.getElementById('pcName').textContent = name;
  document.getElementById('pcId').textContent = 'APX-' + u.uid.slice(0, 8).toUpperCase();
  document.getElementById('pcDate').textContent = made;
  document.getElementById('pcRole').textContent = (myRole || 'Citizen').toUpperCase();
  pcard.classList.add('open');
}
function closeProfile(){ pcard.classList.remove('open'); resetNameEdit(); }

// Change username: first tap opens the box, second tap saves.
function changeName(){
  var inp = document.getElementById('pcNewName');
  var m = document.getElementById('pcMsg');
  var b = document.getElementById('pcChange');
  if (!currentUser || !db) { m.textContent = 'Please wait a moment and try again.'; return; }
  if (inp.style.display !== 'block') {
    inp.value = currentUser.displayName || currentUser.email.split('@')[0];
    inp.style.display = 'block';
    b.textContent = 'SAVE NAME';
    m.textContent = '';
    inp.focus();
    return;
  }
  var n = inp.value.trim();
  if (n.length < 3) { m.textContent = 'Username must be at least 3 letters.'; return; }
  if (n.length > 20) { m.textContent = 'Username can be at most 20 letters.'; return; }
  m.textContent = 'Please wait...';
  savePlayerName(currentUser, n).then(function(){
    return fb.updateProfile(currentUser, { displayName: n });
  }).then(function(){
    document.getElementById('pcName').textContent = n;
    document.getElementById('pcAvatar').textContent = n.charAt(0).toUpperCase();
    showUser();
    loadRole();
    inp.style.display = 'none';
    b.textContent = 'CHANGE USERNAME';
    m.textContent = 'Username changed!';
  }).catch(function(){
    m.textContent = 'Could not change the name. Please try again.';
  });
}

function showUser(){
  var b = document.getElementById('signBtn');
  if (currentUser) {
    var n = currentUser.displayName || currentUser.email.split('@')[0];
    b.textContent = n + ' ▾';
  } else {
    b.textContent = 'Sign In';
  }
}
function openModal(){
  if (currentUser) {
    openProfile();
    return;
  }
  document.getElementById('msg').textContent = '';
  box.classList.add('open');
}
function closeModal(){ box.classList.remove('open'); }
function setTab(t){
  mode = t;
  document.getElementById('tabLogin').className = t === 'login' ? 'on' : '';
  document.getElementById('tabReg').className = t === 'reg' ? 'on' : '';
  document.getElementById('user').style.display = t === 'reg' ? 'block' : 'none';
  document.getElementById('forgot').style.display = t === 'login' ? 'block' : 'none';
  document.getElementById('go').textContent = t === 'login' ? 'LOGIN' : 'CREATE ACCOUNT';
  document.getElementById('msg').textContent = '';
}
function niceError(code){
  if (code === 'auth/email-already-in-use') return 'This email is already registered. Try Login.';
  if (code === 'auth/invalid-email') return 'This email is not valid.';
  if (code === 'auth/weak-password') return 'Password is too weak. Use at least 6 characters.';
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') return 'Wrong email or password.';
  if (code === 'auth/too-many-requests') return 'Too many tries. Please wait and try again.';
  if (code === 'auth/network-request-failed') return 'No internet. Please check your connection.';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return 'Google sign in was closed. Try again.';
  if (code === 'auth/popup-blocked') return 'Popup was blocked. Allow popups for this site and try again.';
  if (code === 'auth/unauthorized-domain') return 'This website is not allowed in Firebase yet.';
  if (code === 'auth/operation-not-allowed') return 'Google login is not turned on in Firebase.';
  return 'Something went wrong. Please try again.';
}
function forgotPassword(){
  var m = document.getElementById('msg');
  var email = document.getElementById('email').value.trim();
  if (!auth) { m.textContent = 'Please wait a moment and try again.'; return; }
  if (email.indexOf('@') === -1) { m.textContent = 'Type your email above first, then tap Forgot password.'; return; }
  m.textContent = 'Please wait...';
  fb.sendPasswordResetEmail(auth, email).then(function(){
    m.textContent = 'Reset link sent. Check your email (also check Spam).';
  }).catch(function(e){
    m.textContent = niceError(e.code);
  });
}
function submitForm(){
  var m = document.getElementById('msg');
  var name = document.getElementById('user').value.trim();
  var email = document.getElementById('email').value.trim();
  var p = document.getElementById('pass').value;
  if (!auth) { m.textContent = 'Please wait a moment and try again.'; return; }
  if (mode === 'reg' && name.length < 3) { m.textContent = 'Username must be at least 3 letters.'; return; }
  if (mode === 'reg' && name.length > 20) { m.textContent = 'Username can be at most 20 letters.'; return; }
  if (email.indexOf('@') === -1) { m.textContent = 'Please enter a valid email.'; return; }
  if (p.length < 6) { m.textContent = 'Password must be at least 6 characters.'; return; }
  m.textContent = 'Please wait...';
  var job;
  if (mode === 'reg') {
    job = fb.createUserWithEmailAndPassword(auth, email, p).then(function(c){
      return fb.updateProfile(c.user, { displayName: name }).then(function(){
        return savePlayer(c.user, name);
      });
    });
  } else {
    job = fb.signInWithEmailAndPassword(auth, email, p).then(function(c){
      var n = (c.user.displayName || c.user.email.split('@')[0]).slice(0, 20);
      return n.length >= 3 ? savePlayer(c.user, n) : null;
    });
  }
  job.then(function(){
    currentUser = auth.currentUser;
    document.getElementById('pass').value = '';
    closeModal();
    showUser();
    loadRole();
  }).catch(function(e){
    m.textContent = niceError(e.code);
  });
}
function googleLogin(){
  var m = document.getElementById('msg');
  if (!auth) { m.textContent = 'Please wait a moment and try again.'; return; }
  m.textContent = 'Please wait...';
  var provider = new fb.GoogleAuthProvider();
  fb.signInWithPopup(auth, provider).then(function(c){
    var n = (c.user.displayName || c.user.email.split('@')[0]).slice(0, 20);
    return n.length >= 3 ? savePlayer(c.user, n) : null;
  }).then(function(){
    currentUser = auth.currentUser;
    closeModal();
    showUser();
    loadRole();
  }).catch(function(e){
    m.textContent = niceError(e.code);
  });
}
document.getElementById('tabLogin').onclick = function(){ setTab('login'); };
document.getElementById('tabReg').onclick = function(){ setTab('reg'); };
document.getElementById('go').onclick = submitForm;
document.getElementById('google').onclick = googleLogin;
document.getElementById('forgot').onclick = function(e){ e.preventDefault(); forgotPassword(); };
document.getElementById('close').onclick = closeModal;
box.onclick = function(e){ if (e.target === box) closeModal(); };
document.getElementById('pcClose').onclick = closeProfile;
document.getElementById('pcChange').onclick = changeName;
document.getElementById('pcLogout').onclick = function(){ closeProfile(); fb.signOut(auth); };
pcard.onclick = function(e){ if (e.target === pcard) closeProfile(); };
showUser();

// APEX FX: icon ra touch animation
var fxFile = document.createElement('script');
fxFile.src = 'apex-fx.js';
document.body.appendChild(fxFile);