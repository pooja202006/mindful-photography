const path = require("path");
require("dotenv").config();
const crypto = require("crypto");
const express = require("express");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Database = require("better-sqlite3");
const multer = require("multer");
const nodemailer = require("nodemailer");

const app = express();
const port = process.env.PORT || 4173;
const jwtSecret = process.env.JWT_SECRET;
const db = new Database(path.join(__dirname, "mindful-memories.db"));
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

const productColumns=db.prepare("PRAGMA table_info(products)").all();
if(!productColumns.some(column=>column.name==="catalogue_price")){
  db.exec("ALTER TABLE products ADD COLUMN catalogue_price INTEGER");
}

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    phone TEXT,
    password_hash TEXT,
    role TEXT NOT NULL CHECK(role IN ('ADMIN','CUSTOMER')),
    email_verified INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    meta TEXT,
    description TEXT,
    original_price INTEGER,
    offer_price INTEGER,
    available INTEGER NOT NULL DEFAULT 1,
    image TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS offers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    original_price INTEGER NOT NULL,
    offer_price INTEGER NOT NULL,
    start_date TEXT,
    end_date TEXT,
    applicable_products TEXT,
    status TEXT NOT NULL DEFAULT 'ACTIVE',
    product_id TEXT,
    badge TEXT,
    benefits TEXT NOT NULL DEFAULT '[]',
    approved INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    customer_id INTEGER,
    customer_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT,
    state TEXT,
    pin TEXT,
    payment_method TEXT,
    payment_status TEXT NOT NULL DEFAULT 'PENDING',
    amount INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'Order Placed',
    items TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(customer_id) REFERENCES users(id)
  );
  CREATE TABLE IF NOT EXISTS otp_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    otp_hash TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS phone_otp_requests (
    customer_id INTEGER PRIMARY KEY,
    phone TEXT NOT NULL,
    otp_hash TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    verified_until TEXT,
    attempts INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(customer_id) REFERENCES users(id)
  );
  CREATE TABLE IF NOT EXISTS customizations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER,
    original_image TEXT,
    reference_image TEXT,
    instructions TEXT,
    approval_status TEXT NOT NULL DEFAULT 'PENDING',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(customer_id) REFERENCES users(id)
  );
