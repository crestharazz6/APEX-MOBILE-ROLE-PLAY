// SETUP: fill in your own details
const CONFIG={whatsapp:"",email:"",
 supabaseUrl:"https://juvsqkmuvmwqshvzjocn.supabase.co",
 supabaseKey:"sb_publishable_HBt1nGFFenAd-ygqelE_aQ_rpxlrJ8K"}; // publishable key only, NEVER the secret key
const CATS=["Electronics","Fashion","Beauty & Personal Care","Home & Living","Watches & Accessories","Sports & Fitness","Mobile Accessories","Grocery & Daily Essentials"];
// Add real products only. Each needs 3 or 4 photos, or it is not shown. Example:
// {id:1,name:"Product name",cat:CATS[0],price:1500,stock:5,imgs:["p1a.jpg","p1b.jpg","p1c.jpg"]},
const P=[
].filter(p=>p.imgs&&p.imgs.length>=3);
const ICONS=['M3 5h18v11H3zM8 20h8M12 16v4', 'M8 3L3 7l3 4 2-1v11h8V10l2 1 3-4-5-4c-1 3-7 3-8 0z', 'M9 10h6v11H9zM10 10V6l4-3v7', 'M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6', 'M12 7a5 5 0 100 10 5 5 0 000-10zM9 8l1-6h4l1 6M9 16l1 6h4l1-6M12 10v2h2', 'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12', 'M7 2h10v20H7zM11 18h2', 'M4 9h16l-2 12H6zM8 9l4-6 4 6'];
const icon=i=>`<span class="box${i===5?" mix":""}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[i]}"/></svg><img src="${PHOTOS[i]||`cat${i+1}.jpg`}" alt="" onerror="this.remove()">${i===5?`<img src="${CRICKET}" alt="" onerror="this.remove()">`:""}</span>`;
// Unsplash License photos, by category number. Others use cat4.jpg, cat6.jpg etc. if uploaded
const U=id=>`https://images.unsplash.com/photo-${id}?fm=jpg&q=70&w=500&h=625&auto=format&fit=crop`;
const PHOTOS={0:U("1553774661-0651f14b2da4"),1:U("1551232864-3f0890e580d9"),2:U("1631050165423-3f29788b977b"),4:U("1618215649514-c73c18549d63"),3:U("1680965585463-386646047473"),5:U("1579952363873-27f3bade9f55"),6:U("1512941937669-90a1b58e7e9c"),7:U("1418669112725-fb499fb61127")};
const CRICKET=U("1674986778924-7a33c1531443").replace("h=625","h=312");
const DISTRICTS="Achham,Arghakhanchi,Baglung,Baitadi,Bajhang,Bajura,Banke,Bara,Bardiya,Bhaktapur,Bhojpur,Chitwan,Dadeldhura,Dailekh,Dang,Darchula,Dhading,Dhankuta,Dhanusha,Dolakha,Dolpa,Doti,Eastern Rukum,Gorkha,Gulmi,Humla,Ilam,Jajarkot,Jhapa,Jumla,Kailali,Kalikot,Kanchanpur,Kapilvastu,Kaski,Kathmandu,Kavrepalanchok,Khotang,Lalitpur,Lamjung,Mahottari,Makwanpur,Manang,Morang,Mugu,Mustang,Myagdi,Nawalpur,Nuwakot,Okhaldhunga,Palpa,Panchthar,Parasi,Parbat,Parsa,Pyuthan,Ramechhap,Rasuwa,Rautahat,Rolpa,Rupandehi,Salyan,Sankhuwasabha,Saptari,Sarlahi,Sindhuli,Sindhupalchok,Siraha,Solukhumbu,Sunsari,Surkhet,Syangja,Tanahun,Taplejung,Terhathum,Udayapur,Western Rukum".split(",");
const $=s=>document.querySelector(s),app=$("#app");
const rs=n=>"रु. "+n.toLocaleString("en-IN");
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return{}}};
let cart=load("np_cart"),wish=load("np_wish");
function save(){try{localStorage.setItem("np_cart",JSON.stringify(cart));localStorage.setItem("np_wish",JSON.stringify(wish))}catch{}
$("#cc").textContent=Object.values(cart).reduce((a,b)=>a+b,0)||"";$("#wc").textContent=Object.keys(wish).length||""}
function add(id){const p=P.find(x=>x.id==id);cart[id]=Math.min((cart[id]||0)+1,p.stock);save();event.target.textContent="Added to cart"}
function heart(id){wish[id]?delete wish[id]:wish[id]=1;save();route()}
const pic=p=>`<div class="img"><img loading="lazy" src="${p.imgs[0]}" alt="${p.name}"></div>`;
const card=p=>`<div class="card"><a href="#product/${p.id}">${pic(p)}<b>${p.name}</b><small>${p.cat}</small><p>${rs(p.price)}</p></a><button class="btn" onclick="add(${p.id})">Add to cart</button> <button class="btn alt" aria-label="Wishlist" onclick="heart(${p.id})">${wish[p.id]?"♥":"♡"}</button> <a class="btn" href="#checkout/${p.id}">Order on WhatsApp</a></div>`;
const grid=a=>a.length?`<div class="grid">${a.map(card).join("")}</div>`:`<p class="note">No products here yet. New items are coming soon.</p>`;
const cats=()=>`<div class="grid cats">${CATS.map((c,i)=>`<a style="--i:${i}" href="#shop/${i}">${icon(i)}${c}</a>`).join("")}</div>`;
const page=(t,h)=>`<h1>${t}</h1>${h}`;
const soon=(t,items)=>page(t,`<div class="note"><b>Not live yet.</b> This needs a secure server and database, which are not connected.</div><p>Planned:</p><ul>${items.split(",").map(x=>`<li>${x}</li>`).join("")}</ul>`);
// seller's number first, NEPORA's number as backup
const waNumber=p=>{const n=String(p.phone||"").replace(/\D/g,"").slice(-10);return /^9[678]\d{8}$/.test(n)?"977"+n:CONFIG.whatsapp};
const mapLink=(la,ln)=>la&&ln?`https://maps.google.com/?q=${+la},${+ln}`:"";
const place=v=>[v.address,v.district].filter(Boolean).join(", ");
function filter(){
 const q=$("#q").value.toLowerCase(),c=$("#c").value,m=+$("#m").value||Infinity,s=$("#s").value;
 const a=P.filter(p=>p.name.toLowerCase().includes(q)&&(c===""||p.cat===CATS[c])&&p.price<=m);
 if(s)a.sort((x,y)=>s==="lo"?x.price-y.price:y.price-x.price);
 $("#res").innerHTML=grid(a);
}
const total=()=>inCart().reduce((t,[i,n])=>t+P.find(p=>p.id==i).price*n,0);
function order(e,id){
 e.preventDefault();
 const p=P.find(x=>x.id==id),v=Object.fromEntries(new FormData(e.target));
 const map=mapLink(v.lat,v.lng);
 const text=["NEPORA order (Cash on Delivery)","Product: "+p.name,"Quantity: "+v.qty,"Price: "+rs(p.price)+" each","Total: "+rs(p.price*v.qty)+" (delivery charge extra)","Name: "+v.fullname,"Mobile: "+v.mobile,"Address: "+v.tole+", "+v.municipality+"-"+v.ward+", "+v.district,map?"Map: "+map:""].filter(Boolean).join("\n");
 location.href=`https://wa.me/${waNumber(p)}?text=${encodeURIComponent(text)}`;
}
const field=(n,t="text",x="required")=>`<input name="${n}" type="${t}" ${x.includes("placeholder=")?"":`placeholder="${n}"`} aria-label="${n}" ${x}>`;
const phone=(n="Mobile number",val="",ph="Mobile number")=>field(n,"tel",`required pattern="9[678][0-9]{8}" title="10-digit Nepal mobile number" placeholder="${ph}" value="${clean(val)}"`);
const meta=()=>session()?.user?.user_metadata||{};
function locationFields(v={}){
 const t=(n,ph,type="text",x="")=>field(n,type,`required placeholder="${ph}" value="${clean(v[n])}" ${x}`);
 return `<h3>Location</h3><select name="district" aria-label="District" required><option value="">Select district</option>${DISTRICTS.map(d=>`<option ${v.district===d?"selected":""}>${d}</option>`).join("")}</select>${t("municipality","Municipality / Rural municipality")}${t("ward","Ward number","number",'min="1" max="35"')}${t("tole","Tole, street or landmark")}<input type="hidden" name="lat" value="${clean(v.lat)}"><input type="hidden" name="lng" value="${clean(v.lng)}"><button type="button" class="btn" onclick="gps(this)">Use my GPS location</button><p class="gps" role="status">${v.lat?"GPS location saved.":"GPS is optional."}</p>`;
}
function gps(btn){
 const f=btn.form,out=f.querySelector(".gps");
 if(!navigator.geolocation)return out.textContent="GPS is not available on this phone.";
 out.textContent="Finding your location…";
 navigator.geolocation.getCurrentPosition(
  p=>{f.elements.lat.value=p.coords.latitude.toFixed(5);f.elements.lng.value=p.coords.longitude.toFixed(5);out.innerHTML=`GPS location added. <a href="${mapLink(f.elements.lat.value,f.elements.lng.value)}" target="_blank" rel="noopener"><u>Check on map</u></a>`},
  ()=>out.textContent="Could not get GPS. Allow location permission, or just type the address.",
  {enableHighAccuracy:true,timeout:15000});
}
function checkoutPage(id){
 const p=P.find(x=>x.id==id);
 if(!p){const e=inCart();return page("Checkout",e.length?`<p>Order each item from its seller.</p>`+e.map(([i,n])=>`<div class="row"><b>${P.find(x=>x.id==i).name} × ${n}</b><a class="btn" href="#checkout/${i}">Order</a></div>`).join(""):grid([]))}
 if(!waNumber(p))return page("Checkout",'<p class="note">This seller has no WhatsApp number yet.</p>');
 const v=meta();
 return page("Order on WhatsApp",`<p class="note">${p.name}, ${rs(p.price)}. Cash on Delivery. The seller confirms stock and delivery charge.</p><form onsubmit="order(event,${p.id})">${field("qty","number",`required min="1" max="${p.stock}" value="${cart[p.id]||1}" placeholder="Quantity"`)}${field("fullname","text",`required placeholder="Full name" value="${clean(v.name)}"`)}${phone("mobile",v.phone)}${locationFields(v)}<button class="btn">Send on WhatsApp</button></form>`);
}

