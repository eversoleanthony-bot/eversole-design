if(location.search.includes('embed'))document.documentElement.classList.add('embed');
const P={home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',move:'M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4',ext:'M3 10l9-6 9 6zM6 10v8m6-8v8m6-8v8M3 20h18',card:'M3 6h18v12H3zM3 10h18M6 15h4',dep:'M4 8h4l2-3h4l2 3h4v11H4zM12 16a3 3 0 100-6 3 3 0 000 6z',save:'M12 3v18m4-14c-1-3-8-3-8 1s8 3 8 7-7 4-8 1',car:'M4 16v-4l2-5h12l2 5v4zM7 16v2m10-2v2M4 12h16',bag:'M6 8h12l1 12H5zM9 8a3 3 0 016 0'};
const icon=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
const A={chk:{n:'Checking',i:'card',b:487.66,tx:[['Paycheck','Dec 15',1240],['Harmon’s Grocery','Dec 14',-64.18],['Power bill','Dec 12',-92.4],['Corner Coffee','Dec 11',-5.75]]},
sav:{n:'Savings',i:'save',b:2679.54,tx:[['Transfer from Checking','Dec 1',200],['Interest','Nov 30',8.61]]},
loan:{n:'Vehicle Loan',i:'car',b:38854.12,loan:1,tx:[['Monthly payment','Dec 5',-612.3],['Monthly payment','Nov 5',-612.3]]}};
let frozen=false,linked=false;
const $=s=>document.querySelector(s),view=$('#view');
const txRow=([n,d,a])=>`<div class="row"><span class="ic">${icon(a>0?'save':'bag')}</span><span class="t"><b>${n}</b><small>${d}</small></span><span class="amt ${a>0?'plus':''}">${a>0?'+':'−'}${usd(Math.abs(a))}</span></div>`;
const head=(t,s)=>`<div class="head" style="padding-bottom:26px"><img class="wm" src="img/mark.svg" alt=""><h1>${t}</h1><p class="sub">${s}</p></div>`;
const opts=(k,sel)=>k.map(x=>`<option value="${x}"${x===sel?' selected':''}>${A[x].n} (${usd(A[x].b)}${A[x].loan?' owed':''})</option>`).join('');
const views={
home:()=>`<div class="head"><img class="wm" src="img/mark.svg" alt=""><div class="who"><span class="av">JC</span><div>Welcome back<br><b>Jennifer Cortez</b></div></div><p class="total">${usd(A.chk.b+A.sav.b)}</p><p class="sub">Available in checking and savings</p></div>
<div class="quick"><button data-go="move">${icon('move')}Transfer</button><button data-go="deposit">${icon('dep')}Deposit</button><button data-pay>${icon('car')}Pay loan</button></div>
<div class="body"><h2>Accounts</h2><div class="sheet">${Object.entries(A).map(([k,a])=>`<button class="row" data-go="acct" data-k="${k}"><span class="ic">${icon(a.i)}</span><span class="t"><b>${a.n}</b><small>${a.loan?'Next payment Jan 5':'Available'}</small></span><span class="amt">${usd(a.b)}</span></button>`).join('')}</div>
<h2>Recent activity</h2><div class="sheet">${A.chk.tx.slice(0,4).map(txRow).join('')}</div></div>`,
acct:k=>head(A[k].n,`${usd(A[k].b)} ${A[k].loan?'left to pay':'available'}`)+`<div class="body"><div class="sheet">${A[k].tx.map(txRow).join('')}</div><button class="go" data-go="move" data-k="${k==='loan'?'loan':''}">${k==='loan'?'Make a payment':'Transfer money'}</button></div>`,
move:to=>head('Move funds','Between your accounts')+`<div class="body"><form id="mv" novalidate><label>From<select name="f">${opts(['chk','sav'],'chk')}</select></label><label>To<select name="t">${opts(['chk','sav','loan'],to||'sav')}</select></label><label>Amount<input name="a" inputmode="decimal" placeholder="0.00"></label><p class="err" id="err" role="alert"></p><button class="go">Transfer</button></form></div>`,
deposit:()=>head('Mobile deposit','Photograph both sides of the check')+`<div class="body"><form id="dp" novalidate><label>Into<select name="t">${opts(['chk','sav'],'chk')}</select></label><label>Amount<input name="a" inputmode="decimal" placeholder="0.00"></label><button type="button" class="snap" data-snap>Take photo of front</button><button type="button" class="snap" data-snap>Take photo of back</button><p class="err" id="err" role="alert"></p><button class="go">Deposit check</button></form></div>`,
ext:()=>head('External accounts','Banks outside Unity Pointe')+`<div class="body">${linked?`<div class="sheet"><div class="row"><span class="ic">${icon('ext')}</span><span class="t"><b>Canyon Credit Union</b><small>Checking, verified</small></span></div></div>`:`<p style="margin-bottom:14px">Link another bank to send money both ways.</p>`}<button class="go" data-link ${linked?'disabled':''}>${linked?'Account linked':'Link a sample account'}</button></div>`,
cards:()=>head('Cards',frozen?'Your debit card is frozen':'Your debit card is active')+`<div class="body"><div class="dcard ${frozen?'off':''}"><img class="wm" src="img/mark.svg" alt=""><img class="lg" src="img/logo-dark.svg" alt="Unity Pointe"><span>•••• 1121</span></div><div class="sheet"><button class="row" role="switch" aria-checked="${frozen}" data-freeze><span class="t"><b>Freeze card</b><small>Blocks new purchases until you switch it off</small></span><span class="sw"></span></button></div></div>`};
const TABS=[['home','Home','home'],['move','Move Funds','move'],['ext','External','ext'],['cards','Cards','card']];
let cur='home',arg;
function go(n,k){cur=n;arg=k;view.innerHTML=views[n](k);view.scrollTop=0;
 const on=n==='acct'||n==='deposit'?'home':n;
 $('#tabs').innerHTML=TABS.map(([id,l,i])=>`<button data-go="${id}"${id===on?' aria-current="page"':''}>${icon(i)}${l}</button>`).join('')}
let t;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(t);t=setTimeout(()=>e.classList.remove('on'),2600)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.go)go(b.dataset.go,b.dataset.k||undefined);
 else if('pay'in b.dataset)go('move','loan');
 else if('snap'in b.dataset){b.classList.add('done');b.textContent='Photo captured'}
 else if('link'in b.dataset){linked=true;go('ext');toast('Sample account linked')}
 else if('freeze'in b.dataset){frozen=!frozen;go('cards');toast(frozen?'Card frozen':'Card unfrozen')}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,a=Math.round(parseFloat(f.a.value.replace(/[$,]/g,''))*100)/100,err=m=>$('#err').textContent=m,to=f.t.value;
 if(!(a>0))return err('Enter an amount above $0.00.');
 if(f.id==='mv'){const fr=f.f.value;if(fr===to)return err('Choose two different accounts.');if(a>A[fr].b)return err(`${A[fr].n} has ${usd(A[fr].b)} available.`);
  A[fr].b-=a;A[to].b+=A[to].loan?-a:a;A[fr].tx.unshift([`Transfer to ${A[to].n}`,'Today',-a]);A[to].tx.unshift([A[to].loan?'Payment':`Transfer from ${A[fr].n}`,'Today',A[to].loan?-a:a]);go('home');toast(`${usd(a)} sent to ${A[to].n}`)}
 else{if(view.querySelectorAll('.snap.done').length<2)return err('Take both photos first.');
  A[to].b+=a;A[to].tx.unshift(['Mobile deposit','Today',a]);go('home');toast(`${usd(a)} deposited to ${A[to].n}`)}});
go('home');