`);

const orderColumns=db.prepare("PRAGMA table_info(orders)").all();
for(const [column,definition] of [
  ["tracking_id","TEXT"],
  ["estimated_delivery","TEXT"]
]){
  if(!orderColumns.some(item=>item.name===column)){
    db.exec(`ALTER TABLE orders ADD COLUMN ${column} ${definition}`);
  }
}
const oldOrders=db.prepare("SELECT id,created_at FROM orders WHERE tracking_id IS NULL OR tracking_id=''").all();
const updateTracking=db.prepare("UPDATE orders SET tracking_id=?,estimated_delivery=? WHERE id=?");
for(const order of oldOrders){
  const numbers=order.id.replace(/\D/g,"").padStart(9,"0").slice(-9);
  const date=new Date(order.created_at);
  date.setDate(date.getDate()+3);
  updateTracking.run(`MMTRK${numbers}`,date.toISOString().slice(0,10),order.id);
}

const offerColumns=db.prepare("PRAGMA table_info(offers)").all();
for(const [column,definition] of [
  ["product_id","TEXT"],
  ["badge","TEXT"],
  ["benefits","TEXT NOT NULL DEFAULT '[]'"],
  ["approved","INTEGER NOT NULL DEFAULT 0"]
]){
  if(!offerColumns.some(item=>item.name===column)){
    db.exec(`ALTER TABLE offers ADD COLUMN ${column} ${definition}`);
  }
}

const catalogue = [
  ["a4-80","A4 Premium Album","Albums","80 Photos",2199,"/assets/products/album-a4.jpg"],
  ["a4-100","A4 Premium Album","Albums","100 Photos",2399,"/assets/products/album-a4.jpg"],
  ["a4-150","A4 Premium Album","Albums","150 Photos",2999,"/assets/products/album-a4.jpg"],
  ["a4-200","A4 Premium Album","Albums","200 Photos",3799,"/assets/products/album-a4.jpg"],
  ["a3-80","A3 Premium Album","Albums","80 Photos",2799,"/assets/products/album-a3.jpg"],
  ["a3-100","A3 Premium Album","Albums","100 Photos",2999,"/assets/products/album-a3.jpg"],
  ["a3-150","A3 Premium Album","Albums","150 Photos",3699,"/assets/products/album-a3.jpg"],
  ["a3-200","A3 Premium Album","Albums","200 Photos",4399,"/assets/products/album-a3.jpg"],
  ["signature-80","Signature Album (Pad with Bag)","Albums","80 Photos",3299,"/assets/products/signature.jpg"],
  ["signature-100","Signature Album (Pad with Bag)","Albums","100 Photos",3499,"/assets/products/signature.jpg"],
  ["signature-150","Signature Album (Pad with Bag)","Albums","150 Photos",4099,"/assets/products/signature.jpg"],
  ["signature-200","Signature Album (Pad with Bag)","Albums","200 Photos",4799,"/assets/products/signature.jpg"],
  ["frame-12x8","12 × 8 Frame","Frames","Standard photo frame",399,"/assets/products/frame8.jpg"],
  ["frame-12x18","12 × 18 Frame","Frames","Large photo frame",599,"/assets/products/frame18.jpg"],
  ["calendar-3","3-Page Wall Calendar","Calendars","Wall mounted",349,"/assets/products/calendar3.jpg"],
  ["calendar-6","6-Page Wall Calendar","Calendars","Wall mounted",649,"/assets/products/calendar6.jpg"],
  ["polaroid-10","10 Polaroid Photos","Polaroids","Set of 10",99,"/assets/products/polaroids.jpg"]
];
const insertProduct = db.prepare("INSERT OR IGNORE INTO products (id,name,category,meta,offer_price,image) VALUES (?,?,?,?,?,?)");
for (const p of catalogue) insertProduct.run(p[0],p[1],p[2],p[3],p[4],p[5]);
const syncCatalogue=db.prepare("UPDATE products SET catalogue_price=COALESCE(catalogue_price,offer_price,original_price) WHERE catalogue_price IS NULL");
syncCatalogue.run();

const albumOffers=[
  {
    name:"A4 PREMIUM ALBUM – MEMORY SAVER DEAL",
    product_id:"a4-80",
    badge:"BESTSELLER DEAL",
    benefits:["Complimentary Personalized Album Cover Design","Digital Preview Before Printing","Premium Packaging"]
  },
  {
    name:"A3 PREMIUM ALBUM – PREMIUM MEMORIES DEAL",
    product_id:"a3-80",
    badge:"PREMIUM SPECIAL",
    benefits:["Complimentary Custom Cover Design","Personalized Name Printing","Priority Design Preview"]
  },
  {
    name:"SIGNATURE ALBUM – LUXURY MEMORIES DEAL",
    product_id:"signature-80",
    badge:"EXCLUSIVE COLLECTION",
    benefits:["Complimentary Premium Packaging","Personalized Name and Cover Design","Special Gift Presentation","Priority Customization"]
  }
];
const insertAlbumOffer=db.prepare(`
  INSERT INTO offers(name,description,original_price,offer_price,applicable_products,status,product_id,badge,benefits,approved)
  SELECT ?, ?, ?, ?, ?, 'ACTIVE', ?, ?, ?, 1
  WHERE NOT EXISTS (SELECT 1 FROM offers WHERE product_id=?)
