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