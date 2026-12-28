// SETUP: fill in your own details
const CONFIG={whatsapp:"",email:"",
 supabaseUrl:"",  // https://xxxx.supabase.co
 supabaseKey:""}; // publishable (anon) key only, NEVER the secret key // whatsapp like "97798XXXXXXXX"
const CATS=["Electronics","Fashion","Beauty & Personal Care","Home & Living","Watches & Accessories","Sports & Fitness","Mobile Accessories","Grocery & Daily Essentials"];
// Replace samples with real products; remove sample:true; add img:"images/name.jpg"
const P=[["Wireless earbuds",0,2499],["Cotton kurta",1,1850],["Face moisturiser",2,720],["Ceramic table lamp",3,3200],["Classic wrist watch",4,4500],["Yoga mat",5,1400],["USB-C fast charger",6,950],["Himalayan tea, 250 g",7,480]].map(([name,c,price],i)=>({id:i+1,name,cat:CATS[c],price,stock:10,sample:true}));
const ICONS=['M3 5h18v11H3zM8 20h8M12 16v4', 'M8 3L3 7l3 4 2-1v11h8V10l2 1 3-4-5-4c-1 3-7 3-8 0z', 'M9 10h6v11H9zM10 10V6l4-3v7', 'M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6', 'M12 7a5 5 0 100 10 5 5 0 000-10zM9 8l1-6h4l1 6M9 16l1 6h4l1-6M12 10v2h2', 'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12', 'M7 2h10v20H7zM11 18h2', 'M4 9h16l-2 12H6zM8 9l4-6 4 6'];
const icon=i=>`<span class="box"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[i]}"/></svg></span>`;
const DISTRICTS="Achham,Arghakhanchi,Baglung,Baitadi,Bajhang,Bajura,Banke,Bara,Bardiya,Bhaktapur,Bhojpur,Chitwan,Dadeldhura,Dailekh,Dang,Darchula,Dhading,Dhankuta,Dhanusha,Dolakha,Dolpa,Doti,Eastern Rukum,Gorkha,Gulmi,Humla,Ilam,Jajarkot,Jhapa,Jumla,Kailali,Kalikot,Kanchanpur,Kapilvastu,Kaski,Kathmandu,Kavrepalanchok,Khotang,Lalitpur,Lamjung,Mahottari,Makwanpur,Manang,Morang,Mugu,Mustang,Myagdi,Nawalpur,Nuwakot,Okhaldhunga,Palpa,Panchthar,Parasi,Parbat,Parsa,Pyuthan,Ramechhap,Rasuwa,Rautahat,Rolpa,Rupandehi,Salyan,Sankhuwasabha,Saptari,Sarlahi,Sindhuli,Sindhupalchok,Siraha,Solukhumbu,Sunsari,Surkhet,Syangja,Tanahun,Taplejung,Terhathum,Udayapur,Western Rukum".split(",");
const $=s=>document.querySelector(s),app=$("#app");
const rs=n=>"रु. "+n.toLocaleString("en-IN");
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return{}}};
let cart=load("np_cart"),wish=load("np_wish");
function save(){try{localStorage.setItem("np_cart",JSON.stringify(cart));localStorage.setItem("np_wish",JSON.stringify(wish))}catch{}
$("#cc").textContent=Object.values(cart).reduce((a,b)=>a+b,0)||"";$("#wc").textContent=Object.keys(wish).length||""}
function add(id){const p=P.find(x=>x.id==id);cart[id]=Math.min((cart[id]||0)+1,p.stock);save();event.target.textContent="Added to cart"}
function heart(id){wish[id]?delete wish[id]:wish[id]=1;save();route()}
const pic=p=>`<div class="img">${p.img?`<img loading="lazy" src="${p.img}" alt="${p.name}">`:p.name[0]}</div>`;
const card=p=>`<div class="card"><a href="#product/${p.id}">${pic(p)}<b>${p.name}</b><small>${p.sample?"Sample product":p.cat}</small><p>${rs(p.price)}</p></a><button class="btn" onclick="add(${p.id})">Add to cart</button> <button class="btn alt" aria-label="Wishlist" onclick="heart(${p.id})">${wish[p.id]?"♥":"♡"}</button></div>`;
const grid=a=>a.length?`<div class="grid">${a.map(card).join("")}</div>`:`<p class="note">No products here yet. <a href="#shop"><u>Browse the shop</u></a></p>`;
const cats=()=>`<div class="grid cats">${CATS.map((c,i)=>`<a href="#shop/${i}">${icon(i)}${c}</a>`).join("")}</div>`;
const page=(t,h)=>`<h1>${t}</h1>${h}`;
const soon=(t,items)=>page(t,`<div class="note"><b>Not live yet.</b> This needs a secure server and database, which are not connected.</div><p>Planned:</p><ul>${items.split(",").map(x=>`<li>${x}</li>`).join("")}</ul>`);
function send(title,form){
 const text=title+"\n"+[...new FormData(form)].map(([k,v])=>k+": "+v).join("\n");
 if(CONFIG.whatsapp)location.href=`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
 else if(CONFIG.email)location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(text)}`;
 else alert("Not sent. NEPORA has not set up a contact number or email yet.");
}
function filter(){
 const q=$("#q").value.toLowerCase(),c=$("#c").value,m=+$("#m").value||Infinity,s=$("#s").value;
 const a=P.filter(p=>p.name.toLowerCase().includes(q)&&(c===""||p.cat===CATS[c])&&p.price<=m);
 if(s)a.sort((x,y)=>s==="lo"?x.price-y.price:y.price-x.price);
 $("#res").innerHTML=grid(a);
}
const total=()=>Object.entries(cart).reduce((t,[i,n])=>t+P.find(p=>p.id==i).price*n,0);
function order(e){
 e.preventDefault();
 if(Object.keys(cart).some(i=>P.find(p=>p.id==i).sample))return alert("Sample products cannot be ordered.");
 const items=Object.entries(cart).map(([i,n])=>P.find(p=>p.id==i).name+" × "+n).join(", ");
 e.target.elements.Items.value=items+" | Subtotal "+rs(total());
 send("NEPORA order request (Cash on Delivery)",e.target);
}
const field=(n,t="text",x="required")=>`<input name="${n}" type="${t}" placeholder="${n}" aria-label="${n}" ${x}>`;
const phone=()=>field("Mobile number","tel",'required pattern="9[678][0-9]{8}" title="10-digit Nepal mobile number"');
// Accounts (Supabase Auth)
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
function session(){try{const s=JSON.parse(localStorage.getItem("np_auth"));return s&&s.expires_at*1000>Date.now()?s:null}catch{return null}}
function api(path,body,token){
 const headers={apikey:CONFIG.supabaseKey,"Content-Type":"application/json"};
 if(token)headers.Authorization="Bearer "+token;
 return fetch(CONFIG.supabaseUrl+"/auth/v1/"+path,{method:"POST",headers,body:body&&JSON.stringify(body)}).then(async r=>{
  const d=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(d.msg||d.error_description||d.message||"Request failed");
  return d;
 });
}
async function auth(e){
 e.preventDefault();
 const f=e.target,v=Object.fromEntries(new FormData(f)),isNew=e.submitter.value==="new",msg=$("#msg");
 if(isNew&&!v.name.trim())return msg.textContent="Enter your full name to create an account.";
 msg.textContent="Please wait…";
 try{
  const d=isNew?await api("signup",{email:v.email,password:v.password,data:{full_name:v.name}}):await api("token?grant_type=password",{email:v.email,password:v.password});
  if(d.access_token){d.expires_at=d.expires_at||Date.now()/1000+d.expires_in;localStorage.setItem("np_auth",JSON.stringify(d));route()}
  else msg.textContent="Check your email for a confirmation link, then log in.";
 }catch(err){msg.textContent=err.message}
}
async function logout(){
 const s=session();localStorage.removeItem("np_auth");route();
 if(s)api("logout",null,s.access_token).catch(()=>{});
}
function accountPage(){
 if(!CONFIG.supabaseUrl||!CONFIG.supabaseKey)return page("My account",'<p class="note">Accounts are not switched on yet.</p>');
 const s=session();
 if(s)return page("My account",`<p class="note">Signed in as <b>${esc(s.user.user_metadata.full_name||"")}</b><br>${esc(s.user.email)}</p><button class="btn" onclick="logout()">Log out</button>`);
 return page("My account",`<form onsubmit="auth(event)">${field("name","text",'autocomplete="name"')}${field("email","email",'required autocomplete="email"')}${field("password","password",'required minlength="8"')}<button class="btn" value="in">Log in</button><button class="btn alt" value="new">Create account</button><p id="msg" role="status"></p><small>Name is needed only for a new account. Password: at least 8 characters.</small></form>`);
}
function route(){
 const [r,a]=(location.hash.slice(1)||"home").split("/");
 const pages={
 home:()=>`<section class="hero"><h1>Discover More.<br>Shop Better.</h1><p>A marketplace made for Nepal</p><div class="stage"><div class="ring">${CATS.map((c,i)=>`<a style="--i:${i}" href="#shop/${i}">${c}</a>`).join("")}</div></div><a class="btn" href="#shop">Shop now</a> <button class="btn" onclick="this.closest('.hero').classList.toggle('paused');this.textContent=this.textContent[0]==='P'?'Rotate':'Pause'">Pause</button></section><h2>Shop by category</h2>${cats()}<h2>Featured</h2>${grid(P.slice(0,4))}`,
 shop:()=>page("Shop",`<div class="filters" oninput="filter()"><input id="q" type="search" placeholder="Search products" aria-label="Search products"><select id="c" aria-label="Category"><option value="">All categories</option>${CATS.map((c,i)=>`<option value="${i}" ${a==i?"selected":""}>${c}</option>`).join("")}</select><input id="m" type="number" placeholder="Max price (रु.)" aria-label="Maximum price"><select id="s" aria-label="Sort"><option value="">Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></div><div id="res"></div>`),
 categories:()=>page("Categories",cats()),
 product:()=>{const p=P.find(x=>x.id==a);return p?page(p.name,`<div style="max-width:420px">${pic(p)}</div><h2>${rs(p.price)}</h2><p>${p.cat}. ${p.sample?"Sample listing, not for sale.":p.stock+" in stock."}</p><p><button class="btn" onclick="add(${p.id})">Add to cart</button> <button class="btn alt" onclick="heart(${p.id})">${wish[p.id]?"Remove from wishlist":"Save to wishlist"}</button></p><h2>Ratings and reviews</h2><p>No reviews yet. Reviews open when customer accounts launch.</p>`):page("Product not found",grid([]))},
 wishlist:()=>page("Wishlist",grid(P.filter(p=>wish[p.id]))),
 cart:()=>{const e=Object.entries(cart);return page("Cart",e.length?e.map(([i,n])=>{const p=P.find(x=>x.id==i);return`<div class="row"><b>${p.name}</b><span>${rs(p.price)}</span><input type="number" min="0" max="${p.stock}" value="${n}" aria-label="Quantity" onchange="const v=Math.min(Math.floor(+this.value),${p.stock});v>0?cart[${i}]=v:delete cart[${i}];save();route()"></div>`}).join("")+`<h2>Subtotal ${rs(total())}</h2><a class="btn" href="#checkout">Checkout</a>`:grid([]))},
 checkout:()=>!Object.keys(cart).length?page("Checkout",grid([])):page("Checkout",`<p class="note">Cash on Delivery. Your order is a request until NEPORA confirms price, stock and delivery charge with you. eSewa and Khalti are not available yet.</p><form onsubmit="order(event)">${field("Full name")}${phone()}<select name="District" aria-label="District" required><option value="">Select district</option>${DISTRICTS.map(d=>`<option>${d}</option>`)}</select>${field("Municipality / Rural municipality")}${field("Ward number","number",'required min="1" max="35"')}${field("Tole, street or landmark")}<input type="hidden" name="Items"><button class="btn">Send order request</button></form>`),
 sell:()=>page("Sell on NEPORA",`<p class="note">Send us your application. We review it and reply; this does not create a seller account.</p><form onsubmit="event.preventDefault();send('NEPORA seller application',this)">${field("Shop name")}${field("Owner name")}${phone()}${field("District")}${field("PAN / VAT number","text","")}${field("What you sell")}<button class="btn">Send application</button></form>`),
 account:()=>accountPage(),
 track:()=>soon("Order tracking","Live order status,Delivery updates")+`<p><a href="#contact"><u>Contact us about an order</u></a></p>`,
 seller:()=>soon("Seller dashboard","Seller login,Add and edit products,Image uploads,Inventory,Orders,Sales reports"),
 admin:()=>soon("Admin dashboard","Customers,Seller approval,Products and categories,Orders,Marketplace settings,Promotional banners,Activity monitoring"),
 about:()=>page("About us","<p>NEPORA is building a multi-vendor marketplace for Nepal, bringing sellers and shoppers together with clear NPR prices and Cash on Delivery.</p>"),
 contact:()=>page("Contact us",`<form onsubmit="event.preventDefault();send('NEPORA enquiry',this)">${field("Name")}${phone()}<textarea name="Message" rows="5" placeholder="Message" aria-label="Message" required></textarea><button class="btn">Send message</button></form>`),
 privacy:()=>page("Privacy policy",'<p class="note">Draft. Have a lawyer review it before launch.</p><ul><li>Your cart and wishlist are stored in your browser.</li><li>Details in order, seller and contact forms go to NEPORA through WhatsApp or email, only when you send them.</li><li>We use them to handle your request and delivery.</li><li>Contact us to ask for correction or deletion.</li><li>Fonts load from Google Fonts.</li></ul>'),
 terms:()=>page("Terms & conditions",'<p class="note">Draft. Have a lawyer review it before launch.</p><ul><li>An order is accepted only after NEPORA confirms it.</li><li>Prices are in NPR. Delivery charges are confirmed before dispatch.</li><li>Sellers must list genuine, legal goods with accurate details.</li><li>Return and refund terms will be published before sales begin.</li></ul>')
 };
 app.innerHTML=(pages[r]||pages.home)();
 if(r==="shop")filter();
}
addEventListener("hashchange",()=>{route();scrollTo(0,0)});
save();route();

// 3D tilt on product cards
const still=matchMedia("(prefers-reduced-motion: reduce)");
function flat(){document.querySelectorAll(".card").forEach(c=>c.style.transform="")}
app.addEventListener("pointermove",e=>{
 const c=e.target.closest(".card");
 if(!c||still.matches)return;
 const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
 c.style.transform=`perspective(700px) rotateX(${-y*12}deg) rotateY(${x*12}deg) translateY(-4px)`;
});
["pointerout","pointerup","pointercancel"].forEach(t=>app.addEventListener(t,flat));
// page turn when the view changes
addEventListener("hashchange",()=>{app.classList.remove("turn");void app.offsetWidth;app.classList.add("turn")});