`);
for(const offer of albumOffers){
  const product=db.prepare("SELECT * FROM products WHERE id=?").get(offer.product_id);
  if(product){
    insertAlbumOffer.run(offer.name,"Complimentary album benefits. Catalogue price remains unchanged.",product.catalogue_price,product.catalogue_price,offer.product_id,offer.product_id,offer.badge,JSON.stringify(offer.benefits),offer.product_id);
  }
}

function requireJwt(req,res,next) {
  if (!jwtSecret) return res.status(503).json({error:"Server authentication is not configured"});
  const token = req.cookies.session;
  if (!token) return res.status(401).json({error:"Authentication required"});
  try { req.user = jwt.verify(token,jwtSecret); next(); }
  catch { return res.status(401).json({error:"Invalid or expired session"}); }
}
function requireRole(role) {
  return (req,res,next) => {
    if (!req.user || req.user.role !== role) return res.status(403).json({error:"Forbidden"});
    next();
  };
}
function setSession(res,user) {
  const token = jwt.sign({id:user.id,email:user.email,role:user.role},jwtSecret,{expiresIn:"7d"});
  res.cookie("session",token,{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",maxAge:7*864e5});
}
function normalizePhone(value) {
  const input=String(value||"").trim();
  if(!/^[+()\d\s.-]+$/.test(input))return null;
  const digits=input.replace(/\D/g,"");
  if(digits.length===10)return `+91${digits}`;
  if(digits.length===12&&digits.startsWith("91"))return `+${digits}`;
  if(digits.length>=11&&digits.length<=15)return `+${digits}`;
  return null;
}
function requireCustomer(req,res,next) {
  if(req.user.role!=="CUSTOMER")return res.status(403).json({error:"Customer account required"});
  next();
}
function requireVerifiedPhone(req,res,next) {
  const verification=db.prepare("SELECT verified_until FROM phone_otp_requests WHERE customer_id=?").get(req.user.id);
  if(!verification?.verified_until||new Date(verification.verified_until)<=new Date()){
    return res.status(403).json({error:"Verify your registered mobile number to view order details"});
  }
  next();
}
async function sendPhoneOtp(phone,otp) {
  const {SMS_ACCOUNT_SID,SMS_AUTH_TOKEN,SMS_FROM}=process.env;
  if(!SMS_ACCOUNT_SID||!SMS_AUTH_TOKEN||!SMS_FROM){
    if(process.env.NODE_ENV!=="production")return {demoMode:true};
    throw new Error("SMS verification is not configured");
  }
  const body=new URLSearchParams({To:phone,From:SMS_FROM,Body:`Your MINDFUL MEMORIES verification code is ${otp}. It expires in 10 minutes.`});
  const response=await fetch(`https://api.twilio.com/2010-04-01/Accounts/${SMS_ACCOUNT_SID}/Messages.json`,{
    method:"POST",
    headers:{Authorization:`Basic ${Buffer.from(`${SMS_ACCOUNT_SID}:${SMS_AUTH_TOKEN}`).toString("base64")}`,"Content-Type":"application/x-www-form-urlencoded"},
    body
  });
  if(!response.ok)throw new Error("SMS provider could not send the verification code");
  return {demoMode:false};
}

app.post("/api/auth/admin/login", async (req,res) => {
  if (!jwtSecret || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) return res.status(503).json({error:"Admin credentials are not configured on the server"});
  const email = String(req.body.email||"").trim().toLowerCase();
  const password = String(req.body.password||"");
  if (email!==process.env.ADMIN_EMAIL.trim().toLowerCase()) return res.status(401).json({error:"Invalid credentials"});
  const valid = await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH || "");
  if (process.env.ADMIN_PASSWORD_HASH) {
    if (!valid) return res.status(401).json({error:"Invalid credentials"});
  } else {
    if (password!==process.env.ADMIN_PASSWORD) return res.status(401).json({error:"Invalid credentials"});
  }
  let admin=db.prepare("SELECT * FROM users WHERE email=?").get(email);
  if (!admin) {
    const hash=await bcrypt.hash(process.env.ADMIN_PASSWORD_HASH ? process.env.ADMIN_PASSWORD || password : password,12);
    const result=db.prepare("INSERT INTO users(email,name,role,password_hash,email_verified) VALUES(?,?,?,?,1)").run(email,"Administrator","ADMIN",hash);
    admin={id:result.lastInsertRowid,email,role:"ADMIN"};
  }
  setSession(res,admin);
  res.json({role:"ADMIN"});
});

app.post("/api/auth/customer/request", async (req,res) => {
  const email=String(req.body.email||"").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({error:"Enter a valid email address"});
  const otp=String(crypto.randomInt(100000,999999));
  db.prepare("DELETE FROM otp_requests WHERE email=?").run(email);
  db.prepare("INSERT INTO otp_requests(email,otp_hash,expires_at) VALUES(?,?,?)").run(email,await bcrypt.hash(otp,10),new Date(Date.now()+10*60*1000).toISOString());
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter=nodemailer.createTransport({host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT||587),secure:false,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}});
    await transporter.sendMail({from:process.env.SMTP_FROM||process.env.SMTP_USER,to:email,subject:"Your MINDFUL MEMORIES verification code",text:`Your verification code is ${otp}. It expires in 10 minutes.`});
  } else if (process.env.NODE_ENV!=="production") {
    console.log(`[customer OTP] ${email}: ${otp}`);
  }
  res.json({sent:true});
});

