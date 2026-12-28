// १. CSS
var css = document.createElement("style"); // नयाँ style बनायो
css.textContent = // style भित्रका नियम
  "html{background:#050505}" + // पछाडि कालो रङ
  "body{background:transparent!important}" + // body पारदर्शी
  "#bg3d{position:fixed;top:0;left:0;width:100%;height:100%;z-index:-1}" + // सहर सबभन्दा पछाडि
  ".hero .sky{display:none}" + // पुरानो चेप्टो सहर लुकायो
  "h1{text-shadow:0 2px #b58a22,0 4px #6b5212,0 10px 18px #000}" + // नाम 3D
  ".card{transition:transform .5s,opacity .5s}"; // कार्ड बिस्तारै सर्ने
document.head.appendChild(css); // page मा जोड्यो

// २. 3D सहर
var c = document.createElement("canvas"); // चित्र कोर्ने पाटी
c.id = "bg3d"; // पाटीको नाम
document.body.appendChild(c); // page मा राख्यो
var x = c.getContext("2d"); // कोर्ने कलम
var W, H; // चौडाइ र उचाइ

function size() { // पाटीको size मिलाउने
  W = c.width = innerWidth; // screen जति चौडा
  H = c.height = innerHeight; // screen जति अग्लो
}
size(); // पहिलो पटक चलायो
addEventListener("resize", size); // screen घुमाउँदा फेरि मिलाउने

var city = []; // घरहरूको सूची
for (var i = 0; i < 40; i++) { // ४० पटक दोहोर्‍याउने
  city.push({ // एउटा घर थप्ने
    side: i % 2 ? 1 : -1, // दायाँ कि बायाँ
    z: 1 + i * 0.5, // कति टाढा
    h: 0.6 + Math.random() * 1.8, // कति अग्लो
    far: 0.8 + Math.random() // बीचबाट कति पर
  });
}

function p(X, Y, z) { // 3D बिन्दुलाई screen मा ल्याउने
  return [W / 2 + X * W / 2 / z, // बायाँ-दायाँ
          H / 2 + Y * W / 2 / z]; // माथि-तल
}

function wall(a, b, d, e) { // ४ कुनाको भित्ता
  x.beginPath(); // नयाँ आकार सुरु
  x.moveTo(a[0], a[1]); // पहिलो कुना
  x.lineTo(b[0], b[1]); // दोस्रो कुना
  x.lineTo(d[0], d[1]); // तेस्रो कुना
  x.lineTo(e[0], e[1]); // चौथो कुना
  x.closePath(); // आकार बन्द
  x.fill(); // भित्र रङ भर्ने
  x.stroke(); // किनारा कोर्ने
}

function draw() { // बारम्बार कोर्ने
  x.clearRect(0, 0, W, H); // पुरानो चित्र मेट्ने
  city.sort(function (a, b) { return b.z - a.z; }); // टाढाको घर पहिले
  city.forEach(function (g) { // हरेक घरको लागि
    g.z -= 0.015; // घर नजिक आउने
    if (g.z < 0.5) g.z += 20; // पार भएपछि फेरि टाढा
    var L = g.side * g.far; // भित्री किनारा
    var R = g.side * (g.far + 0.6); // बाहिरी किनारा
    var top = 1 - g.h; // छत
    var back = g.z + 0.5; // घरको पछाडि भाग
    x.globalAlpha = Math.min(0.6, 2 / g.z); // टाढाको घर धमिलो
    x.fillStyle = "#0c0c0e"; // भित्ताको रङ
    x.strokeStyle = "#d4af37"; // सुनौलो किनारा
    wall(p(L, 1, g.z), p(L, top, g.z), p(L, top, back), p(L, 1, back)); // छेउको भित्ता
    wall(p(L, 1, g.z), p(L, top, g.z), p(R, top, g.z), p(R, 1, g.z)); // अगाडिको भित्ता
  });
  requestAnimationFrame(draw); // फेरि कोर्ने, त्यसैले चल्छ
}
draw(); // सुरु

// ३. 3D कार्ड
var watch = new IntersectionObserver(function (list) { // कार्ड देखियो कि हेर्ने
  list.forEach(function (e) { // हरेक कार्ड
    if (e.isIntersecting) { // screen मा आयो भने
      e.target.style.opacity = 1; // देखाउने
      e.target.style.transform = "none"; // सीधा पार्ने
      watch.unobserve(e.target); // एक पटक मात्र
    }
  });
});

document.querySelectorAll(".card").forEach(function (k) { // सबै कार्ड
  k.style.opacity = 0; // पहिले लुकाउने
  k.style.transform = "perspective(600px) rotateX(60deg)"; // ढल्केको
  watch.observe(k); // नजर राख्ने
  k.addEventListener("touchstart", function () { // औँलाले छुँदा
    k.style.transform = "perspective(600px) rotateX(10deg) rotateY(-14deg) scale(1.03)"; // 3D ढल्किने
  }, { passive: true }); // scroll नरोक्ने
  function flat() { k.style.transform = "none"; } // फेरि सीधा पार्ने
  k.addEventListener("touchend", flat); // औँला उठाउँदा
  k.addEventListener("touchcancel", flat); // scroll गर्दा
});