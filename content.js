(function(){
'use strict';
if(document.getElementById('__ec991__'))return;

// ═══════════════════════════════════════════════════════════════
//  E-MAILS CARGAS · CD 991
//  Lista cargas pendentes e dispara e-mails via Apps Script
//  created by joao.gmarques
// ═══════════════════════════════════════════════════════════════

const OC  = '0991';
const OID = '0991';
const API = 'https://gestao-ativos-api.magazineluiza.com.br';
const APPS_URL = 'https://script.google.com/macros/s/AKfycbxhXM_SZyYON_Ue2xh0PMD_nqiywwS_zIqKAdGP0rHGe9nENgeKP1lKOJdQHeSPTSsuxw/exec';

// ═══ TOKEN ═════════════════════════════════════════════════════
let _tok=null, _tokExp=null, _userName=null;

function extractUser(token){
  try{
    const pl=JSON.parse(atob((token||'').replace('Bearer ','').split('.')[1]));
    if(pl.exp)_tokExp=pl.exp*1000;
    const raw=pl.name||pl.nome||pl.given_name||pl.preferred_username||pl.sub||pl.email||null;
    if(raw){
      const src=raw.includes('@')?raw.split('@')[0]:raw;
      const first=src.split(/[\s._-]/)[0];
      _userName=first.charAt(0).toUpperCase()+first.slice(1).toLowerCase();
    }
  }catch(_){}
}

function captureTok(v){
  if(!v||v.length<20)return;
  const full=v.startsWith('Bearer ')?v:'Bearer '+v;
  if(full===_tok)return;
  _tok=full; extractUser(full); uiToken(); updateWelcome();
}

// Sincroniza com o token do injector (world MAIN → window.__MGT__)
window.addEventListener('__mgt__',e=>{ captureTok(e.detail); });
setInterval(()=>{ const t=window.__MGT__; if(t&&t!==_tok)captureTok(t); },800);

// ═══ CSS ════════════════════════════════════════════════════════
function injectCSS(){
  if(document.getElementById('__ec991_css__'))return;
  if(!document.head)return setTimeout(injectCSS,10);
  const s=document.createElement('style');
  s.id='__ec991_css__';
  s.textContent=`
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
:root{
  --mg-bg:#0c0e16;--mg-panel:#111420;--mg-s1:#181b2b;--mg-s2:#1e2235;--mg-s3:#252840;--mg-s4:#2d3050;
  --mg-b1:rgba(255,255,255,0.08);--mg-b2:rgba(255,255,255,0.14);
  --mg-t1:#e8eaf6;--mg-t2:rgba(210,215,245,0.90);--mg-t3:rgba(175,182,220,0.70);
  --mg-blue:#4da6ff;--mg-blue2:#3d8fea;
  --mg-grad:linear-gradient(90deg,#7c3aed 0%,#c026d3 30%,#e8384f 55%,#0078e6 78%,#00c896 100%);
  --mg-green:#34d399;--mg-green-lt:rgba(52,211,153,0.12);
  --mg-red:#f87171;--mg-red-lt:rgba(248,113,113,0.12);--mg-red-btn:#e05252;
  --mg-orange:#fbbf24;--mg-purple:#7c3aed;--mg-purple2:#6d28d9;--mg-purple-lt:rgba(124,58,237,0.15);
  --mg-shadow:0 2px 14px rgba(0,0,0,0.55);--mg-shadow-lg:0 12px 50px rgba(0,0,0,0.70),0 2px 10px rgba(0,0,0,0.40);
  --mg-radius:14px;--mg-font:'Inter',-apple-system,BlinkMacSystemFont,sans-serif;--mg-mono:'JetBrains Mono',monospace;
}

/* ═══ SPINNER (pl) ═══ */
.pl{width:32px;height:32px;flex-shrink:0;overflow:visible;}
.pl__ring{animation:ringA 2s linear infinite;}
.pl__ring--a{stroke:#f42f25;}.pl__ring--b{animation-name:ringB;stroke:#f49725;}
.pl__ring--c{animation-name:ringC;stroke:#255ff4;}.pl__ring--d{animation-name:ringD;stroke:#f42582;}
@keyframes ringA{from,4%{stroke-dasharray:0 660;stroke-width:20;stroke-dashoffset:-330;}12%{stroke-dasharray:60 600;stroke-width:30;stroke-dashoffset:-335;}32%{stroke-dasharray:60 600;stroke-width:30;stroke-dashoffset:-595;}40%,54%{stroke-dasharray:0 660;stroke-width:20;stroke-dashoffset:-660;}62%{stroke-dasharray:60 600;stroke-width:30;stroke-dashoffset:-665;}82%{stroke-dasharray:60 600;stroke-width:30;stroke-dashoffset:-925;}90%,to{stroke-dasharray:0 660;stroke-width:20;stroke-dashoffset:-990;}}
@keyframes ringB{from,12%{stroke-dasharray:0 220;stroke-width:20;stroke-dashoffset:-110;}20%{stroke-dasharray:20 200;stroke-width:30;stroke-dashoffset:-115;}40%{stroke-dasharray:20 200;stroke-width:30;stroke-dashoffset:-195;}48%,62%{stroke-dasharray:0 220;stroke-width:20;stroke-dashoffset:-220;}70%{stroke-dasharray:20 200;stroke-width:30;stroke-dashoffset:-225;}90%{stroke-dasharray:20 200;stroke-width:30;stroke-dashoffset:-305;}98%,to{stroke-dasharray:0 220;stroke-width:20;stroke-dashoffset:-330;}}
@keyframes ringC{from{stroke-dasharray:0 440;stroke-width:20;stroke-dashoffset:0;}8%{stroke-dasharray:40 400;stroke-width:30;stroke-dashoffset:-5;}28%{stroke-dasharray:40 400;stroke-width:30;stroke-dashoffset:-175;}36%,58%{stroke-dasharray:0 440;stroke-width:20;stroke-dashoffset:-220;}66%{stroke-dasharray:40 400;stroke-width:30;stroke-dashoffset:-225;}86%{stroke-dasharray:40 400;stroke-width:30;stroke-dashoffset:-395;}94%,to{stroke-dasharray:0 440;stroke-width:20;stroke-dashoffset:-440;}}
@keyframes ringD{from,8%{stroke-dasharray:0 440;stroke-width:20;stroke-dashoffset:0;}16%{stroke-dasharray:40 400;stroke-width:30;stroke-dashoffset:-5;}36%{stroke-dasharray:40 400;stroke-width:30;stroke-dashoffset:-175;}44%,50%{stroke-dasharray:0 440;stroke-width:20;stroke-dashoffset:-220;}58%{stroke-dasharray:40 400;stroke-width:30;stroke-dashoffset:-225;}78%{stroke-dasharray:40 400;stroke-width:30;stroke-dashoffset:-395;}86%,to{stroke-dasharray:0 440;stroke-width:20;stroke-dashoffset:-440;}}

/* ═══ MODAL ═══ */
.aa-ov{position:fixed;inset:0;background:rgba(0,0,0,.45);backdrop-filter:blur(6px);z-index:2147483647;display:flex;align-items:center;justify-content:center;animation:ov-in .2s ease;}
@keyframes ov-in{from{opacity:0}to{opacity:1}}
.aa-modal{background:var(--mg-panel);border:1px solid var(--mg-b1);border-radius:18px;padding:24px 22px 20px;max-width:400px;width:92%;box-shadow:var(--mg-shadow-lg);animation:modal-pop .25s cubic-bezier(.34,1.56,.64,1);overflow:hidden;position:relative;}
.aa-modal::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--mg-grad);}
@keyframes modal-pop{from{opacity:0;transform:scale(.92) translateY(12px)}to{opacity:1;transform:scale(1) translateY(0)}}
.aa-m-ico{height:44px;display:flex;align-items:center;justify-content:center;margin-bottom:8px;}
.aa-m-ttl{font-size:15px;font-weight:800;text-align:center;margin-bottom:7px;letter-spacing:-0.3px;}
.aa-m-msg{font-size:11.5px;color:var(--mg-t2);text-align:center;line-height:1.7;margin-bottom:16px;white-space:pre-line;}
.aa-m-btns{display:flex;gap:7px;margin-top:4px;}
.aa-mb{flex:1;padding:11px;border-radius:9px;border:none;font-family:var(--mg-font);font-weight:700;font-size:11px;cursor:pointer;transition:all .22s;letter-spacing:.3px;}
.aa-mb.p{background:var(--mg-blue);color:#fff;box-shadow:0 2px 10px rgba(0,120,230,0.22);}
.aa-mb.p:hover{background:var(--mg-blue2);transform:translateY(-1px);}
.aa-mb.s{background:var(--mg-s2);border:1px solid var(--mg-b1);color:var(--mg-t2);}
.aa-mb.s:hover{border-color:var(--mg-b2);background:var(--mg-s3);}
.aa-list-item{display:block;width:100%;text-align:left;background:var(--mg-s1);border:1px solid var(--mg-b1);border-radius:8px;padding:10px 12px;margin-bottom:6px;cursor:pointer;color:var(--mg-t1);font-family:var(--mg-font);font-size:12px;transition:all .18s;}
.aa-list-item:hover{border-color:var(--mg-blue);background:var(--mg-s2);color:var(--mg-blue);}
.aa-list-item small{display:block;font-size:10px;color:var(--mg-t3);margin-top:3px;}

/* ═══ PANEL #__ec991__ ═══ */
#__ec991__{
  position:fixed;top:16px;right:16px;
  width:400px;height:auto;max-height:calc(100vh - 32px);
  background:var(--mg-panel);border:1px solid var(--mg-b1);border-radius:16px;
  font-family:var(--mg-font);color:var(--mg-t1);
  z-index:2147483646;display:flex;flex-direction:column;
  box-shadow:var(--mg-shadow-lg);overflow:hidden;
  will-change:max-height;
  transition:max-height .34s cubic-bezier(.4,0,.2,1),opacity .28s ease,transform .28s cubic-bezier(.4,0,.2,1);
}
#__ec991__.off{opacity:0;pointer-events:none;transform:scale(0.96) translateY(8px);}
#__ec991__::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--mg-grad);z-index:5;border-radius:16px 16px 0 0;}
#__ec991__ *{box-sizing:border-box;}
#__ec991__ ::-webkit-scrollbar{width:4px;}
#__ec991__ ::-webkit-scrollbar-track{background:transparent;}
#__ec991__ ::-webkit-scrollbar-thumb{background:var(--mg-s3);border-radius:10px;}

/* minimized */
#__ec991__.minimized{max-height:64px!important;border-radius:26px!important;}
#__ec991__.minimized .ec-body,
#__ec991__.minimized .ec-log-section,
#__ec991__.minimized .sol-tok-bar,
#__ec991__.minimized .sol-welcome-inline{opacity:0;pointer-events:none;}
#__ec991__.minimized .sol-header{border-bottom:none!important;border-radius:26px!important;}
#__ec991__ .ec-body,
#__ec991__ .ec-log-section,
#__ec991__ .sol-tok-bar,
#__ec991__ .sol-welcome-inline{transition:opacity .18s ease;}

/* header */
#__ec991__ .sol-header{
  display:flex;align-items:center;justify-content:space-between;
  padding:10px 16px;border-bottom:1px solid var(--mg-b1);
  flex-shrink:0;cursor:grab;user-select:none;border-radius:16px 16px 0 0;
  position:relative;
  background:radial-gradient(ellipse at 0% 0%,rgba(0,120,230,0.07) 0%,transparent 60%),radial-gradient(ellipse at 100% 100%,rgba(0,200,150,0.05) 0%,transparent 55%),var(--mg-panel);
}
#__ec991__ .sol-header:active{cursor:grabbing;}
#__ec991__ .sol-header-left{display:flex;align-items:center;gap:10px;flex:1;min-width:0;}
#__ec991__ .sol-header-info{display:flex;flex-direction:column;justify-content:center;gap:3px;min-width:0;}
#__ec991__ .sol-header-title{font-size:15px;font-weight:700;letter-spacing:-0.2px;color:var(--mg-t1);line-height:1.2;white-space:nowrap;}
#__ec991__ .sol-header-sub{font-size:10px;color:var(--mg-t3);font-weight:500;line-height:1;}
#__ec991__ .sol-header-btns{display:flex;gap:3px;margin-left:8px;flex-shrink:0;}
#__ec991__ .sol-hbtn{background:none;border:none;color:var(--mg-t2);cursor:pointer;width:34px;height:34px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:16px;transition:all .18s;font-weight:600;}
#__ec991__ .sol-hbtn:hover{background:var(--mg-s2);color:var(--mg-t1);}
#__ec991__ .sol-hbtn.close-btn:hover{background:var(--mg-red-lt);color:var(--mg-red);}
#__ec991__ #ec-min{position:relative;}
#__ec991__ #ec-min::before{content:'';position:absolute;left:50%;top:50%;width:10px;height:2px;background:currentColor;border-radius:2px;transform:translate(-50%,-50%);transition:all .18s ease;}
#__ec991__ #ec-min[data-state='closed']::before{width:9px;height:9px;background:transparent;border:1.8px solid currentColor;border-radius:2px;}

/* welcome inline */
#__ec991__ .sol-welcome-inline{padding:9px 16px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--mg-b1);flex-shrink:0;background:var(--mg-s1);}
#__ec991__ .sol-welcome-av{width:32px;height:32px;border-radius:50%;background:var(--mg-blue);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;color:#fff;flex-shrink:0;}
#__ec991__ .sol-welcome-txt{font-size:13px;color:var(--mg-t2);font-weight:500;}
#__ec991__ .sol-welcome-name{font-weight:700;font-size:13px;color:var(--mg-blue);}
#__ec991__ .sol-welcome-sub{font-size:10px;color:var(--mg-t3);margin-top:1px;}

/* token bar */
#__ec991__ .sol-tok-bar{display:flex;align-items:center;gap:8px;padding:7px 16px;font-size:11.5px;border-bottom:1px solid var(--mg-b1);flex-shrink:0;background:var(--mg-s1);font-weight:600;transition:color .3s;}
#__ec991__ .sol-tok-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;transition:background .3s,box-shadow .3s;}
#__ec991__ .sol-tok-label{flex-shrink:0;white-space:nowrap;font-size:11px;}
#__ec991__ .sol-tok-track{flex:1;height:4px;background:var(--mg-s3);border-radius:4px;overflow:hidden;min-width:30px;}
#__ec991__ .sol-tok-fill{height:100%;border-radius:4px;width:100%;transition:width 1s linear,background-color .4s;}
#__ec991__ .sol-tok-bar.ok .sol-tok-dot{background:var(--mg-green);box-shadow:0 0 0 3px rgba(22,163,74,0.22);}
#__ec991__ .sol-tok-bar.ok .sol-tok-fill{background:var(--mg-green);}
#__ec991__ .sol-tok-bar.ok{color:var(--mg-t2);}
#__ec991__ .sol-tok-bar.w .sol-tok-dot{background:var(--mg-orange);animation:tok-blink 1.2s infinite;}
#__ec991__ .sol-tok-bar.w .sol-tok-fill{background:var(--mg-orange);}
#__ec991__ .sol-tok-bar.w{color:var(--mg-orange);}
#__ec991__ .sol-tok-bar.ex .sol-tok-dot{background:var(--mg-red);animation:tok-blink .7s infinite;}
#__ec991__ .sol-tok-bar.ex .sol-tok-fill{background:var(--mg-red);}
#__ec991__ .sol-tok-bar.ex{color:var(--mg-red);}
@keyframes tok-blink{0%,100%{opacity:1}50%{opacity:.15}}

/* body */
#__ec991__ .ec-body{flex:1;overflow-y:auto;padding:10px 12px;display:flex;flex-direction:column;gap:9px;background:var(--mg-bg);}

/* carregar button */
#__ec991__ .sol-btn-email{width:100%;padding:9px;border-radius:9px;border:1.5px solid var(--mg-b1);background:var(--mg-s1);color:var(--mg-t2);font-family:var(--mg-font);font-size:12px;font-weight:600;cursor:pointer;transition:all .18s;}
#__ec991__ .sol-btn-email:hover{border-color:var(--mg-b2);color:var(--mg-t1);background:var(--mg-s2);}
#__ec991__ .sol-btn-email:disabled{opacity:.5;cursor:not-allowed;}

/* carregar button (primary) */
#__ec991__ .sol-btn-run-wrap{position:relative;display:flex;justify-content:center;align-items:center;border:none;background:transparent;cursor:pointer;width:100%;padding:0;overflow:hidden;border-radius:999px;isolation:isolate;}
#__ec991__ .sol-btn-run-inner{position:relative;z-index:1;letter-spacing:1.5px;font-weight:700;font-size:13px;background:var(--mg-blue);border-radius:999px;color:white;padding:11px 20px;font-family:var(--mg-font);width:100%;text-align:center;display:flex;align-items:center;justify-content:center;transition:background .22s,transform .15s,box-shadow .22s;box-shadow:0 2px 12px rgba(0,120,230,0.30);}
#__ec991__ .sol-btn-run-wrap:hover .sol-btn-run-inner{background:var(--mg-blue2);box-shadow:0 4px 18px rgba(0,120,230,0.42);transform:translateY(-1px);}
#__ec991__ .sol-btn-run-wrap:disabled .sol-btn-run-inner,
#__ec991__ .sol-btn-run-wrap[disabled] .sol-btn-run-inner{background:var(--mg-s3);cursor:not-allowed;transform:none;box-shadow:none;}

/* carga cards */
#__ec991__ .ec-carga-list{display:flex;flex-direction:column;gap:6px;}
#__ec991__ .ec-carga-card{background:var(--mg-panel);border:1px solid var(--mg-b1);border-radius:11px;padding:11px 13px;cursor:pointer;transition:border-color .2s,box-shadow .2s,background .2s;}
#__ec991__ .ec-carga-card:hover{border-color:var(--mg-blue);box-shadow:0 2px 10px rgba(0,120,230,0.15);background:var(--mg-s1);}
#__ec991__ .ec-carga-id{font-size:13px;font-weight:700;color:var(--mg-blue);margin-bottom:4px;}
#__ec991__ .ec-carga-meta{font-size:11px;color:var(--mg-t3);display:flex;gap:8px;flex-wrap:wrap;}
#__ec991__ .ec-carga-tag{background:var(--mg-s2);border:1px solid var(--mg-b1);border-radius:5px;padding:2px 7px;font-size:10px;font-weight:600;color:var(--mg-t2);}
#__ec991__ .ec-empty{text-align:center;color:var(--mg-t3);padding:24px 10px;font-size:12px;line-height:1.7;}

/* confirm panel */
#__ec991__ .ec-confirm{background:var(--mg-panel);border:1px solid var(--mg-b1);border-radius:11px;overflow:hidden;}
#__ec991__ .ec-confirm-header{padding:12px 14px;border-bottom:1px solid var(--mg-b1);background:var(--mg-s1);}
#__ec991__ .ec-confirm-title{font-size:13px;font-weight:700;color:var(--mg-blue);}
#__ec991__ .ec-confirm-sub{font-size:10.5px;color:var(--mg-t3);margin-top:2px;}
#__ec991__ .ec-confirm-rows{padding:10px 14px;display:flex;flex-direction:column;gap:7px;}
#__ec991__ .ec-confirm-row{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;font-size:12px;}
#__ec991__ .ec-confirm-k{color:var(--mg-t3);font-weight:600;flex-shrink:0;}
#__ec991__ .ec-confirm-v{color:var(--mg-t1);font-weight:600;text-align:right;word-break:break-all;}
#__ec991__ .ec-confirm-btns{padding:10px 14px;border-top:1px solid var(--mg-b1);display:flex;gap:7px;}

/* log section */
#__ec991__ .ec-log-section{border-top:1px solid var(--mg-b1);flex-shrink:0;background:var(--mg-panel);}
#__ec991__ .ec-log-header{display:flex;align-items:center;justify-content:space-between;padding:8px 14px 7px;cursor:pointer;user-select:none;}
#__ec991__ .ec-log-title{font-size:10px;font-weight:700;color:var(--mg-t3);text-transform:uppercase;letter-spacing:1.5px;display:flex;align-items:center;gap:7px;}
#__ec991__ .ec-log-count{background:var(--mg-s2);color:var(--mg-blue);font-size:10px;font-weight:700;padding:1px 7px;border-radius:10px;border:1px solid rgba(0,120,230,0.12);}
#__ec991__ .ec-log-clear{background:none;border:none;color:var(--mg-t3);font-size:10.5px;cursor:pointer;padding:2px 8px;border-radius:5px;font-family:var(--mg-font);font-weight:600;transition:all .18s;}
#__ec991__ .ec-log-clear:hover{color:var(--mg-red);background:var(--mg-red-lt);}
#__ec991__ .ec-log-body{max-height:120px;overflow-y:auto;padding:3px 12px 10px;}
#__ec991__ .ec-log-entry{font-size:11px;font-family:var(--mg-mono);padding:2px 0 2px 8px;border-left:2px solid;margin-bottom:2px;line-height:1.5;animation:log-in .2s ease;}
#__ec991__ .ec-log-entry.info{border-color:rgba(0,120,230,.35);color:#4da6ff;}
#__ec991__ .ec-log-entry.ok{border-color:rgba(22,163,74,.35);color:var(--mg-green);}
#__ec991__ .ec-log-entry.warn{border-color:rgba(217,119,6,.35);color:var(--mg-orange);}
#__ec991__ .ec-log-entry.err{border-color:rgba(220,38,38,.35);color:var(--mg-red);}
@keyframes log-in{from{opacity:0;transform:translateX(-6px)}to{opacity:1;transform:none}}
@keyframes panel-appear{from{opacity:0;transform:translateY(16px) scale(0.97);}to{opacity:1;transform:translateY(0) scale(1);}}
#__ec991__:not(.off){animation:panel-appear .35s cubic-bezier(.34,1.56,.64,1);}
`;
  document.head.appendChild(s);
}

// ═══ UI HELPERS ═════════════════════════════════════════════════
let _logCount=0;
function log(msg,type){
  type=type||'info';_logCount++;
  const lc=document.getElementById('ec-lc');if(lc)lc.textContent=_logCount;
  const lb=document.getElementById('ec-lb');if(!lb)return;
  const d=document.createElement('div');d.className='ec-log-entry '+type;
  d.textContent=msg;lb.appendChild(d);lb.scrollTop=lb.scrollHeight;
}

function uiToken(){
  const bar=document.getElementById('ec-tok');
  const txt=document.getElementById('ec-tok-txt');
  const fill=document.getElementById('ec-tok-fill');
  if(!bar||!txt)return;
  if(!_tok){
    bar.className='sol-tok-bar w';txt.textContent='Aguardando token...';
    if(fill){fill.style.transition='none';fill.style.width='0%';}return;
  }
  const s=tokSecs();
  const maxSec=300,pct=s!==null?Math.min(100,Math.max(0,(s/maxSec)*100)):100;
  if(s!==null&&s<=60){
    bar.className='sol-tok-bar ex';txt.textContent=s<=0?'Renovando...':s+'s restantes';
    if(fill){fill.style.transition='width 1s linear';fill.style.width=pct+'%';}
  }else if(s!==null&&s<=180){
    bar.className='sol-tok-bar w';txt.textContent=Math.ceil(s/60)+'min restantes';
    if(fill){fill.style.transition='width 5s linear';fill.style.width=pct+'%';}
  }else{
    bar.className='sol-tok-bar ok';txt.textContent=(s!==null?Math.ceil(s/60):5)+'min · Token ativo';
    if(fill){fill.style.transition='width 5s linear';fill.style.width=pct+'%';}
  }
}
setInterval(uiToken,5000);

function tokSecs(){
  try{const p=(_tok||'').replace('Bearer ','').split('.');if(p.length!==3)return null;
  const pl=JSON.parse(atob(p[1]));return pl.exp?Math.round((pl.exp*1000-Date.now())/1000):null;}
  catch{return null;}
}

function updateWelcome(){
  const n=document.getElementById('ec-wname');const av=document.getElementById('ec-wav');
  if(_userName){if(n)n.textContent=_userName;if(av)av.textContent=_userName[0].toUpperCase();}
}

// ═══ PAINEL ══════════════════════════════════════════════════════
function buildPanel(){
  if(document.getElementById('__ec991__'))return;
  if(!document.body)return setTimeout(buildPanel,50);

  const root=document.createElement('div');
  root.id='__ec991__';
  root.innerHTML=
    '<div class="sol-header" id="ec-drag">'+
      '<div class="sol-header-left">'+
        '<svg class="pl" viewBox="0 0 240 240">'+
          '<circle class="pl__ring pl__ring--a" cx="120" cy="120" r="105" fill="none" stroke-width="20" stroke-dasharray="0 660" stroke-dashoffset="-330" stroke-linecap="round"></circle>'+
          '<circle class="pl__ring pl__ring--b" cx="120" cy="120" r="35" fill="none" stroke-width="20" stroke-dasharray="0 220" stroke-dashoffset="-110" stroke-linecap="round"></circle>'+
          '<circle class="pl__ring pl__ring--c" cx="85" cy="120" r="70" fill="none" stroke-width="20" stroke-dasharray="0 440" stroke-linecap="round"></circle>'+
          '<circle class="pl__ring pl__ring--d" cx="155" cy="120" r="70" fill="none" stroke-width="20" stroke-dasharray="0 440" stroke-linecap="round"></circle>'+
        '</svg>'+
        '<div class="sol-header-info">'+
          '<div class="sol-header-title">E-mails Cargas · CD 991</div>'+
          '<div class="sol-header-sub">created by joao.gmarques</div>'+
        '</div>'+
      '</div>'+
      '<div class="sol-header-btns">'+
        '<button class="sol-hbtn" id="ec-min" data-state="open" title="Minimizar"></button>'+
        '<button class="sol-hbtn close-btn" id="ec-close" title="Fechar">✕</button>'+
      '</div>'+
    '</div>'+

    '<div class="sol-welcome-inline">'+
      '<div class="sol-welcome-av" id="ec-wav">?</div>'+
      '<div>'+
        '<div class="sol-welcome-txt">Olá, <span class="sol-welcome-name" id="ec-wname">usuário</span></div>'+
        '<div class="sol-welcome-sub">CD 991 — Envio de e-mails por carga</div>'+
      '</div>'+
    '</div>'+

    '<div class="sol-tok-bar w" id="ec-tok">'+
      '<div class="sol-tok-dot"></div>'+
      '<span class="sol-tok-label" id="ec-tok-txt">Aguardando token...</span>'+
      '<div class="sol-tok-track"><div class="sol-tok-fill" id="ec-tok-fill" style="width:0%"></div></div>'+
    '</div>'+

    '<div class="ec-body" id="ec-body">'+
      '<button class="sol-btn-run-wrap" id="ec-load-btn">'+
        '<div class="sol-btn-run-inner">CARREGAR CARGAS</div>'+
      '</button>'+
      '<div id="ec-content"></div>'+
    '</div>'+

    '<div class="ec-log-section">'+
      '<div class="ec-log-header" id="ec-lh">'+
        '<span class="ec-log-title">Logs <span class="ec-log-count" id="ec-lc">0</span></span>'+
        '<button class="ec-log-clear" id="ec-lclr">limpar</button>'+
      '</div>'+
      '<div class="ec-log-body" id="ec-lb"></div>'+
    '</div>';

  document.body.appendChild(root);

  // drag
  makeDraggable(root,document.getElementById('ec-drag'));

  // minimizar
  const minBtn=document.getElementById('ec-min');
  minBtn.addEventListener('click',()=>{
    const min=root.classList.toggle('minimized');
    minBtn.dataset.state=min?'closed':'open';
  });

  // fechar
  document.getElementById('ec-close').addEventListener('click',()=>root.remove());

  // log header toggle
  document.getElementById('ec-lh').addEventListener('click',e=>{
    if(e.target.id==='ec-lclr')return;
    const lb=document.getElementById('ec-lb');
    lb.style.display=lb.style.display==='none'?'':'none';
  });
  document.getElementById('ec-lclr').addEventListener('click',()=>{
    const lb=document.getElementById('ec-lb');lb.innerHTML='';_logCount=0;
    const lc=document.getElementById('ec-lc');if(lc)lc.textContent='0';
  });

  // carregar cargas
  document.getElementById('ec-load-btn').addEventListener('click',carregarCargas);

  uiToken();updateWelcome();
}

function makeDraggable(panel,handle){
  let mx=0,my=0;
  handle.addEventListener('mousedown',e=>{
    mx=e.clientX;my=e.clientY;
    const r=panel.getBoundingClientRect();
    panel.style.right='auto';panel.style.bottom='auto';
    panel.style.left=r.left+'px';panel.style.top=r.top+'px';
    document.addEventListener('mousemove',onMove);
    document.addEventListener('mouseup',onUp,{once:true});
  });
  function onMove(e){
    const dx=mx-e.clientX,dy=my-e.clientY;mx=e.clientX;my=e.clientY;
    panel.style.top=(panel.offsetTop-dy)+'px';panel.style.left=(panel.offsetLeft-dx)+'px';
  }
  function onUp(){document.removeEventListener('mousemove',onMove);}
}

// ═══ API ════════════════════════════════════════════════════════
async function req(method,ep){
  if(!_tok)throw new Error('Token não capturado — faça qualquer ação no site');
  const res=await fetch(API+ep,{method,headers:{'Content-Type':'application/json','Authorization':_tok}});
  if(res.status>=200&&res.status<300){const t=await res.text();return t?JSON.parse(t):{};}
  if(res.status===404)return null;
  throw new Error('HTTP '+res.status);
}
const yr=()=>new Date().getFullYear();
const apiListarCargas=()=>req('GET',`/v1/expedition/loads?offset=1&limit=50&status=PENDING,CREATED,HAS_NF,NF_ERROR&startDate=${yr()}-01-01&endDate=${yr()}-12-31&originCode=${OC}`);
const apiFilsCarga=id=>req('GET',`/v1/expedition/load/${id}/conference/branches`);
const apiItensBranch=(lid,bid)=>req('GET',`/v1/expedition/load/${lid}/conference/branch/${bid}/items?originId=${OID}`);

// ═══ FLUXO PRINCIPAL ════════════════════════════════════════════
async function carregarCargas(){
  const btn=document.getElementById('ec-load-btn');
  const content=document.getElementById('ec-content');
  if(!_tok){log('Aguarde o token ser capturado — faça qualquer ação no site','warn');return;}

  btn.disabled=true;
  btn.querySelector('.sol-btn-run-inner').textContent='CARREGANDO...';
  content.innerHTML='';

  try{
    log('Buscando cargas do CD 991...','info');
    const r=await apiListarCargas();
    const cs=r?.records||(Array.isArray(r)?r:[]);

    if(!cs.length){
      content.innerHTML='<div class="ec-empty">Nenhuma carga pendente encontrada para o CD 991.</div>';
      log('Nenhuma carga encontrada.','warn');
      return;
    }

    log(`${cs.length} carga(s) encontrada(s). Selecione uma para enviar e-mails.`,'ok');

    const list=document.createElement('div');
    list.className='ec-carga-list';
    cs.forEach(c=>{
      const date=(c.date||c.departureDate||'').split('T')[0]||'?';
      const card=document.createElement('div');
      card.className='ec-carga-card';
      card.innerHTML=
        `<div class="ec-carga-id">Carga #${c.id}</div>`+
        `<div class="ec-carga-meta">`+
          `<span class="ec-carga-tag">${c.freightType||'?'}</span>`+
          `<span class="ec-carga-tag">${date}</span>`+
          `<span class="ec-carga-tag">${c.status||'?'}</span>`+
        `</div>`;
      card.addEventListener('click',()=>selecionarCarga(c));
      list.appendChild(card);
    });
    content.appendChild(list);

  }catch(e){
    content.innerHTML='<div class="ec-empty">Erro ao carregar cargas.</div>';
    log(`Erro: ${e.message}`,'err');
  }finally{
    btn.disabled=false;
    btn.querySelector('.sol-btn-run-inner').textContent='CARREGAR CARGAS';
  }
}

async function selecionarCarga(carga){
  const content=document.getElementById('ec-content');
  log(`Buscando filiais da carga #${carga.id}...`,'info');

  try{
    const ci=await apiFilsCarga(carga.id);
    const fils=[];
    for(const s of(ci?.stockCd||[]))
      for(const b of(s.branches||[])){
        const id=b.number||b.branchId;
        if(id){const n=String(id).replace(/\D/g,'').replace(/^0+/,'')||'0';if(!fils.includes(n))fils.push(n);}
      }

    if(!fils.length){log('Nenhuma filial encontrada nesta carga.','warn');return;}
    log(`Filiais: ${fils.join(', ')}`,'info');

    const date=(carga.date||carga.departureDate||'').split('T')[0]||'?';

    content.innerHTML=
      '<div class="ec-confirm">'+
        '<div class="ec-confirm-header">'+
          '<div class="ec-confirm-title">Confirmar envio de e-mails</div>'+
          `<div class="ec-confirm-sub">Carga #${carga.id} · ${fils.length} filial(is)</div>`+
        '</div>'+
        '<div class="ec-confirm-rows">'+
          `<div class="ec-confirm-row"><span class="ec-confirm-k">Carga</span><span class="ec-confirm-v">#${carga.id}</span></div>`+
          `<div class="ec-confirm-row"><span class="ec-confirm-k">Frete</span><span class="ec-confirm-v">${carga.freightType||'?'}</span></div>`+
          `<div class="ec-confirm-row"><span class="ec-confirm-k">Data</span><span class="ec-confirm-v">${date}</span></div>`+
          `<div class="ec-confirm-row"><span class="ec-confirm-k">Filiais (${fils.length})</span><span class="ec-confirm-v">${fils.join(', ')}</span></div>`+
        '</div>'+
        '<div class="ec-confirm-btns">'+
          '<button class="aa-mb s" id="ec-voltar">Voltar</button>'+
          '<button class="aa-mb p" id="ec-enviar">Enviar E-mails</button>'+
        '</div>'+
      '</div>';

    document.getElementById('ec-voltar').addEventListener('click',carregarCargas);
    document.getElementById('ec-enviar').addEventListener('click',async()=>{
      const btn=document.getElementById('ec-enviar');
      btn.disabled=true;btn.textContent='Enviando...';

      log('Buscando itens por filial...','info');
      const ipf={};
      for(const f of fils){
        try{
          const lst=await apiItensBranch(carga.id,f);
          const items=[];
          for(const g of(lst||[]))
            for(const it of(g.items||[]))
              items.push({produto:it.description||it.itemCode||'Produto',qtd:(it.separatedAssets||[]).length||1});
          ipf[f]=items.length?items:[{produto:'Produto não identificado',qtd:1}];
        }catch(_){ipf[f]=[];}
      }

      await envEmails(carga.id,fils,carga.freightType||'DEDICATED',carga.departureDate||carga.date||'',ipf);
      if(document.getElementById('ec-enviar'))
        document.getElementById('ec-enviar').textContent='Enviado ✓';
    });

  }catch(e){
    log(`Erro ao buscar filiais: ${e.message}`,'err');
  }
}

// ═══ ENVIO VIA APPS SCRIPT ══════════════════════════════════════
async function envEmails(cargaId,fils,freightType,departureDate,itensPorFilial){
  log(`Disparando e-mails para ${fils.length} filial(is)...`,'info');
  const payload=JSON.stringify({acao:'enviarEmails',filiais:fils,carga:cargaId,freightType,departureDate,rastreios:{},itensPorFilial});
  return new Promise(resolve=>{
    const xhr=new XMLHttpRequest();
    xhr.open('POST',APPS_URL,true);
    xhr.setRequestHeader('Content-Type','text/plain;charset=UTF-8');
    xhr.onload=()=>{
      try{
        const j=JSON.parse(xhr.responseText);
        if(j.ok){
          const enviados=(j.enviados||fils).join(', ');
          const erros=j.erros?.length?' | Erros: '+j.erros.map(e=>e.filial).join(', '):'';
          log(`✓ E-mails enviados: ${enviados}${erros}`,'ok');
        }else log(`Apps Script erro: ${j.erro}`,'err');
      }catch(_){
        log(`E-mails disparados para: ${fils.join(', ')} (sem confirmação — verifique Apps Script)`,'ok');
      }
      resolve();
    };
    xhr.onerror=()=>{
      log('Erro de rede. Tentando GET...','warn');
      const p=new URLSearchParams({acao:'enviarEmails',filiais:fils.join(','),carga:String(cargaId),freightType,departureDate});
      window.open(APPS_URL+'?'+p.toString(),'_blank');
      log('Fallback GET disparado.','warn');
      resolve();
    };
    xhr.send(payload);
  });
}

// ═══ INIT ════════════════════════════════════════════════════════
injectCSS();
buildPanel();

})();