app.post("/api/auth/customer/verify", async (req,res) => {
  if (!jwtSecret) return res.status(503).json({error:"Server authentication is not configured"});
  const email=String(req.body.email||"").trim().toLowerCase();
  const otp=String(req.body.otp||"").trim();
  const request=db.prepare("SELECT * FROM otp_requests WHERE email=? ORDER BY id DESC").get(email);
  if (!request || new Date(request.expires_at)<=new Date()) return res.status(400).json({error:"OTP expired or not found"});
  if (request.attempts>=5) return res.status(429).json({error:"Too many attempts"});
  db.prepare("UPDATE otp_requests SET attempts=attempts+1 WHERE id=?").run(request.id);
  if (!await bcrypt.compare(otp,request.otp_hash)) return res.status(400).json({error:"Invalid verification code"});
  let user=db.prepare("SELECT * FROM users WHERE email=?").get(email);
  if (!user) {
    const result=db.prepare("INSERT INTO users(email,role,email_verified) VALUES(?, 'CUSTOMER', 1)").run(email);
    user={id:result.lastInsertRowid,email,role:"CUSTOMER"};
  } else {
    db.prepare("UPDATE users SET email_verified=1 WHERE id=?").run(user.id);
  }
  db.prepare("DELETE FROM otp_requests WHERE email=?").run(email);
  setSession(res,user);
  res.json({role:"CUSTOMER"});
});

app.post("/api/auth/logout",(req,res)=>{res.clearCookie("session");res.json({ok:true})});
app.get("/api/auth/me",requireJwt,(req,res)=>res.json({id:req.user.id,email:req.user.email,role:req.user.role}));

app.get("/api/products",(req,res)=>{
  res.json(db.prepare("SELECT * FROM products WHERE available=1").all());
});
app.get("/api/offers",(req,res)=>{
  const now=new Date().toISOString().slice(0,10);
  res.json(db.prepare(`
    SELECT o.id,o.name,o.description,o.status,o.start_date,o.end_date,o.product_id,o.badge,o.benefits,
      p.name AS product_name,p.meta AS product_meta,p.catalogue_price,p.image
    FROM offers o JOIN products p ON p.id=o.product_id
    WHERE o.status='ACTIVE' AND o.approved=1
      AND (o.start_date IS NULL OR o.start_date<=?)
      AND (o.end_date IS NULL OR o.end_date>=?)
    ORDER BY o.id
  `).all(now,now));
});