let picked=[];
function preview(input){
 if(input){picked=picked.concat([...input.files]).slice(0,4);input.value=""}
 $("#pv").innerHTML=picked.map((x,i)=>`<button type="button" class="thumb" aria-label="Remove photo ${i+1}" onclick="picked.splice(${i},1);preview()"><img src="${URL.createObjectURL(x)}" alt=""></button>`).join("");
 $("#msg").textContent=picked.length<3?`${picked.length} photo(s) added. Add ${3-picked.length} more.`:`${picked.length} photos added. Tap a photo to remove it.`;
}
const ready=()=>CONFIG.supabaseUrl&&CONFIG.supabaseKey;
const setup='<p class="note">This feature is not switched on yet.</p>';
const clean=s=>String(s??"").replace(/[<>"'`]/g,"");
function session(){try{const s=JSON.parse(localStorage.getItem("np_auth"));return s&&(s.refresh_token||s.expires_at*1000>Date.now())?s:null}catch{return null}}
// renew the 1-hour login before a signed-in request
async function fresh(){
 const s=session();
 if(!s||s.expires_at*1000>Date.now()+60000)return s;
 try{
  const d=await api("/auth/v1/token?grant_type=refresh_token",{body:JSON.stringify({refresh_token:s.refresh_token})});
  d.expires_at=d.expires_at||Date.now()/1000+d.expires_in;localStorage.setItem("np_auth",JSON.stringify(d));return d;
 }catch{return null}
}
async function api(path,{method="POST",body,type="application/json",token}={}){
 const headers={apikey:CONFIG.supabaseKey,Prefer:"return=minimal"};
 if(body)headers["Content-Type"]=type;
 if(token)headers.Authorization="Bearer "+token;
 const r=await fetch(CONFIG.supabaseUrl+path,{method,headers,body});
 const t=await r.text();let d={};try{d=JSON.parse(t)}catch{}
 if(!r.ok)throw new Error(d.msg||d.message||d.error_description||"Request failed");
 return d;
}
async function loadProducts(){
 if(!ready())return;
 try{
  const rows=await api("/rest/v1/products?select=*&approved=is.true&order=id.desc",{method:"GET"});
  P.length=0;
  for(const r of rows)if(CATS.includes(r.cat))P.push({...r,name:clean(r.name),shop:clean(r.shop),details:clean(r.details),phone:clean(r.phone),district:clean(r.district),address:clean(r.address),imgs:r.imgs.map(clean)});
  for(const s of [cart,wish])for(const i in s)if(!P.some(p=>p.id==i))delete s[i];
  save();
  if(!/#(sell|contact|checkout|account|settings)/.test(location.hash)||(location.hash.startsWith("#checkout")&&!app.querySelector("form")))route();
  const mine=$("#mine");if(mine)mine.innerHTML=myGrid();
 }catch(e){console.error(e)}
}
// shrink photos before upload
async function shrink(file){
 const img=await createImageBitmap(file),k=Math.min(1,1200/Math.max(img.width,img.height)),cv=document.createElement("canvas");
 cv.width=img.width*k;cv.height=img.height*k;cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
 return new Promise(r=>cv.toBlob(r,"image/jpeg",.8));
}
async function postProduct(e){
 e.preventDefault();
 const f=e.target,files=[...picked],msg=$("#msg"),btn=e.submitter;
 if(files.length<3)return msg.textContent="3 or 4 photos are required.";
 if(!f.elements.cat.value)return msg.textContent="Select a category.";
 btn.disabled=true;msg.textContent="Uploading photos…";
 const s=await fresh();
 if(!s){btn.disabled=false;return msg.textContent="Login expired. Log in again."}
 try{
  const imgs=[];
  for(const [i,file] of files.entries()){
   const path=`${s.user.id}/${Date.now()}-${i}.jpg`;
   await api("/storage/v1/object/products/"+path,{body:await shrink(file),type:"image/jpeg",token:s.access_token});
   imgs.push(CONFIG.supabaseUrl+"/storage/v1/object/public/products/"+path);
  }
  const v=Object.fromEntries(new FormData(f));
  const row={shop:v.shop,name:v.name,cat:v.cat,price:+v.price,stock:+v.stock,details:v.details,imgs,phone:v.phone,district:v.district,address:`${v.tole}, ${v.municipality}-${v.ward}`,lat:v.lat?+v.lat:null,lng:v.lng?+v.lng:null};
  await api("/rest/v1/products",{body:JSON.stringify(row),token:s.access_token});
  await loadProducts();
  const added=P.find(p=>p.imgs[0]===imgs[0]);
  if(added)location.hash="#product/"+added.id;
  else msg.textContent="Saved, but not showing in the shop yet. It may need approval.";
 }catch(err){msg.textContent=err.message;btn.disabled=false}
}
async function contactUs(e){
 e.preventDefault();
 const f=e.target,v=Object.fromEntries(new FormData(f)),msg=$("#msg");
 try{
  await api("/rest/v1/messages",{body:JSON.stringify({name:v.name,phone:v["Mobile number"],message:v.message})});
  f.reset();msg.textContent="Message sent.";
 }catch(err){msg.textContent=err.message}
}
async function auth(e){
 e.preventDefault();
 const v=Object.fromEntries(new FormData(e.target)),isNew=e.submitter.value==="new",msg=$("#msg");
 msg.textContent="Please wait…";
 try{
  const d=await api("/auth/v1/"+(isNew?"signup":"token?grant_type=password"),{body:JSON.stringify({email:v.email,password:v.password})});
  if(d.access_token){d.expires_at=d.expires_at||Date.now()/1000+d.expires_in;localStorage.setItem("np_auth",JSON.stringify(d));route()}
  else msg.textContent="Check your email to confirm, then log in.";
 }catch(err){msg.textContent=err.message}
}
function logout(){localStorage.removeItem("np_auth");location.hash==="#account"?route():location.hash="#account"}
const myGrid=()=>{const s=session(),a=s?P.filter(p=>p.imgs[0].includes(`/products/${s.user.id}/`)):[];return a.length?grid(a):'<p class="note">You have no products in the shop yet.</p>'};
const GEAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.3 4.3c.4-1.7 3-1.7 3.4 0a1.7 1.7 0 002.6 1.1c1.5-.9 3.3.9 2.4 2.4a1.7 1.7 0 001 2.5c1.8.4 1.8 3 0 3.4a1.7 1.7 0 00-1 2.6c.9 1.5-.9 3.3-2.4 2.4a1.7 1.7 0 00-2.6 1c-.4 1.8-3 1.8-3.4 0a1.7 1.7 0 00-2.6-1c-1.5.9-3.3-.9-2.4-2.4a1.7 1.7 0 00-1-2.6c-1.8-.4-1.8-3 0-3.4a1.7 1.7 0 001-2.6c-.9-1.5.9-3.3 2.4-2.4 1 .6 2.3.1 2.6-1z"/><circle cx="12" cy="12" r="3"/></svg>';
const profileForm=(v,label)=>`<form onsubmit="saveProfile(event)">${field("name","text",`required placeholder="Nickname" value="${clean(v.name)}"`)}${phone("phone",v.phone)}${locationFields(v)}<button class="btn">${label}</button><p id="msg" role="status"></p></form>`;
async function saveProfile(e){
 e.preventDefault();
 const msg=$("#msg"),btn=e.submitter,data=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,v.trim()]));
 msg.textContent="Saving…";btn.disabled=true;
 try{
  const s=await fresh();if(!s)throw new Error("Login expired. Log out and log in again.");
  s.user=await api("/auth/v1/user",{method:"PUT",body:JSON.stringify({data}),token:s.access_token});
  localStorage.setItem("np_auth",JSON.stringify(s));route();
  const m=$("#msg");if(m)m.textContent="Saved.";
 }catch(err){msg.textContent=err.message;btn.disabled=false}
}
function accountPage(){
 if(!ready())return page("My account",setup);
 const s=session();
 if(!s)return page("My account",`<form onsubmit="auth(event)">${field("email","email",'required placeholder="Email"')}${field("password","password",'required minlength="8" placeholder="Password (8+ characters)"')}<button class="btn" value="in">Log in</button><button class="btn" value="new">Create account</button><p id="msg" role="status"></p></form>`);
 const v=meta();
 if(!(v.name&&v.phone&&v.district))return page("Set up your profile",`<p class="note">You only need to do this once.</p>${profileForm(v,"Save profile")}<p><button class="btn" onclick="logout()">Log out</button></p>`);
 const name=clean(v.name),where=[v.tole,v.municipality,v.district].map(x=>clean(x).trim()).filter(Boolean).join(", "),map=mapLink(v.lat,v.lng);
 return `<section class="profile"><div class="avatar">${name.charAt(0).toUpperCase()}</div><h1>${name}</h1><p>${clean(s.user.email)}</p><p>${clean(v.phone)}</p><p>${where}</p>${map?`<p><a href="${map}" target="_blank" rel="noopener"><u>View on map</u></a></p>`:""}<a class="btn" href="#sell">Post a product</a> <a class="ib gear" href="#settings" aria-label="Settings">${GEAR}</a></section><h2>My products</h2><div id="mine">${myGrid()}</div>`;
}
function settingsPage(){
 const s=session();
 if(!s)return accountPage();
 return page("Settings",`${profileForm(meta(),"Save changes")}<h2>Account</h2><p>${clean(s.user.email)}</p><p><button class="btn" onclick="logout()">Log out</button></p><p><a href="#account"><u>Back to profile</u></a></p>`);
}
const inCart=()=>Object.entries(cart).filter(([i])=>P.some(p=>p.id==i));
// animated dropdowns (the real select stays for form values)
function dropdowns(){
 app.querySelectorAll("select").forEach(s=>{
  const w=document.createElement("div"),b=document.createElement("button"),l=document.createElement("div");
  w.className="dd";b.type="button";l.className="list";
  s.before(w);w.append(b,l,s);s.tabIndex=-1;
  const show=()=>b.textContent=s.options[s.selectedIndex].text;
  [...s.options].forEach((o,i)=>{
   const x=document.createElement("button");x.type="button";x.textContent=o.text;x.style.setProperty("--i",Math.min(i,10));
   x.onclick=()=>{s.selectedIndex=i;show();w.classList.remove("open");s.dispatchEvent(new Event("input",{bubbles:true}))};
   l.append(x);
  });
  b.onclick=()=>{const open=!w.classList.contains("open");document.querySelectorAll(".dd.open").forEach(d=>d.classList.remove("open"));w.classList.toggle("open",open)};
  show();
 });
}
addEventListener("click",e=>{if(!e.target.closest(".dd"))document.querySelectorAll(".dd.open").forEach(d=>d.classList.remove("open"))});
function route(){
 const [r,a]=(location.hash.slice(1)||"home").split("/");
 const pages={
 home:()=>`<section class="hero"><h1>Discover More.<br>Shop Better.</h1><p>A marketplace made for Nepal</p><div class="stage"><div class="ring">${CATS.map((c,i)=>`<a style="--i:${i}" href="#shop/${i}">${c}</a>`).join("")}</div></div><a class="btn" href="#shop">Shop now</a> <button class="btn" onclick="this.closest('.hero').classList.toggle('paused');this.textContent=this.textContent[0]==='P'?'Rotate':'Pause'">Pause</button></section><h2>Shop by category</h2>${cats()}<h2>Featured</h2>${grid(P.slice(0,4))}`,
 shop:()=>page("Shop",`<div class="filters" oninput="filter()"><input id="q" type="search" placeholder="Search products" aria-label="Search products"><select id="c" aria-label="Category"><option value="">All categories</option>${CATS.map((c,i)=>`<option value="${i}" ${a==i?"selected":""}>${c}</option>`).join("")}</select><input id="m" type="number" placeholder="Max price (रु.)" aria-label="Maximum price"><select id="s" aria-label="Sort"><option value="">Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></div><div id="res"></div>`),
 categories:()=>page("Categories",cats()),
 product:()=>{const p=P.find(x=>x.id==a);return p?page(p.name,`<div class="gallery">${p.imgs.slice(0,4).map(s=>`<img src="${s}" alt="${p.name}">`).join("")}</div><h2>${rs(p.price)}</h2><p>${p.cat}. ${p.stock} in stock.</p><p>${p.details||""}</p><p>${p.shop||""}${place(p)?", "+place(p):""}</p>${mapLink(p.lat,p.lng)?`<p><a href="${mapLink(p.lat,p.lng)}" target="_blank" rel="noopener"><u>Seller location on map</u></a></p>`:""}<p><a class="btn" href="#checkout/${p.id}">Order on WhatsApp</a></p><p><button class="btn" onclick="add(${p.id})">Add to cart</button> <button class="btn alt" onclick="heart(${p.id})">${wish[p.id]?"Remove from wishlist":"Save to wishlist"}</button></p><h2>Ratings and reviews</h2><p>No reviews yet.</p>`):page("Product not found",grid([]))},
 wishlist:()=>page("Wishlist",grid(P.filter(p=>wish[p.id]))),
 cart:()=>{const e=inCart();return page("Cart",e.length?e.map(([i,n])=>{const p=P.find(x=>x.id==i);return`<div class="row"><b>${p.name}</b><span>${rs(p.price)}</span><input type="number" min="0" max="${p.stock}" value="${n}" aria-label="Quantity" onchange="const v=Math.min(Math.floor(+this.value),${p.stock});v>0?cart[${i}]=v:delete cart[${i}];save();route()"><a class="btn" href="#checkout/${i}">Order</a></div>`}).join("")+`<h2>Subtotal ${rs(total())}</h2>`:grid([]))},
 checkout:()=>checkoutPage(a),
 sell:()=>!ready()?page("Sell on NEPORA",setup):!session()?page("Sell on NEPORA",'<p class="note">Log in to post a product.</p><a class="btn" href="#account">Log in or create account</a>'):page("Sell on NEPORA",`<p class="note">Add 3 or 4 clear photos. Your shop name, WhatsApp number and location will be public.</p><form onsubmit="postProduct(event)">${field("shop","text",'required placeholder="Shop name"')}${phone("phone",meta().phone,"WhatsApp number for orders")}${field("name","text",'required maxlength="80" placeholder="Product name"')}<select name="cat" aria-label="Category" required><option value="">Select category</option>${CATS.map(x=>`<option>${x}</option>`).join("")}</select>${field("price","number",'required min="1" placeholder="Price (NPR)"')}${field("stock","number",'required min="1" placeholder="How many are for sale? (quantity)"')}<textarea name="details" rows="4" maxlength="1000" placeholder="Product details" aria-label="Product details" required></textarea>${locationFields(meta())}<label class="btn">Add photos (3 or 4)<input id="ph" type="file" accept="image/*" multiple hidden onchange="preview(this)"></label><div id="pv" class="gallery"></div><button class="btn">Post product</button><p id="msg" role="status"></p></form>`),
 account:()=>accountPage(),
 settings:()=>settingsPage(),
 track:()=>soon("Order tracking","Live order status,Delivery updates")+`<p><a href="#contact"><u>Contact us about an order</u></a></p>`,
 seller:()=>soon("Seller dashboard","Seller login,Add and edit products,Image uploads,Inventory,Orders,Sales reports"),
 admin:()=>soon("Admin dashboard","Customers,Seller approval,Products and categories,Orders,Marketplace settings,Promotional banners,Activity monitoring"),
 about:()=>page("About us","<p>NEPORA is building a multi-vendor marketplace for Nepal, bringing sellers and shoppers together with clear NPR prices and Cash on Delivery.</p>"),
 contact:()=>page("Contact us",ready()?`<form onsubmit="contactUs(event)">${field("name","text",'required placeholder="Your name"')}${phone()}<textarea name="message" rows="5" maxlength="2000" placeholder="Message" aria-label="Message" required></textarea><button class="btn">Send message</button><p id="msg" role="status"></p></form>`:setup),
 privacy:()=>page("Privacy policy",'<p class="note">Draft. Have a lawyer review it before launch.</p><ul><li>Your cart and wishlist are stored in your browser.</li><li>Order details, including location, go to the seller on WhatsApp only when you send them. Seller WhatsApp number and location are public. Your profile is stored with Supabase.</li><li>We use them to handle your request and delivery.</li><li>Contact us to ask for correction or deletion.</li><li>Accounts, product posts and contact messages are stored with Supabase. Product posts and photos are public.</li><li>Fonts load from Google Fonts.</li></ul>'),
 terms:()=>page("Terms & conditions",'<p class="note">Draft. Have a lawyer review it before launch.</p><ul><li>An order is accepted only after NEPORA confirms it.</li><li>Prices are in NPR. Delivery charges are confirmed before dispatch.</li><li>Sellers must list genuine, legal goods with accurate details.</li><li>Return and refund terms will be published before sales begin.</li></ul>')
 };
 if(r==="sell")picked=[];
 app.innerHTML=(pages[r]||pages.home)();
 dropdowns();
 if(r==="shop")filter();
}
addEventListener("hashchange",()=>{route();scrollTo(0,0)});
save();route();loadProducts();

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
