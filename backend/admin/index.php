<?php
declare(strict_types=1);
require_once __DIR__ . '/../api/db.php';
start_secure_session();
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header("Permissions-Policy: camera=(), microphone=(), geolocation=()");
header("Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");

if(isset($_GET['courier_check'])){$_GET['action']='test_courier';require __DIR__.'/../api/admin.php';exit;}

if (empty($_SESSION['admin'])) {
?>
<!doctype html><html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Secure Admin Login</title><link rel="stylesheet" href="/admin/admin.css?v=23"></head><body>
<div class="login-view"><div class="login-orb orb-a"></div><div class="login-orb orb-b"></div><form id="secureLoginForm" class="login-card">
<div class="login-logo"><img src="/nobopath-logo.png" alt="Nobopath Bookshop"></div><span class="eyebrow">SECURE CONTROL CENTER</span><h1>অ্যাডমিন লগইন</h1><p>অনুমোদিত অ্যাডমিন ছাড়া কোনো dashboard resource পাঠানো হয় না</p>
<label>ইউজার আইডি<input name="username" autocomplete="username" required></label><label>পাসওয়ার্ড<input name="password" type="password" autocomplete="current-password" required></label>
<button type="submit"><span>নিরাপদ লগইন</span><b>→</b></button><div id="secureLoginError" class="form-error" aria-live="polite"></div><small>🔒 Protected session • Nobopath Bookshop</small></form></div>
<script>document.getElementById('secureLoginForm').addEventListener('submit',async function(e){e.preventDefault();const b=this.querySelector('button'),m=document.getElementById('secureLoginError');b.disabled=true;m.textContent='';try{const r=await fetch('/api/admin.php?action=login',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(this)))}),d=await r.json();if(!r.ok||!d.ok)throw new Error(d.error||'লগইন ব্যর্থ');location.replace('/admin/')}catch(x){m.textContent=x.message;b.disabled=false}});</script></body></html>
<?php exit; } ?>
<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Nobopath Bookshop Admin</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@300..800&family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,300,0,0" rel="stylesheet">
  <link rel="stylesheet" href="/admin/admin.css?v=22">
</head>
<body>
<div id="loginView" class="login-view">
  <div class="login-orb orb-a"></div><div class="login-orb orb-b"></div>
  <form id="loginForm" class="login-card">
    <div class="login-logo"><img src="/nobopath-logo.png" alt="Nobopath Bookshop"></div><span class="eyebrow">NOBOPATH CONTROL CENTER</span><h1>অ্যাডমিন লগইন</h1><p>বই, অর্ডার ও ওয়েবসাইট পরিচালনা করুন</p>
    <label>ইউজার আইডি<input name="username" autocomplete="username" required placeholder="আপনার ইউজার আইডি"></label>
    <label>পাসওয়ার্ড<input name="password" type="password" autocomplete="current-password" required placeholder="••••••••••"></label>
    <button type="submit"><span>নিরাপদ লগইন</span><b>→</b></button><div id="loginError" class="form-error"></div>
    <small>🔒 Secured admin access • nobopathbookshop.com</small>
  </form>
</div>

<div id="appView" class="app-view hidden">
  <aside class="sidebar">
    <a class="admin-brand" href="#dashboard"><span><img src="/nobopath-logo.png" alt=""></span><div><b>NOBOPATH</b><small>Bookshop Commerce OS</small></div></a>
    <nav id="sidebarNav"></nav>
    <div class="sidebar-foot"><div class="pulse-dot"></div><span>Backend online<small>Book Commerce OS • v2.0</small></span></div>
  </aside>
  <main class="admin-main">
    <header class="topbar"><button id="menuToggle" class="icon-btn" title="মেনু"><span class="material-symbols-rounded">menu</span></button><button id="sidebarCollapse" class="icon-btn desktop-only" title="প্যানেল ছোট/বড় করুন"><span class="material-symbols-rounded">left_panel_close</span></button><div class="topbar-title"><small id="breadcrumb">Nobopath / Dashboard</small><h1 id="pageTitle">ড্যাশবোর্ড</h1></div><div class="top-actions"><button id="approvalBell" class="icon-btn approval-bell" title="Permission requests"><span class="material-symbols-rounded">notifications</span><b id="approvalBadge" hidden>0</b></button><button id="themeToggle" class="icon-btn" title="Dark/Light mode"><span class="material-symbols-rounded">dark_mode</span></button><a href="/" target="_blank">ওয়েবসাইট ↗</a><button id="profileButton" class="profile-chip"><span id="profileInitial">N</span><div><b id="profileName">Admin</b><small id="profileRole">Administrator</small></div></button><button id="logoutButton" class="icon-btn" title="লগআউট"><span class="material-symbols-rounded">logout</span></button></div></header>
    <section id="pageContent" class="page-content"><div class="loader"><i></i><span>তথ্য লোড হচ্ছে…</span></div></section>
  </main>
</div>

<div id="modal" class="modal hidden"><div class="modal-backdrop" data-close></div><section class="modal-card"><header><div><span id="modalEyebrow">MANAGE</span><h2 id="modalTitle">তথ্য যোগ করুন</h2></div><button data-close>×</button></header><form id="resourceForm"><div id="formFields" class="form-grid"></div><footer><button type="button" class="secondary" data-close>বাতিল</button><button type="submit" class="primary">সংরক্ষণ করুন</button></footer></form></section></div>
<div id="toast" class="toast"></div>
  <script src="/admin/admin.js?v=27"></script>
</body></html>