app.post("/api/orders",requireJwt,(req,res)=>{
  if(req.user.role!=="CUSTOMER")return res.status(403).json({error:"Customer account required to place an order"});
  const items=Array.isArray(req.body.items)?req.body.items:[];
  if (!items.length) return res.status(400).json({error:"Cart is empty"});
  let amount=0;
  const validated=[];
  for(const item of items){
    const qty=Math.max(1,Math.min(99,Number(item.qty)||1));
    const product=db.prepare("SELECT * FROM products WHERE id=? AND available=1").get(item.id);
    if(!product) return res.status(400).json({error:"A product is unavailable"});
    const price=Number(product.catalogue_price||product.offer_price||product.original_price);
    amount+=price*qty;
    const customization=item.customization&&typeof item.customization==="object"?{
      style:String(item.customization.style||"").slice(0,80),
      message:String(item.customization.message||"").slice(0,180),
      instructions:String(item.customization.instructions||"").slice(0,1000),
      photos:Math.max(0,Math.min(200,Number(item.customization.photos)||0)),
      photoNames:Array.isArray(item.customization.photoNames)?item.customization.photoNames.slice(0,200).map(name=>String(name).replace(/[\\/]/g,"").slice(0,120)):[]
    }:null;
    validated.push({id:product.id,name:product.name,meta:product.meta,qty,price,customization});
  }
  if(!req.body.address||!req.body.name||!req.body.phone||!req.body.email) return res.status(400).json({error:"Delivery details are required"});
  const phone=normalizePhone(req.body.phone);
  if(!phone)return res.status(400).json({error:"Enter a valid phone number"});
  const id="MM-"+Date.now().toString().slice(-8);
  const trackingId=`MMTRK${crypto.randomInt(100000000,1000000000)}`;
  const expectedDelivery=new Date();
  expectedDelivery.setDate(expectedDelivery.getDate()+3);
  const estimatedDelivery=expectedDelivery.toISOString().slice(0,10);
  db.prepare("INSERT INTO orders(id,customer_id,customer_name,email,phone,address,city,state,pin,payment_method,amount,items,tracking_id,estimated_delivery) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .run(id,req.user.id,String(req.body.name).trim(),String(req.body.email).trim(),phone,String(req.body.address).trim(),req.body.city||"",req.body.state||"",req.body.pin||"",req.body.payment||"COD",amount,JSON.stringify(validated),trackingId,estimatedDelivery);
  db.prepare("UPDATE users SET phone=? WHERE id=? AND (phone IS NULL OR phone='')").run(phone,req.user.id);
  res.status(201).json({id,trackingId,amount,status:"Order Placed",estimatedDelivery});
});

app.post("/api/account/phone-otp/request",requireJwt,requireCustomer,async(req,res)=>{
  const phone=normalizePhone(req.body.phone);
  if(!phone)return res.status(400).json({error:"Enter a valid mobile number"});
  const user=db.prepare("SELECT phone FROM users WHERE id=?").get(req.user.id);
  const priorOrder=db.prepare("SELECT phone FROM orders WHERE customer_id=? ORDER BY created_at DESC LIMIT 1").get(req.user.id);
  const registeredPhone=normalizePhone(user?.phone||priorOrder?.phone);
  if(!registeredPhone||registeredPhone!==phone)return res.status(400).json({error:"That mobile number does not match your registered number"});
  const recentRequest=db.prepare("SELECT created_at FROM phone_otp_requests WHERE customer_id=?").get(req.user.id);
  const recentRequestAt=recentRequest?new Date(`${recentRequest.created_at.replace(" ","T")}Z`).getTime():0;
  if(recentRequestAt&&Date.now()-recentRequestAt<30_000){
    return res.status(429).json({error:"Wait 30 seconds before requesting another OTP"});
  }
  const otp=String(crypto.randomInt(100000,1000000));
  const delivery=await sendPhoneOtp(phone,otp).catch(error=>({error}));
  if(delivery.error)return res.status(503).json({error:delivery.error.message});
  const expiresAt=new Date(Date.now()+10*60*1000).toISOString();
  db.prepare(`INSERT INTO phone_otp_requests(customer_id,phone,otp_hash,expires_at,verified_until,attempts,created_at)
    VALUES(?,?,?,?,NULL,0,CURRENT_TIMESTAMP)
    ON CONFLICT(customer_id) DO UPDATE SET phone=excluded.phone,otp_hash=excluded.otp_hash,expires_at=excluded.expires_at,verified_until=NULL,attempts=0,created_at=CURRENT_TIMESTAMP`)
    .run(req.user.id,phone,await bcrypt.hash(otp,10),expiresAt);
  res.json({sent:!delivery.demoMode,demoMode:delivery.demoMode,...(delivery.demoMode?{testOtp:otp}: {})});
});
app.post("/api/account/phone-otp/verify",requireJwt,requireCustomer,async(req,res)=>{
  const otp=String(req.body.otp||"").trim();
  if(!/^\d{6}$/.test(otp))return res.status(400).json({error:"Enter the 6-digit code"});
  const request=db.prepare("SELECT * FROM phone_otp_requests WHERE customer_id=?").get(req.user.id);
  if(!request||request.verified_until||new Date(request.expires_at)<=new Date())return res.status(400).json({error:"Verification code expired or not found"});
  if(request.attempts>=5)return res.status(429).json({error:"Too many verification attempts"});
  db.prepare("UPDATE phone_otp_requests SET attempts=attempts+1 WHERE customer_id=?").run(req.user.id);
  if(!await bcrypt.compare(otp,request.otp_hash))return res.status(400).json({error:"Incorrect verification code"});
  const verifiedUntil=new Date(Date.now()+15*60*1000).toISOString();
  db.prepare("UPDATE phone_otp_requests SET verified_until=?,otp_hash='' WHERE customer_id=?").run(verifiedUntil,req.user.id);
  res.json({verified:true,expiresAt:verifiedUntil});
});

app.get("/api/orders/my",requireJwt,requireCustomer,requireVerifiedPhone,(req,res)=>{
  const rows=db.prepare("SELECT id,customer_name,payment_method,payment_status,amount,status,items,created_at,tracking_id,estimated_delivery FROM orders WHERE customer_id=? ORDER BY created_at DESC").all(req.user.id);
  res.json(rows);
});
app.get("/api/orders/track/:trackingId",requireJwt,requireCustomer,requireVerifiedPhone,(req,res)=>{
  const trackingId=String(req.params.trackingId||"").trim().toUpperCase();
  if(!/^MMTRK[A-Z0-9]{6,24}$/.test(trackingId))return res.status(400).json({error:"Enter a valid tracking ID"});
  const order=db.prepare("SELECT id,customer_name,payment_method,payment_status,amount,status,items,created_at,tracking_id,estimated_delivery FROM orders WHERE customer_id=? AND tracking_id=?").get(req.user.id,trackingId);
  if(!order)return res.status(404).json({error:"No order found for this tracking ID"});
  res.json(order);
});
app.get("/api/admin/orders",requireJwt,requireRole("ADMIN"),(req,res)=>res.json(db.prepare("SELECT * FROM orders ORDER BY created_at DESC").all()));
app.patch("/api/admin/orders/:id/status",requireJwt,requireRole("ADMIN"),(req,res)=>{
  const statuses=["Order Placed","Customization in Progress","Awaiting Customer Approval","Printing & Production","Dispatched","Out for Delivery","Delivered"];
  if(!statuses.includes(req.body.status)) return res.status(400).json({error:"Invalid order status"});
  const result=db.prepare("UPDATE orders SET status=? WHERE id=?").run(req.body.status,req.params.id);
  if(!result.changes) return res.status(404).json({error:"Order not found"});
  res.json({ok:true});
});

app.get("/api/admin/products",requireJwt,requireRole("ADMIN"),(req,res)=>res.json(db.prepare("SELECT * FROM products").all()));
app.put("/api/admin/products/:id",requireJwt,requireRole("ADMIN"),(req,res)=>{
  const product=db.prepare("SELECT * FROM products WHERE id=?").get(req.params.id);
  if(!product) return res.status(404).json({error:"Product not found"});
  const rawCatalogue=req.body.catalogue_price!==undefined?req.body.catalogue_price:(req.body.offer_price!==undefined?req.body.offer_price:product.catalogue_price);
  const catalogue=rawCatalogue===undefined||rawCatalogue===null||rawCatalogue===""
    ? null
    : Math.max(0,Number(rawCatalogue));
  if(catalogue===null||!Number.isFinite(catalogue)||catalogue<0) return res.status(400).json({error:"Invalid catalogue price"});
  db.prepare("UPDATE products SET name=?,category=?,meta=?,description=?,original_price=NULL,offer_price=?,catalogue_price=?,available=?,image=? WHERE id=?")
    .run(req.body.name||product.name,req.body.category||product.category,req.body.meta||product.meta,catalogue,catalogue,req.body.available?1:0,req.body.image||product.image,req.params.id);
  res.json(db.prepare("SELECT * FROM products WHERE id=?").get(req.params.id));
});

app.get("/api/admin/offers",requireJwt,requireRole("ADMIN"),(req,res)=>res.json(db.prepare("SELECT * FROM offers ORDER BY id DESC").all()));
app.post("/api/admin/offers",requireJwt,requireRole("ADMIN"),(req,res)=>{
  const original=Number(req.body.original_price),offer=Number(req.body.offer_price);
  if(!Number.isFinite(original)||!Number.isFinite(offer)||offer<0||offer>original) return res.status(400).json({error:"Offer prices must be valid"});
  const result=db.prepare("INSERT INTO offers(name,description,original_price,offer_price,start_date,end_date,applicable_products,status,product_id,badge,benefits,approved) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)")
    .run(String(req.body.name||"").trim(),req.body.description||"",original,offer,req.body.start_date||null,req.body.end_date||null,req.body.applicable_products||"",req.body.status||"ACTIVE",req.body.product_id||null,req.body.badge||"",JSON.stringify(Array.isArray(req.body.benefits)?req.body.benefits:[]),req.body.approved===true?1:0);
  res.status(201).json(db.prepare("SELECT * FROM offers WHERE id=?").get(result.lastInsertRowid));
});
app.patch("/api/admin/offers/:id",requireJwt,requireRole("ADMIN"),(req,res)=>{
  const offer=db.prepare("SELECT * FROM offers WHERE id=?").get(req.params.id);
  if(!offer) return res.status(404).json({error:"Offer not found"});
  const original=req.body.original_price===undefined?offer.original_price:Number(req.body.original_price);
  const sale=req.body.offer_price===undefined?offer.offer_price:Number(req.body.offer_price);
  if(!Number.isFinite(original)||!Number.isFinite(sale)||sale<0||sale>original) return res.status(400).json({error:"Offer prices must be valid"});
  const benefits=req.body.benefits===undefined?offer.benefits:JSON.stringify(Array.isArray(req.body.benefits)?req.body.benefits:[]);
  const approved=req.body.approved===undefined?offer.approved:(req.body.approved===true?1:0);
  db.prepare("UPDATE offers SET name=?,description=?,original_price=?,offer_price=?,start_date=?,end_date=?,applicable_products=?,status=?,product_id=?,badge=?,benefits=?,approved=? WHERE id=?")
    .run(req.body.name||offer.name,req.body.description??offer.description,original,sale,req.body.start_date??offer.start_date,req.body.end_date??offer.end_date,req.body.applicable_products??offer.applicable_products,req.body.status||offer.status,req.body.product_id??offer.product_id,req.body.badge??offer.badge,benefits,approved,req.params.id);
  res.json(db.prepare("SELECT * FROM offers WHERE id=?").get(req.params.id));
});
app.delete("/api/admin/offers/:id",requireJwt,requireRole("ADMIN"),(req,res)=>{
  const result=db.prepare("DELETE FROM offers WHERE id=?").run(req.params.id);
  if(!result.changes) return res.status(404).json({error:"Offer not found"});
  res.json({ok:true});
});

const uploadDir=path.join(__dirname,"private-uploads");
const fs=require("fs"); fs.mkdirSync(uploadDir,{recursive:true});
const storage=multer.diskStorage({destination:uploadDir,filename:(req,file,cb)=>cb(null,crypto.randomBytes(16).toString("hex")+path.extname(file.originalname).toLower||".jpg")});
const upload=multer({storage,limits:{fileSize:10*1024*1024},fileFilter:(req,file,cb)=>{
  cb(null,["image/jpeg","image/png","image/webp"].includes(file.mimetype)&&/^(.jpg|.jpeg|.png|.webp)$/i.test(path.extname(file.originalname)));
}});
app.post("/api/customizations",requireJwt,upload.fields([{name:"original",maxCount:50},{name:"reference",maxCount:1}]),(req,res)=>{
  if(req.user.role!=="CUSTOMER") return res.status(403).json({error:"Customer authentication required"});
  const originalNames=(req.files.original||[]).map(file=>file.filename).join(",");
  const result=db.prepare("INSERT INTO customizations(customer_id,original_image,reference_image,instructions) VALUES(?,?,?,?)")
    .run(req.user.id,originalNames||null,req.files.reference?.[0]?.filename||null,String(req.body.instructions||"").trim());
  res.status(201).json({id:result.lastInsertRowid,status:"PENDING"});
});
app.get("/api/admin/customizations",requireJwt,requireRole("ADMIN"),(req,res)=>res.json(db.prepare("SELECT c.*,u.email,u.name,u.phone FROM customizations c LEFT JOIN users u ON u.id=c.customer_id ORDER BY c.created_at DESC").all()));

app.use("/assets/uploads",(_req,res)=>res.sendStatus(404));
app.use("/assets",express.static(path.join(__dirname,"public","assets"),{maxAge:"7d"}));
app.use(express.static(__dirname,{maxAge:"1h"}));
app.get(["/admin/login","/login","/offers","/admin"],(req,res)=>res.sendFile(path.join(__dirname,"index.html")));

app.listen(port,()=>console.log(`MINDFUL MEMORIES running at http://localhost:${port}`));
