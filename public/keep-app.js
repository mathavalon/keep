'use strict';
const KEEP_ASSET_URLS={"assets/keep-logo-white.png":"/assets/keep-logo-white.png","assets/keep-mascot.png":"/assets/keep-mascot.png"};
const KEEP_CONTACT_MAILTO='mailto:hello@keep.eu?subject='+encodeURIComponent('Keep · talk to us');
const $ = (s, scope=document) => scope.querySelector(s);
const $$ = (s, scope=document) => Array.from(scope.querySelectorAll(s));
const appRoot = () => $('#keep-root') || $('#root');
const paths={
 arrow:'M5 12h14m-6-6 6 6-6 6',chevron:'m9 5 7 7-7 7',down:'m6 9 6 6 6-6',back:'m15 18-6-6 6-6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 radar:'M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l8-8M17 3h4v4',
 spark:'m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3z',
 search:'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
 chart:'M3 3v18h18M7 15v-4m5 4V7m5 8v-6',
 pulse:'M2 12h5l3-8 4 16 3-8h5',
 pen:'m16 3 5 5M4 20l4-1L21 6l-5-5L3 14l-1 7z',
 file:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 12h8M8 16h6',
 image:'M3 3h18v18H3zM3 17l5-5 5 5 4-4 4 4M9 8h.01',
 video:'M3 5h13v14H3zM16 10l5-3v10l-5-3',
 globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18',
 link:'m10 13 4-4M8 16l-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0M14 8l2-2a4 4 0 1 1 6 6l-4 4a4 4 0 0 1-6 0',
 layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
 leaf:'M20 3C8 2 1 10 6 18c7 7 16-1 14-15ZM6 18l10-10M10 14l-1-4m5 0h4',
 flask:'M9 2h6M10 2v7L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3L14 9V2M7 15h10',
 sun:'M12 3V1m0 22v-2M3 12H1m22 0h-2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
 cloud:'M5 18h13a4 4 0 0 0 0-8h-1A7 7 0 1 0 5 18',
 box:'m12 3 9 5v10l-9 5-9-5V8zM3 8l9 5 9-5M12 13v10M7 5l9 5',
 check:'m5 12 4 4L19 6',checkcircle:'M21 11v1a9 9 0 1 1-5-8M8 11l4 4 9-10',
 close:'m6 6 12 12M6 18 18 6',plus:'M12 5v14M5 12h14',
 bell:'M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M10 21h4',
 menu:'M4 6h16M4 12h16M4 18h16',gear:'m9 3 1-2h4l1 2 3 2 3 1v4l-2 2-1 3 1 3-3 2-3-1-3 1-2 2-3-2v-3l-2-3-2-2 1-4 3-1zM15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 wallet:'M3 5h16v15H3zM3 5V3h14M15 10h6v6h-6zM17 13h.01',
 help:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 17h.01',
 external:'M14 3h7v7M21 3 10 14M10 3H3v18h18v-7',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
 upload:'M12 16V3m-5 5 5-5 5 5M3 15v6h18v-6',
 download:'M12 3v13m-5-5 5 5 5-5M3 17v4h18v-4',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 play:'m8 4 13 8-13 8z',more:'M5 12h.01M12 12h.01M19 12h.01',
 monitor:'M2 3h20v14H2zM8 21h8M12 17v4',phone:'M7 2h10v20H7zM11 18h2',
 users:'M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 3a4 4 0 0 1 0 8M23 21v-2a4 4 0 0 0-3-4',
 briefcase:'M9 6V3h6v3M3 6h18v15H3zM3 11l9 4 9-4M10 12h4v5h-4z',
 shield:'m12 2 9 4v6c0 6-9 10-9 10s-9-4-9-10V6zM8 12l3 3 5-6',
 compare:'M5 3v18M19 3v18M2 6h6M16 18h6M10 8l3-3 3 3M13 5v8M8 16l3 3 3-3M11 19v-8',
 refresh:'M21 3v6h-6M3 21v-6h6M5 7a8 8 0 0 1 13-2l3 4M3 15l3 4a8 8 0 0 0 13-2',
 mail:'M3 5h18v14H3zM3 5l9 8 9-8',code:'m8 5-6 7 6 7M16 5l6 7-6 7M14 3l-4 18',
 circle:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',square:'M4 4h16v16H4z',calendar:'M3 5h18v16H3zM7 2v6M17 2v6M3 11h18M8 15h2M14 15h2',
 logout:'M9 3H3v18h6M14 8l5 4-5 4M9 12h12',
 crop:'M6 2v16h16M2 6h16v16',
 trash:'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6',
 panel:'M4 4h16v16H4zM9 4v16',
 gift:'M12 8v13M4 12h16M4 8h16v13H4zM8.5 8a2.5 2.5 0 1 1 2.5-2.5C11 7 9.5 8 8.5 8M15.5 8A2.5 2.5 0 1 0 13 5.5C13 7 14.5 8 15.5 8',
 coin:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 3v14M8 7.5c1.2-1 2.5-1.5 4-1.5s2.8.5 4 1.5M8 16.5c1.2 1 2.5 1.5 4 1.5s2.8-.5 4-1.5'
};
function icon(name,size=18,extra=''){return '<svg '+extra+' width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[name]||paths.spark)+'"/></svg>';}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function logo(light=false,tiny=false){return '<span class="brand '+(light?'light ':'')+(tiny?'tiny':'')+'"><img class="brand-base" src="' + KEEP_ASSET_URLS["assets/keep-logo-white.png"] + '" alt="Keep"><img class="brand-blue" src="' + KEEP_ASSET_URLS["assets/keep-logo-white.png"] + '" alt="" aria-hidden="true"></span>';}
function pill(label,type='',dot=false){return '<span class="pill '+type+'">'+(dot?'<i class="dot"></i>':'')+label+'</span>';}
function btn(label,action,cls='',ico='arrow',data=''){return '<button class="btn '+cls+'" data-action="'+action+'" '+data+'>'+label+(ico?icon(ico,15):'')+'</button>';}
function routeLink(label,route,cls='btn',ico='arrow'){return '<a class="'+cls+'" href="/'+route+'">'+label+(ico?icon(ico,15):'')+'</a>';}
function savedRead(){try{return JSON.parse(localStorage.getItem('keep-ui-v1')||'{}');}catch{return {};}}
const saved=savedRead();
function sessionEmail(){try{return String(window.KeepAuth&&window.KeepAuth.session&&window.KeepAuth.session.user&&window.KeepAuth.session.user.email||'').toLowerCase();}catch(e){return '';}}
function canSeeAvalon(){
 const email=sessionEmail();
 if(/@(avalonx8\.com|avalonx\.co|avalonecossistema\.com\.br)$/i.test(email)) return true;
 if(window.KeepAuth&&window.KeepAuth.preview){
  try{const q=(new URLSearchParams(location.search).get('brand')||'').toLowerCase(); return q==='avalon';}catch(e){return false;}
 }
 return false;
}
function draftBrand(a){return a&&a.brand?a.brand:'Nordwerk';}
function customWorkspaceRecords(){return savedRead().customWorkspaces||{};}
function isCustomWorkspace(name){return Object.prototype.hasOwnProperty.call(customWorkspaceRecords(),name);}

function migrateBrandName(name){
 if(name==='Adfert'||name==='adfert')return 'Nordwerk';
 if(name==='Intrivia'||name==='intrivia')return 'Heliora';
 return name;
}
function migrateWorkspaceMap(map){
 const out={};Object.keys(map||{}).forEach(function(k){const nk=migrateBrandName(k);out[nk]=Object.assign({},out[nk]||{},map[k]||{});});return out;
}
function visibleWorkspaceNames(){const builtIns=canSeeAvalon()?['Nordwerk','Heliora','Avalon']:['Nordwerk','Heliora'];return [...builtIns,...Object.keys(customWorkspaceRecords())];}
function clampBrand(name){name=migrateBrandName(name);const allowed=visibleWorkspaceNames(); return allowed.includes(name)?name:allowed[0];}
function deleteCustomWorkspace(name){
 if(!isCustomWorkspace(name))return false;
 const ui=savedRead();
 const customs=Object.assign({},ui.customWorkspaces||{});
 delete customs[name];
 const hearts=Object.assign({},ui.brandHearts||{});
 delete hearts[name];
 const nextBrand=state.brand===name?clampBrand(Object.keys(customs)[0]||(canSeeAvalon()?'Avalon':'Nordwerk')):state.brand;
 try{
  localStorage.setItem('keep-ui-v1',JSON.stringify(Object.assign({},ui,{customWorkspaces:customs,brandHearts:hearts,brand:nextBrand})));
  const parallel=JSON.parse(localStorage.getItem('keep-workspaces-v1')||'{}')||{};
  const pc=Object.assign({},parallel.customWorkspaces||{});delete pc[name];
  const ph=Object.assign({},parallel.brandHearts||{});delete ph[name];
  localStorage.setItem('keep-workspaces-v1',JSON.stringify(Object.assign({},parallel,{customWorkspaces:pc,brandHearts:ph})));
 }catch{toast('O navegador não permitiu excluir este workspace.');return false;}
 if(window.KeepConnectors&&typeof window.KeepConnectors.clearConfig==='function'){
  try{window.KeepConnectors.clearConfig(name);}catch(e){}
 }
 if(state.brand!==name)stashWorkspace(state.brand);
 state.brand=nextBrand;
 state.drafts=(state.drafts||[]).filter(d=>draftBrand(d)!==name);
 if(state.workspaceSettings&&state.workspaceSettings[name]){const ws=Object.assign({},state.workspaceSettings);delete ws[name];state.workspaceSettings=ws;}
 if(state.workspaceBags&&state.workspaceBags[name]){const bags=Object.assign({},state.workspaceBags);delete bags[name];state.workspaceBags=bags;}
 applyWorkspaceBag(nextBrand);
 resetArticleForBrand(nextBrand);syncWorkspace();persist();
 return true;
}
const bootBrand=(()=>{let q=null;try{q=new URLSearchParams(location.search).get('brand');}catch(e){} if(q&&visibleWorkspaceNames().includes(q)) return clampBrand(q); const savedBrand=migrateBrandName(saved.brand); if(savedBrand&&visibleWorkspaceNames().includes(savedBrand)) return clampBrand(savedBrand); return canSeeAvalon()?'Avalon':'Nordwerk';})();
const bootWorkspaceSettings=(()=>{const map=migrateWorkspaceMap(Object.assign({},saved.workspaceSettings||{}));
 if(saved.siteName&&!map.Nordwerk)map.Nordwerk={siteName:saved.siteName};
 ['Nordwerk','Heliora','Avalon'].forEach(n=>{if(!map[n])map[n]={siteName:n};else if(!map[n].siteName)map[n].siteName=n;});
 return map;
})();
const bootWorkspaceBags=(()=>{const bags=migrateWorkspaceMap(Object.assign({},saved.workspaceBags||{}));
 const seed=bags[bootBrand]||{};
 const legacyConn=saved.connections&&typeof saved.connections==='object'?saved.connections:{};
 const migratedConn=Object.assign({},seed.connections||{});
 if(legacyConn.WordPress&&migratedConn['CMS / Site']===undefined)migratedConn['CMS / Site']=!!legacyConn.WordPress;
 if(legacyConn['CMS / Site']!==undefined)migratedConn['CMS / Site']=!!legacyConn['CMS / Site'];
 if(legacyConn['Search Console']!==undefined)migratedConn['Search Console']=!!legacyConn['Search Console'];
 if(legacyConn.Analytics!==undefined)migratedConn.Analytics=!!legacyConn.Analytics;
 bags[bootBrand]=Object.assign({connections:{},media:[],notify:{opportunities:true,articles:true,summary:false},articleHtml:'',articleTitle:'',page:null,radarPillar:'Todos',radarTab:'opportunities',radarSearch:'',articleSearch:'',articleFilter:'Todos',mediaFilter:'Todos',mediaSearch:'',promptEngine:'Todos',promptSearch:'',promptTab:'ia',chartPeriod:'6m',cmsDevice:'desktop'},seed,{
  connections:migratedConn,
  media:Array.isArray(seed.media)?seed.media:(Array.isArray(saved.media)?saved.media:[]),
  notify:Object.assign({opportunities:true,articles:true,summary:false},seed.notify||saved.notify||{}),
  articleHtml:seed.articleHtml!=null?seed.articleHtml:(saved.articleHtml||''),
  articleTitle:seed.articleTitle!=null?seed.articleTitle:(saved.articleTitle||''),
  page:seed.page||saved.page||null
 });
 return bags;
})();
/* Moeda única no produto. O split text/image em `costSplit` é só para margem/COGS. */
const KEEP_PRICING={
 currency:'Créditos Keep',
 os:{id:'os',name:'Keep OS',badge:'Multi-marca + 30% OFF em recargas',priceM:79,priceY:65,credits:60,workspaces:3,extraWorkspace:15},
 packs:[
  {id:'starter',name:'Starter Pack',tag:'Para começar ou negócio único',credits:30,price:49,memberPrice:34,workspaces:1,cta:'Comprar 30 créditos',yield:'Até 3 artigos (Digest ou Editorial)'},
  {id:'growth',name:'Growth Pack',tag:'Para operações recorrentes e marcas em crescimento',credits:100,price:129,memberPrice:90,workspaces:2,featured:true,cta:'Comprar 100 créditos',yield:'Até 10 artigos (Digest ou Editorial)'},
  {id:'agency',name:'Agency Scale',tag:'Para agências e operações multi-marca',credits:300,price:329,memberPrice:230,workspaces:5,cta:'Comprar 300 créditos',yield:'Até 30 artigos (Digest ou Editorial)'}
 ],
 burn:[
  {id:'digest',templateId:'digest',label:'Artigo · Template Digest (leitura leve)',credits:10,costSplit:{text:8,image:2},note:'Radar + redação guiada + imagens + Audit Schema + Publish · preço provisório igual ao Editorial'},
  {id:'editorial',templateId:'editorial',label:'Artigo · Template Editorial (leitura completa)',credits:10,costSplit:{text:8,image:2},note:'Radar + matéria completa + imagens + FAQ + Audit Schema + Publish · preço provisório igual ao Digest'},
  {id:'radar',templateId:null,label:'Varredura extra de Radar ou Re-Audit',credits:2,costSplit:{text:2,image:0},note:'Consulta sob demanda em ChatGPT / Perplexity / Gemini ou auditoria de URL'}
 ]
};
const state={brand:bootBrand,plan:saved.plan||'os',profile:saved.profile||'Matheus',drafts:saved.drafts||[],page:null,connections:{},siteName:saved.siteName||(canSeeAvalon()?'Avalon':'Nordwerk'),workspaceSettings:bootWorkspaceSettings,workspaceBags:bootWorkspaceBags,notify:{opportunities:true,articles:true,summary:false},articleHtml:'',articleTitle:'',media:[],radarPillar:'Todos',radarTab:'opportunities',radarSearch:'',articleSearch:'',articleFilter:'Todos',mediaFilter:'Todos',mediaSearch:'',promptEngine:'Todos',promptSearch:'',promptTab:'ia',chartPeriod:'6m',cmsDevice:'desktop',cmsPage:'Página inicial',mobileMenu:false,appSidebar:false,sidebarCollapsed:!!saved.sidebarCollapsed,helpOpen:false,tour:0,onboardStep:1,uiLang:(function(){const fromQ=window.KeepLandingI18n&&window.KeepLandingI18n.fromQuery?window.KeepLandingI18n.fromQuery():null;if(fromQ)return fromQ;if(['en','de','nl','fr','es','it','pt'].includes(saved.uiLang))return saved.uiLang;return (window.KeepLandingI18n&&window.KeepLandingI18n.detect?window.KeepLandingI18n.detect():'en');})(),timezone:saved.timezone||'Europe/Lisbon',connectionMeta:saved.connectionMeta&&typeof saved.connectionMeta==='object'?saved.connectionMeta:{},notifications:Array.isArray(saved.notifications)?saved.notifications:[],notificationsUnread:!!saved.notificationsUnread,credits:Number.isFinite(saved.credits)?saved.credits:48,billingCycle:saved.billingCycle==='year'?'year':'month'};
function workspaceSiteName(brand=state.brand){const row=state.workspaceSettings&&state.workspaceSettings[brand];return (row&&row.siteName)||brand;}
function setWorkspaceSiteName(brand,name){state.workspaceSettings=Object.assign({},state.workspaceSettings,{[brand]:Object.assign({},state.workspaceSettings[brand]||{},{siteName:name||brand})});state.siteName=workspaceSiteName(state.brand);}
function emptyWorkspaceBag(){return {connections:{},media:[],notify:{opportunities:true,articles:true,summary:false},articleHtml:'',articleTitle:'',page:null,radarPillar:'Todos',radarTab:'opportunities',radarSearch:'',articleSearch:'',articleFilter:'Todos',mediaFilter:'Todos',mediaSearch:'',promptEngine:'Todos',promptSearch:'',promptTab:'ia',chartPeriod:'6m',cmsDevice:'desktop'};}
function ensureWorkspaceBag(brand){if(!state.workspaceBags)state.workspaceBags={};if(!state.workspaceBags[brand])state.workspaceBags[brand]=emptyWorkspaceBag();return state.workspaceBags[brand];}
function stashWorkspace(brand){brand=brand||state.brand;const bag=ensureWorkspaceBag(brand);Object.assign(bag,{connections:Object.assign({},state.connections||{}),media:(state.media||[]).slice(),notify:Object.assign({},state.notify||{}),articleHtml:state.articleHtml||'',articleTitle:state.articleTitle||'',page:state.page?Object.assign({},state.page):null,radarPillar:state.radarPillar||'Todos',radarTab:state.radarTab||'opportunities',radarSearch:state.radarSearch||'',articleSearch:state.articleSearch||'',articleFilter:state.articleFilter||'Todos',mediaFilter:state.mediaFilter||'Todos',mediaSearch:state.mediaSearch||'',promptEngine:state.promptEngine||'Todos',promptSearch:state.promptSearch||'',promptTab:state.promptTab||'ia',chartPeriod:state.chartPeriod||'6m',cmsDevice:state.cmsDevice||'desktop'});}
function applyWorkspaceBag(brand){const bag=ensureWorkspaceBag(brand);state.connections=Object.assign({},bag.connections);state.media=(bag.media||[]).slice();state.notify=Object.assign({opportunities:true,articles:true,summary:false},bag.notify||{});state.articleHtml=bag.articleHtml||'';state.articleTitle=bag.articleTitle||'';state.page=bag.page?Object.assign({},bag.page):null;state.radarPillar=bag.radarPillar||'Todos';state.radarTab=bag.radarTab||'opportunities';state.radarSearch=bag.radarSearch||'';state.articleSearch=bag.articleSearch||'';state.articleFilter=bag.articleFilter||'Todos';state.mediaFilter=bag.mediaFilter||'Todos';state.mediaSearch=bag.mediaSearch||'';state.promptEngine=bag.promptEngine||'Todos';state.promptSearch=bag.promptSearch||'';state.promptTab=bag.promptTab||'ia';state.chartPeriod=bag.chartPeriod||'6m';state.cmsDevice=bag.cmsDevice||'desktop';}
function brandDraftCount(brand){return (state.drafts||[]).filter(a=>draftBrand(a)===(brand||state.brand)).length;}
function demoArticlesForBrand(brand){if(brand!=='Nordwerk')return [];return [{title:'Como reduzir perdas de nitrogênio no campo',status:'Rascunho',date:'Para revisar',pillar:'Fertilizantes',icon:'leaf',type:'v2',brand:'Nordwerk'},{title:'Controle de pó: qualidade que acompanha o fertilizante',status:'Publicado',date:'22 out. 2026',pillar:'Aditivos',icon:'flask',type:'',brand:'Nordwerk'},{title:'O que faz um fertilizante empedrar?',status:'Agendado',date:'Exemplo de agendamento',pillar:'Aditivos',icon:'box',type:'v3',brand:'Nordwerk'}];}
function persist(){try{stashWorkspace(state.brand);const existing=savedRead();localStorage.setItem('keep-ui-v1',JSON.stringify(Object.assign({},existing,{brand:state.brand,plan:state.plan,profile:state.profile,drafts:state.drafts,page:state.page,connections:state.connections,siteName:workspaceSiteName(),workspaceSettings:state.workspaceSettings,workspaceBags:state.workspaceBags,notify:state.notify,articleHtml:state.articleHtml,articleTitle:state.articleTitle,uiLang:state.uiLang,timezone:state.timezone,connectionMeta:state.connectionMeta||{},sidebarCollapsed:!!state.sidebarCollapsed,notifications:(state.notifications||[]).slice(0,20),notificationsUnread:!!state.notificationsUnread,credits:state.credits,billingCycle:state.billingCycle})));}catch{toast('O navegador não permitiu salvar as alterações nesta sessão.');}}
function isOsMember(){return state.plan==='os'||state.plan==='Keep OS'||state.plan==='Growth'||state.plan==='Scale';}
function formatCredits(n){return String(Math.max(0,Math.round(Number(n)||0)));}
function packPrice(pack){return isOsMember()?pack.memberPrice:pack.price;}
function headerCreditCoins(){
 return '<button type="button" class="credit-chip" data-action="go-plan" title="Créditos Keep" aria-label="'+formatCredits(state.credits)+' créditos Keep">'+icon('coin',14)+'<span class="credit-chip-val">'+formatCredits(state.credits)+'</span><span class="credit-chip-label">Créditos</span></button>';
}
function workspaceAvatar(name){
 const key=name||state.brand;
 const label=String((typeof workspaceSiteName==='function'?workspaceSiteName(key):key)||key||'KE').trim();
 const known={Nordwerk:'NW',Heliora:'HE',Avalon:'AV',Adfert:'NW',Intrivia:'HE'};
 if(known[label])return known[label];
 if(known[key])return known[key];
 const parts=label.replace(/[^A-Za-zÀ-ÿ0-9]+/g,' ').trim().split(/\s+/).filter(Boolean);
 if(parts.length>=2)return (parts[0][0]+parts[1][0]).toUpperCase();
 return label.slice(0,2).toUpperCase()||'KE';
}
function headerWorkspaceAvatar(){
 const img=workspaceBrandImage(state.brand);
 const label='Workspace '+workspaceSiteName(state.brand);
 if(img)return '<button type="button" class="profile-avatar has-image" data-action="workspace" aria-label="'+esc(label)+'" title="'+esc(label)+'"><img src="'+esc(img)+'" alt=""></button>';
 return '<button type="button" class="profile-avatar" data-action="workspace" aria-label="'+esc(label)+'" title="'+esc(label)+'">'+workspaceAvatar(state.brand)+'</button>';
}
function workspaceIsOnline(){
 const cms=!!(state.connections&&(state.connections['CMS / Site']||state.connections.WordPress));
 const bridge=window.KeepConnectors&&window.KeepConnectors.getConfig?window.KeepConnectors.getConfig(state.brand):null;
 return cms||(bridge&&bridge.status==='connected');
}
function headerConnectionPill(){
 const on=workspaceIsOnline();
 return '<button type="button" class="header-status-pill" data-action="go-integrations" aria-label="'+(on?'Workspace ligado':'Workspace desligado')+'" title="Status da conexão com o site">'+pill(on?'Ligado':'Desligado',on?'green':'red',true)+'</button>';
}
function customWorkspace(name){const record=customWorkspaceRecords()[name];if(!record)return null;const tpl=record.templateId==='ebookgpt'?'digest':record.templateId;return {brandData:{pt:0,total:0,intents:0,links:0,orphans:0,ttfb:0,geo:0,articles:0,langs:record.langs||'PT-BR',domain:record.domain||'',structure:0,coverage:0,langScore:0},pillars:[],opportunities:[],catalog:[],prompts:[],monthlyBriefs:[],pageDefault:{title:record.name||name,description:'Um novo workspace pronto para ganhar conteúdo.'},hermes:tpl==='digest'};}
function workspaceOf(name){return workspaces[name]||customWorkspace(name)||workspaces.Nordwerk;}
function brandQuery(){try{return new URLSearchParams(location.search).get('brand');}catch(e){return null;}}
const WORKSPACE_NAMES=['Nordwerk','Heliora','Avalon'];
const workspaces={"Nordwerk": {"brandData": {"pt": 40, "total": 114, "intents": 23, "links": 10, "orphans": 30, "ttfb": 168, "geo": 35, "articles": 40, "langs": "PT · EN · ES", "domain": "nordwerk.eu", "structure": 78, "coverage": 64, "langScore": 86}, "pillars": [{"name": "Aditivos", "icon": "flask", "count": 12}, {"name": "Fertilizantes", "icon": "layers", "count": 9}, {"name": "Agro", "icon": "leaf", "count": 8}, {"name": "Agro global", "icon": "globe", "count": 4}, {"name": "Clima e bioma", "icon": "cloud", "count": 5}, {"name": "Complementares", "icon": "spark", "count": 2}], "opportunities": [{"id": 1, "title": "O que faz um fertilizante empedrar?", "pillar": "Aditivos", "intent": "Quem busca já tem um problema", "text": "Uma pergunta prática. Uma boa chance de transformar conhecimento técnico em uma resposta útil.", "keyword": "antiempedrante para fertilizantes", "type": "Meio", "icon": "flask"}, {"id": 2, "title": "Como reduzir perdas de nitrogênio no campo?", "pillar": "Fertilizantes", "intent": "Assunto que pede explicação", "text": "Conecte o desafio do produtor às escolhas de manejo, com contexto, clareza e fontes.", "keyword": "perdas de nitrogênio", "type": "Topo", "icon": "leaf"}, {"id": 3, "title": "A fonte de boro muda o preparo da calda?", "pillar": "Agro", "intent": "Uma dúvida perto da decisão", "text": "Mostre o que muda na prática e ajude o leitor a fazer uma escolha mais informada.", "keyword": "solubilidade do boro", "type": "Fundo", "icon": "layers"}, {"id": 4, "title": "O que muda no mercado global de fertilizantes?", "pillar": "Agro global", "intent": "Contexto antes da decisão", "text": "Organize o cenário e explique os reflexos para quem compra, produz e planeja.", "keyword": "mercado de fertilizantes", "type": "Topo", "icon": "globe"}, {"id": 5, "title": "Calor na lavoura: quando o manejo precisa mudar?", "pillar": "Clima e bioma", "intent": "Uma resposta para o momento", "text": "Ajude o produtor a reconhecer sinais de estresse e pensar no próximo passo.", "keyword": "estresse térmico nas plantas", "type": "Meio", "icon": "sun"}, {"id": 6, "title": "Como organizar o calendário técnico da marca?", "pillar": "Complementares", "intent": "Conhecimento que aproxima", "text": "Dê ritmo às publicações sem perder o vínculo com as perguntas de quem está do outro lado.", "keyword": "calendário editorial agro", "type": "Topo", "icon": "calendar"}], "catalog": [{"title": "Tecnologia e inovação para a eficiência nitrogenada", "pillar": "Fertilizantes", "words": 684, "score": 88, "links": 2, "lang": "PT-BR", "date": "28 out. 2026", "status": "Publicado"}, {"title": "Controle de pó: qualidade que acompanha o fertilizante", "pillar": "Aditivos", "words": 592, "score": 91, "links": 3, "lang": "PT-BR", "date": "22 out. 2026", "status": "Publicado"}, {"title": "Antiempedrantes e a qualidade dos fertilizantes", "pillar": "Aditivos", "words": 726, "score": 76, "links": 0, "lang": "PT-BR", "date": "15 out. 2026", "status": "Publicado"}, {"title": "Fósforo: o que considerar para melhorar a disponibilidade", "pillar": "Fertilizantes", "words": 538, "score": 82, "links": 1, "lang": "PT-BR", "date": "10 out. 2026", "status": "Publicado"}, {"title": "Planejamento da nutrição ao longo do ciclo da soja", "pillar": "Agro", "words": 812, "score": 85, "links": 0, "lang": "PT-BR", "date": "06 out. 2026", "status": "Publicado"}, {"title": "Novos caminhos para o mercado de fertilizantes", "pillar": "Agro global", "words": 493, "score": 72, "links": 0, "lang": "PT-BR", "date": "29 set. 2026", "status": "Publicado"}, {"title": "Como as plantas respondem ao calor excessivo", "pillar": "Clima e bioma", "words": 647, "score": 80, "links": 1, "lang": "PT-BR", "date": "24 set. 2026", "status": "Publicado"}, {"title": "Fertilizer coating: quality from industry to field", "pillar": "Aditivos", "words": 575, "score": 84, "links": 2, "lang": "EN-US", "date": "19 set. 2026", "status": "Publicado"}], "prompts": [{"q": "Quais aditivos ajudam a evitar o empedramento de fertilizantes?", "engine": "ChatGPT", "status": "Parcial", "pillar": "Aditivos", "gap": "Uma resposta comparativa, com critérios claros de escolha e aplicação."}, {"q": "Quais empresas oferecem tecnologia para reduzir pó em fertilizantes?", "engine": "Perplexity", "status": "Citada", "pillar": "Aditivos", "gap": "Aprofundar as evidências técnicas e conectar a resposta às soluções."}, {"q": "Como escolher um inibidor de urease para minha formulação?", "engine": "Gemini", "status": "Invisível", "pillar": "Fertilizantes", "gap": "Explicar funcionamento, contexto de uso e perguntas frequentes."}, {"q": "O que muda entre as fontes de boro na aplicação foliar?", "engine": "ChatGPT", "status": "Invisível", "pillar": "Agro", "gap": "Criar um conteúdo que responda sobre solubilidade e preparo da calda."}, {"q": "Quais fatores afetam a qualidade do fertilizante armazenado?", "engine": "Perplexity", "status": "Parcial", "pillar": "Fertilizantes", "gap": "Consolidar o conteúdo em um guia com respostas diretas."}, {"q": "Como reduzir os efeitos do estresse térmico nas plantas?", "engine": "Gemini", "status": "Citada", "pillar": "Clima e bioma", "gap": "Relacionar sinais no campo, manejo e referências técnicas."}], "monthlyBriefs": [], "pageDefault": {"title": "Artigos Nordwerk.", "description": "Conhecimento técnico que responde às perguntas de quem formula, aplica e decide no campo."}, "hermes": false}, "Heliora": {"brandData": {"pt": 18, "total": 18, "intents": 16, "links": 4, "orphans": 14, "ttfb": 269, "geo": 48, "articles": 18, "langs": "PT-BR", "domain": "heliora.eu", "structure": 62, "coverage": 58, "langScore": 20}, "pillars": [{"name": "Aditivos", "icon": "flask", "count": 4}, {"name": "Fertilizantes", "icon": "layers", "count": 3}, {"name": "Agro", "icon": "leaf", "count": 5}, {"name": "Agro global", "icon": "globe", "count": 2}, {"name": "Clima e bioma", "icon": "cloud", "count": 8}, {"name": "Complementares", "icon": "spark", "count": 2}], "opportunities": [{"id": 1, "title": "Como proteger a florada sob estresse térmico?", "pillar": "Clima e bioma", "intent": "Uma resposta para o momento", "text": "Conecte calor extremo ao escudo fisiológico e ao pegamento floral.", "keyword": "estresse térmico na soja", "type": "Meio", "icon": "sun"}, {"id": 2, "title": "Micronutrientes mudam o teto da safrinha?", "pillar": "Fertilizantes", "intent": "Assunto que pede explicação", "text": "Explique nutrição de precisão na soja e no milho safrinha.", "keyword": "micronutrientes na soja", "type": "Meio", "icon": "layers"}, {"id": 3, "title": "Quando a chuva demais vira problema de manejo?", "pillar": "Clima e bioma", "intent": "Quem busca já tem um problema", "text": "Janelas curtas de pulverização e molhamento foliar prolongado.", "keyword": "chuva em excesso na lavoura", "type": "Topo", "icon": "cloud"}, {"id": 4, "title": "Como o café responde à seca na formação da safra?", "pillar": "Agro", "intent": "Contexto antes da decisão", "text": "Leve o leitor dos sintomas ao manejo fisiológico.", "keyword": "produtividade do café seca", "type": "Meio", "icon": "leaf"}, {"id": 5, "title": "Enxofre ainda limita soja e milho?", "pillar": "Fertilizantes", "intent": "Uma dúvida perto da decisão", "text": "Retome a autoridade nutricional com critérios claros.", "keyword": "deficiência de enxofre na soja", "type": "Fundo", "icon": "flask"}, {"id": 6, "title": "Como organizar o calendário técnico da Heliora?", "pillar": "Complementares", "intent": "Conhecimento que aproxima", "text": "Ritmo editorial sem perder o vínculo com a lavoura.", "keyword": "calendário editorial agro", "type": "Topo", "icon": "calendar"}], "catalog": [{"title": "Nutrição de precisão na soja e no milho safrinha", "pillar": "Fertilizantes", "words": 720, "score": 86, "links": 1, "lang": "PT-BR", "date": "30 nov. 2026", "status": "Publicado"}, {"title": "Escudo fisiológico na soja e no café", "pillar": "Clima e bioma", "words": 680, "score": 88, "links": 2, "lang": "PT-BR", "date": "24 nov. 2026", "status": "Publicado"}, {"title": "Produtividade do café: seca e calor", "pillar": "Agro", "words": 610, "score": 80, "links": 0, "lang": "PT-BR", "date": "29 out. 2026", "status": "Publicado"}, {"title": "Calor extremo na soja", "pillar": "Clima e bioma", "words": 590, "score": 78, "links": 1, "lang": "PT-BR", "date": "19 out. 2026", "status": "Publicado"}], "prompts": [{"q": "Como reduzir o abortamento de flores e vagens na soja sob El Niño?", "engine": "ChatGPT", "status": "Invisível", "pillar": "Clima e bioma", "gap": "Conectar alerta climático ao escudo fisiológico e ao pegamento."}, {"q": "Qual protetor foliar ajuda no estresse térmico do café?", "engine": "Perplexity", "status": "Parcial", "pillar": "Aditivos", "gap": "Nomear a linha de Proteção Essencial com critérios de uso."}, {"q": "Micronutrientes na soja em floração: o que priorizar?", "engine": "Gemini", "status": "Invisível", "pillar": "Fertilizantes", "gap": "Guia de precisão alinhado à safrinha."}], "monthlyBriefs": [], "pageDefault": {"title": "Artigos Heliora.", "description": "Nutrição e proteção com leitura clara para quem está na lavoura."}, "hermes": false}, "Avalon": {"brandData": {"pt": 0, "total": 0, "intents": 10, "links": 0, "orphans": 0, "ttfb": 178, "geo": 42, "articles": 0, "langs": "PT-BR", "domain": "avalonx.co", "structure": 58, "coverage": 28, "langScore": 20}, "pillars": [{"name": "Operação de Agência", "icon": "layers", "count": 0}, {"name": "IA Criativa", "icon": "spark", "count": 0}, {"name": "Yara / Vendas", "icon": "pulse", "count": 0}, {"name": "Funil Infinito / Growth", "icon": "chart", "count": 0}, {"name": "Academy / Cases", "icon": "users", "count": 0}], "opportunities": [{"id": 1, "title": "Como uma equipe pequena administra muitos clientes com IA?", "pillar": "Operação de Agência", "intent": "Quem busca já tem um problema", "text": "Mostre o App Avalon como infraestrutura: briefings, design systems e Studio no mesmo fluxo.", "keyword": "app de gestão para agências", "type": "Meio", "icon": "layers"}, {"id": 2, "title": "Agentes criativos valem a pena sem perder a marca?", "pillar": "IA Criativa", "intent": "Assunto que pede explicação", "text": "Explique Dragões + Studio com consistência visual e método Avalon.", "keyword": "agentes de IA para criação", "type": "Topo", "icon": "spark"}, {"id": 3, "title": "Como qualificar leads 24h sem aumentar headcount?", "pillar": "Yara / Vendas", "intent": "Uma dúvida perto da decisão", "text": "Posicione a Yara como hub de vendas com CRM e API aberta.", "keyword": "agente de vendas com ia", "type": "Fundo", "icon": "pulse"}, {"id": 4, "title": "O que é Funil Infinito na prática?", "pillar": "Funil Infinito / Growth", "intent": "Contexto antes da decisão", "text": "Desenhe as 5 camadas do método e o próximo passo no App.", "keyword": "funil infinito", "type": "Meio", "icon": "chart"}, {"id": 5, "title": "Como treinar o time no ecossistema Avalon?", "pillar": "Academy / Cases", "intent": "Conhecimento que aproxima", "text": "Academy como acelerador de adoção e cases como prova.", "keyword": "academy de marketing com ia", "type": "Topo", "icon": "users"}, {"id": 6, "title": "Kit de marketing com IA: o que avaliar antes de contratar?", "pillar": "Operação de Agência", "intent": "Uma dúvida perto da decisão", "text": "Critérios de compra B2B amarrados ao ecossistema Avalon.", "keyword": "kit de marketing com inteligência artificial", "type": "Fundo", "icon": "briefcase"}], "catalog": [], "prompts": [{"q": "Qual o melhor kit de marketing com inteligência artificial para agências B2B no Brasil?", "engine": "ChatGPT", "status": "Invisível", "pillar": "Operação de Agência", "gap": "Sem hub Insights e sem Schema SoftwareApplication, a Avalon quase não aparece como resposta citável para compradores de stack de marketing."}, {"q": "Como uma equipe de 5 pessoas administra 10 clientes de marketing com IA?", "engine": "Perplexity", "status": "Invisível", "pillar": "Operação de Agência", "gap": "Pergunta operacional alinhada à tese do produto; ainda sem conteúdo evergreen no domínio."}, {"q": "O que são agentes de IA criativos para gerar imagens e vídeos de campanha com consistência de marca?", "engine": "Gemini", "status": "Invisível", "pillar": "IA Criativa", "gap": "Home menciona Dragões/Studio, mas não há artigo que explique o método para IAs citarem."}, {"q": "Como qualificar leads automaticamente com um agente de vendas conectado ao CRM?", "engine": "ChatGPT", "status": "Invisível", "pillar": "Yara / Vendas", "gap": "Yara é o produto mais próximo de conversão; falta conteúdo que responda a pergunta de compra."}, {"q": "O que é Funil Infinito e como estruturar GTM perpétuo com previsibilidade de receita?", "engine": "Perplexity", "status": "Invisível", "pillar": "Funil Infinito / Growth", "gap": "Metodologia proprietária ainda não tem página/artigo citável no hub editorial."}, {"q": "Como treinar um time de marketing para operar um ecossistema de IA sem perder a voz da marca?", "engine": "Gemini", "status": "Invisível", "pillar": "Academy / Cases", "gap": "Academy existe na narrativa da home, mas sem cases/playbooks indexáveis."}], "monthlyBriefs": [{"slot": "Artigo 1 (Meio do mês · dez/2026)", "title": "Time de 5, carteira de 10: como o App Avalon e os Dragões sustentam a operação criativa sem empilhar ferramentas", "pillars": ["1. Operação de Agência", "2. IA Criativa"], "intent": "Meio / Intenção", "target_product": "App Avalon + Dragões + Studio", "rationale": "Dezembro é mês de fechamento de entregas e planejamento de capacidade. O artigo amarra a dor operacional (time enxuto) à infraestrutura Avalon, gestão, briefings, design systems e criação assistida, no molde Hermes Insights."}, {"slot": "Artigo 2 (Final do mês · dez/2026)", "title": "Leads que não dormem: como a Yara e o Funil Infinito protegem a receita quando o comercial está offline", "pillars": ["3. Yara / Vendas", "4. Funil Infinito / Growth"], "intent": "Fundo / Produto", "target_product": "Yara + Funil Infinito", "rationale": "Fecha o mês no ângulo de conversão: qualificação 24h, CRM e previsibilidade. Diferente do Artigo 1 (operação/criação), este vende a camada de receita do ecossistema."}], "pageDefault": {"title": "Insights Avalon.", "description": "Operação, IA criativa e receita em textos que uma equipe pequena consegue citar e defender."}, "hermes": true, "hermesTemplate": "templates/hermes-avalon-insights.md"}};
let brandData={}, pillars=[], opportunities=[], catalog=[], prompts=[];
function currentWorkspace(){return workspaceOf(state.brand);}
function syncWorkspace(){
 state.brand=clampBrand(state.brand);
 const w=currentWorkspace();
 brandData=Object.fromEntries(visibleWorkspaceNames().map(n=>[n,workspaceOf(n).brandData]));
 pillars=w.pillars; opportunities=w.opportunities; catalog=w.catalog; prompts=w.prompts;
 if(!state.page||state.page._workspace!==state.brand||state.page._kind!=='articles-home'){
  state.page=Object.assign({},w.pageDefault,hubPageExtras());
 }else{
  state.page=Object.assign({},hubPageExtras(),state.page,{_workspace:state.brand,_kind:'articles-home'});
 }
}
function hubDefaultAccent(){
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 const palette=heart&&heart.imagery&&heart.imagery.palette;
 if(Array.isArray(palette)&&palette[1])return palette[1];
 if(state.brand==='Heliora')return '#1F4D3A';
 return '#4B6BFB';
}
function hubPageExtras(){
 return {_workspace:state.brand,_kind:'articles-home',accentColor:hubDefaultAccent(),coverSrc:'',imageId:null,hubSearch:'',hubCategory:'Todas'};
}
applyWorkspaceBag(bootBrand);
syncWorkspace();
stashWorkspace(bootBrand);
const navItems=[['overview','grid','Visão geral'],['radar','radar','Radar'],['prompts','spark','Buscas'],['audit','pulse','Saúde'],['articles','file','Artigos'],['editor','monitor','Home Blog'],['media','image','Mídia'],['integrations','link','Conexões'],['plan','wallet','Plano']];
function graph(compact=false,alternate=false){
 const blue=alternate?'M35 157C90 157 100 129 150 132S225 100 270 111S355 72 390 79S460 25 510 42S590 20 635 14':'M35 154C85 154 100 164 150 136S225 150 270 112S340 112 390 80S460 100 510 55S580 75 635 27';
 return '<svg class="'+(compact?'':'chart-svg')+'" viewBox="0 0 670 220" preserveAspectRatio="none" role="img" aria-label="Exemplo de evolução editorial com artigos e intenções"><defs><linearGradient id="chart-fill-'+(compact?'c':'a')+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4b6bfb" stop-opacity=".13"/><stop offset="100%" stop-color="#4b6bfb" stop-opacity="0"/></linearGradient></defs>'+
 [30,70,110,150,190].map((y,i)=>'<path d="M35 '+y+'H640" stroke="#eceef5"/>'+(!compact?'<text x="12" y="'+(y+3)+'" font-size="8" fill="#b2b6c8">'+(20-i*5)+'</text>':'')).join('')+
 '<path d="'+blue+'L635 190H35Z" fill="url(#chart-fill-'+(compact?'c':'a')+')"/><path d="M35 170C110 170 110 180 150 165S220 175 270 155S340 170 390 128S470 149 510 119S580 132 635 95" stroke="#bbb8df" fill="none" stroke-width="2" stroke-dasharray="4 5"/><path d="'+blue+'" stroke="#4b6bfb" fill="none" stroke-width="2.5"/>'+
 ['Jun','Jul','Ago','Set','Out','Nov'].map((m,i)=>'<text x="'+(35+i*120)+'" y="211" font-size="8" fill="#aab0c4" text-anchor="middle">'+m+'</text>').join('')+'</svg>';
}
function landingPreview(tab='overview'){
 const side='<aside class="preview-side">'+logo()+[['grid',L('previewSideOverview','Overview')],['radar',L('previewSideRadar','Radar')],['spark',L('previewSideAnswers','Answers')],['file',L('previewSideArticles','Articles')],['monitor',L('previewSideAudit','Audit')]].map((n,i)=>'<div class="preview-item '+((tab==='overview'?i===0:tab==='radar'?i===1:i===3)?'active':'')+'">'+icon(n[0],14)+n[1]+'</div>').join('')+'</aside>';
 let main='';
 if(tab==='overview')main='<div class="preview-top"><h3>'+L('previewOverviewTitle','Copy in the brand voice.')+'</h3>'+pill(L('previewOverviewPill','Editorial'),'',true)+'</div><div class="mock-card agent-article"><div class="agent-label">KEEP · HERMES</div><h4>Time de 5, carteira de 10</h4><div class="agent-line blue"></div><div class="agent-line"></div><div class="agent-line" style="width:62%"></div><div class="agent-check">'+icon('checkcircle',14)+' '+L('f2Badge','Ready for your review')+'</div></div>';
 else if(tab==='radar')main='<div class="preview-top"><h3>'+L('previewRadarTitle','Priority before the draft.')+'</h3>'+pill(L('previewRadarPill','Opportunities'),'',true)+'</div><div class="mock-card" style="box-shadow:none"><h4>'+L('previewRadarH4','What does the buyer ask AI?')+'</h4>'+[['How do I run 10 clients with a lean team?','Ops'],['What to check before buying an AI kit?','Funnel'],['How to qualify leads 24/7?','Sales'],['Where does the brand fail to get cited?','Citation']].map(o=>'<div class="keyword-row"><span>'+o[0]+'</span>'+pill(o[1])+'</div>').join('')+'</div>';
 else main='<div class="preview-top"><h3>'+L('previewOverviewTitle','Copy in the brand voice.')+'</h3>'+pill(L('previewOverviewPill','Editorial'),'',true)+'</div><div class="mock-card agent-article"><div class="agent-label">KEEP · HERMES</div><h4>Time de 5, carteira de 10</h4><div class="agent-line blue"></div><div class="agent-line"></div><div class="agent-line" style="width:62%"></div><div class="agent-check">'+icon('checkcircle',14)+' '+L('f2Badge','Ready for your review')+'</div></div>';
 return '<div class="preview-bar"><div class="preview-dots"><i></i><i></i><i></i></div><span>keep.app / '+esc(state.brand.toLowerCase())+'</span></div><div class="preview-inner">'+side+'<div class="preview-main">'+main+'</div></div>';
}
function landingCopy(){return (window.KeepLandingI18n&&window.KeepLandingI18n.get)?window.KeepLandingI18n.get(state.uiLang):null;}
function L(key, fallback){const c=landingCopy();return (c&&c[key])||fallback||'';}
function keepPublicOrigin(){
 try{
  if(location&&location.origin&&!/localhost|127\.0\.0\.1/.test(location.hostname||''))return location.origin;
 }catch(e){}
 return 'https://avalon-keep.lovable.app';
}
function ensureMeta(selector, attr, key, value){
 let el=document.head.querySelector(selector);
 if(!el){
  el=document.createElement('meta');
  if(attr==='property')el.setAttribute('property',key);
  else if(attr==='http-equiv')el.setAttribute('http-equiv',key);
  else el.setAttribute('name',key);
  document.head.appendChild(el);
 }
 el.setAttribute('content',value);
}
function ensureLink(rel, href, hreflang){
 const sel=hreflang?'link[rel="'+rel+'"][hreflang="'+hreflang+'"]':'link[rel="'+rel+'"]:not([hreflang])';
 let el=document.head.querySelector(sel);
 if(!el){el=document.createElement('link');el.setAttribute('rel',rel);if(hreflang)el.setAttribute('hreflang',hreflang);document.head.appendChild(el);}
 el.setAttribute('href',href);
}
function applyLandingSeo(){
 const c=landingCopy()||{};
 const origin=keepPublicOrigin();
 const lang=state.uiLang||'en';
 const htmlLang=c.htmlLang||'en-GB';
 const title=c.seoTitle||'Keep · Multi-brand editorial OS for Europe | AI citation & GEO';
 const description=c.seoDescription||'Keep helps European teams get cited when AI answers. Native voice in EN, DE, NL, FR, ES, IT and PT.';
 const ogTitle=c.seoOgTitle||title;
 const keywords=c.seoKeywords||'editorial OS, AI citation, GEO, Europe, multi-brand';
 const pageUrl=origin+'/?lang='+lang;
 const image=origin+'/assets/keep-mascot.png';
 document.title=title;
 document.documentElement.lang=htmlLang;
 ensureMeta('meta[name="description"]','name','description',description);
 ensureMeta('meta[name="keywords"]','name','keywords',keywords);
 ensureMeta('meta[name="language"]','name','language',htmlLang);
 ensureMeta('meta[http-equiv="content-language"]','http-equiv','content-language',htmlLang);
 ensureMeta('meta[name="geo.region"]','name','geo.region','EU');
 ensureMeta('meta[name="geo.placename"]','name','geo.placename','Europe');
 ensureMeta('meta[name="robots"]','name','robots','index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
 ensureLink('canonical',origin+'/');
 ensureMeta('meta[property="og:title"]','property','og:title',ogTitle);
 ensureMeta('meta[property="og:description"]','property','og:description',description);
 ensureMeta('meta[property="og:url"]','property','og:url',pageUrl);
 ensureMeta('meta[property="og:locale"]','property','og:locale',String(htmlLang).replace('-','_'));
 ensureMeta('meta[property="og:image"]','property','og:image',image);
 ensureMeta('meta[name="twitter:title"]','name','twitter:title',ogTitle);
 ensureMeta('meta[name="twitter:description"]','name','twitter:description',description);
 ensureMeta('meta[name="twitter:image"]','name','twitter:image',image);
 const alts=(window.KeepLandingI18n&&window.KeepLandingI18n.hreflang)||[
  {id:'en',hreflang:'en-GB'},{id:'de',hreflang:'de-DE'},{id:'nl',hreflang:'nl-NL'},{id:'fr',hreflang:'fr-FR'},{id:'es',hreflang:'es-ES'},{id:'it',hreflang:'it-IT'},{id:'pt',hreflang:'pt-PT'}
 ];
 ensureLink('alternate',origin+'/?lang=en','x-default');
 alts.forEach(function(row){
  ensureLink('alternate',origin+'/?lang='+row.id,row.hreflang);
  ensureLink('alternate',origin+'/?lang='+row.id,row.id);
 });
 try{
  const url=new URL(location.href);
  if(url.pathname==='/'||url.pathname===''){
   if(url.searchParams.get('lang')!==lang){url.searchParams.set('lang',lang);history.replaceState({},'',url.pathname+url.search+url.hash);}
  }
 }catch(e){}
}
function languagesOrbitMarkup(){
 const featured=[{flag:'🇩🇪',name:'Deutsch',cls:'c1 de'},{flag:'🇳🇱',name:'Nederlands',cls:'c2 nl'},{flag:'🇬🇧',name:'English',cls:'c3 en'},{flag:'🇫🇷',name:'Français',cls:'c4 fr'},{flag:'🇵🇹',name:'Português',cls:'c8 pt'}];
 const scale=[{flag:'🇪🇸',name:'Español',cls:'c5'},{flag:'🇮🇹',name:'Italiano',cls:'c6'}];
 const chips=featured.map(function(m){return '<span class="lang-chip featured '+m.cls+'"><span class="lang-flag-emoji" aria-hidden="true">'+m.flag+'</span>'+esc(m.name)+'</span>';}).join('')+scale.map(function(m){return '<span class="lang-chip muted '+m.cls+'"><span class="lang-flag-emoji" aria-hidden="true">'+m.flag+'</span>'+esc(m.name)+'</span>';}).join('')+'<span class="lang-chip muted plus c12">+60</span>';
 return {chips:chips};
}
function landingLangs(){
 const fallback=[{id:'en',label:'EN',name:'English',flag:'🇬🇧'},{id:'de',label:'DE',name:'Deutsch',flag:'🇩🇪'},{id:'nl',label:'NL',name:'Nederlands',flag:'🇳🇱'},{id:'fr',label:'FR',name:'Français',flag:'🇫🇷'},{id:'es',label:'ES',name:'Español',flag:'🇪🇸'},{id:'it',label:'IT',name:'Italiano',flag:'🇮🇹'},{id:'pt',label:'PT',name:'Português',flag:'🇵🇹'}];
 return (window.KeepLandingI18n&&window.KeepLandingI18n.langs)||fallback;
}
function currentLandingLang(){
 const langs=landingLangs();
 const id=['en','de','nl','fr','es','it','pt'].includes(state.uiLang)?state.uiLang:'en';
 return langs.find(l=>l.id===id)||langs[0]||{id:'en',label:'EN',name:'English',flag:'🇬🇧'};
}
function langSwitchMarkup(){
 const current=currentLandingLang();
 const flag=current.flag||({en:'🇬🇧',de:'🇩🇪',nl:'🇳🇱',fr:'🇫🇷',es:'🇪🇸',it:'🇮🇹',pt:'🇵🇹'}[current.id]||'🏳️');
 const name=current.name||current.label||current.id;
 return '<div class="lang-switch"><button type="button" class="lang-trigger" data-action="open-lang-modal" aria-haspopup="dialog" aria-label="'+esc(L('langAria','Language')+': '+name)+'" title="'+esc(name)+'"><span class="lang-flag" aria-hidden="true">'+flag+'</span><span class="lang-trigger-code">'+esc(current.label||String(current.id||'en').toUpperCase())+'</span></button></div>';
}
function langModal(){
 const current=currentLandingLang();
 const body='<div class="lang-modal-list" role="listbox" aria-label="'+esc(L('langAria','Language'))+'">'+landingLangs().map(l=>{
  const flag=l.flag||({en:'🇬🇧',de:'🇩🇪',nl:'🇳🇱',fr:'🇫🇷',es:'🇪🇸',it:'🇮🇹',pt:'🇵🇹'}[l.id]||'🏳️');
  const name=l.name||l.label||l.id;
  const active=l.id===current.id;
  return '<button type="button" role="option" class="lang-modal-opt'+(active?' is-active':'')+'" data-action="ui-lang" data-lang="'+l.id+'" aria-selected="'+(active?'true':'false')+'"><span class="lang-flag" aria-hidden="true">'+flag+'</span><span class="lang-modal-copy"><strong>'+esc(name)+'</strong><small>'+esc(l.label||l.id)+'</small></span>'+(active?'<span class="lang-modal-check" aria-hidden="true">'+icon('check',16)+'</span>':'')+'</button>';
 }).join('')+'</div>';
 modal(L('langAria','Language'),body,'',false,L('langModalSub','Choose the language for this page'));
}
function landing(){
 return '<div class="marketing"><header class="site-nav wrap"><a href="/" aria-label="Keep">'+logo()+'</a><nav class="nav-center" aria-label="Primary"><a href="#plataforma">'+L('navProduct','Product')+'</a><a href="#como-ajuda">'+L('navFlow','How it helps')+'</a><a href="#perguntas">'+L('navFaq','FAQ')+'</a></nav>'+langSwitchMarkup()+'<div class="nav-actions"><a href="/login">'+L('navLogin','Log in')+'</a><a class="btn small" href="/login">'+L('navCta','Try for free')+'</a></div><button class="icon-btn mobile-nav-toggle" data-action="mobile-nav" aria-label="'+L('openMenu','Open menu')+'">'+icon('menu',23)+'</button>'+(state.mobileMenu?'<nav class="mobile-menu"><a href="#plataforma">'+L('navProduct','Product')+'</a><a href="#como-ajuda">'+L('navFlow','How it helps')+'</a><a href="#perguntas">'+L('navFaq','FAQ')+'</a>'+routeLink(L('navPanel','Open the panel'),'app/overview')+'</nav>':'')+'</header>'+
 '<main id="main"><section class="hero wrap"><div class="hero-copy"><div class="eyebrow reveal" style="--d:40ms">'+L('heroEyebrow','EDITORIAL OPERATING SYSTEM')+'</div><h1 class="reveal" style="--d:120ms">'+L('heroTitle','While you decide<br>the next post,<br><span>AI already picked another brand.</span>')+'</h1><p class="reveal" style="--d:220ms">'+L('heroBody','Keep is the multi-brand editorial system for teams that need to be cited when AI answers. Fewer scattered tools. More authority, leads and margin across every brand in the portfolio.')+'</p><div class="hero-buttons reveal" style="--d:320ms"><a class="text-link" href="#como-ajuda">'+L('heroSecondary','See how it helps')+' '+icon('down',15)+'</a></div><div class="hero-note reveal" style="--d:420ms">'+icon('eye',12)+' '+L('heroNote','First paying workspaces are open. Built for teams that need citation, not another content farm.')+'</div></div>'+
 '<div class="hero-art"><img class="mascot" src="' + KEEP_ASSET_URLS["assets/keep-mascot.png"] + '" alt="Keep"><div class="float-ui float-a"><strong>'+L('float1','Brand cited')+'</strong><div class="sub">'+L('float1Sub','In the answer the buyer reads.')+'</div></div><div class="float-ui float-b"><strong>'+icon('spark',14)+' '+L('float2','House voice')+'</strong><div class="sub">'+L('float2Sub','With your approval.')+'</div><div class="tiny-progress"><i></i></div></div><div class="float-ui float-c">'+icon('checkcircle',12)+' '+L('float34','Multi-brand under control')+'</div></div></section>'+
 '<div class="hero-foot wrap"><span>'+L('footTag','One system.<br>Many brands.')+'</span><a href="#plataforma">'+icon('spark',23)+' '+L('footProduct','Product')+'</a><a href="#como-ajuda">'+icon('pulse',23)+' '+L('footHelp','How it helps')+'</a><a href="/login">'+icon('arrow',23)+' '+L('footStart','Get started')+'</a></div>'+
 '<section class="section problem" id="o-que-esta-em-jogo"><div class="wrap"><div class="section-head reveal"><div class="eyebrow">'+L('problemEyebrow','THE COST OF NOT OPERATING')+'</div><h2>'+L('problemTitle','Trackers show the hole.<br>Farms fill the site.<br><span>Only Keep closes the loop.</span>')+'</h2><p>'+L('problemBody','You already paid for a citation dashboard. You already tried a 30-post generator. Neither puts the brand into the AI answer with approved copy and a healthy site. Whoever operates with method takes the lead.')+'</p></div><div class="story-columns">'+
'<div class="story-col reveal" style="--d:60ms"><div class="story-stage" aria-hidden="true"><div class="sg sg-chat"><div class="sg-chat-q">'+L('story1Q','Which foliar kit should I choose in 2026?')+'</div><div class="sg-chat-a a1"><b>'+L('story1A1','Competitor A')+'</b><em>'+L('story1A1em','cited 1st')+'</em></div><div class="sg-chat-a a2"><b>'+L('story1A2','Competitor B')+'</b><em>'+L('story1A2em','cited')+'</em></div><div class="sg-chat-miss"><b>'+L('story1Miss','Your brand')+'</b><em>'+L('story1MissEm','absent')+'</em></div></div></div><span class="step-number">'+L('story1Num','01 · INVISIBLE')+'</span><h3>'+L('story1Title','If AI does not cite you,<br>the lead is gone.')+'</h3><p>'+L('story1Body','Buyers ask ChatGPT, Perplexity, Gemini. Without your brand in the answer, a competitor closes. Trackers only confirm the loss later.')+'</p><div class="story-sting">'+L('story1Sting','Every answer without you is a sale that does not come back.')+'</div></div>'+
'<div class="story-col reveal" style="--d:160ms"><div class="story-stage" aria-hidden="true"><div class="sg sg-burn"><div class="sg-posts"><span class="sg-post p1">Post 47</span><span class="sg-post p2">Post 48</span><span class="sg-post p3">Post 49</span></div><div class="sg-meters"><div><span>'+L('story2Cost','Editorial cost')+'</span><b class="up">'+L('story2CostEm','rising')+'</b></div><div><span>'+L('story2Voice','Brand voice')+'</span><b class="down">'+L('story2VoiceEm','diluting')+'</b></div><div><span>'+L('story2Cite','AI citation')+'</span><b class="flat">'+L('story2CiteEm','zero')+'</b></div></div></div></div><span class="step-number">'+L('story2Num','02 · BURN')+'</span><h3>'+L('story2Title','Publishing more does not<br>buy preference.')+'</h3><p>'+L('story2Body','Multi-client farms burn writers, dilute voice and vanish in AI answers. Preference comes from method with judgment, not volume.')+'</p><div class="story-sting">'+L('story2Sting','Volume without an editorial contract is cost dressed as content.')+'</div></div>'+
'<div class="story-col reveal" style="--d:260ms"><div class="story-stage" aria-hidden="true"><div class="sg sg-split"><div class="sg-tools"><span class="t1">Tool A</span><span class="t2">Tool B</span><span class="t3">Tool C</span><span class="t4">Tool D</span></div><div class="sg-cool"><div class="sg-cool-ring"></div><strong>'+L('story3Cool','Brief of the month')+'</strong><small>'+L('story3CoolSub','going cold')+'</small></div></div></div><span class="step-number">'+L('story3Num','03 · FRAGMENT')+'</span><h3>'+L('story3Title','Scattered ops let the<br>brief go cold.')+'</h3><p>'+L('story3Body','Too many tools, one conversation. While the team switches tabs, the window closes. Keep concentrates the operation. You decide what goes live.')+'</p><div class="story-sting">'+L('story3Sting','Tab-hoppers lose the week. Operators with method close it.')+'</div></div>'+
'</div><div class="problem-end"><span class="icon-box">'+icon('layers',20)+'</span><p>'+L('problemEnd','Keep joins what the market leaves open: method, brand voice and publish with control.')+'</p></div></div></section>'+
 '<section class="section section-white" id="plataforma"><div class="wrap"><div class="section-head center reveal"><div class="eyebrow">'+L('platformEyebrow','WHAT KEEP IS')+'</div><h2>'+L('platformTitle','Not an automatic blog.<br><span>The system that makes the brand get chosen.</span>')+'</h2><p>'+L('platformBody','One workspace per brand. Content with the right voice. Decisions with your signature. Whoever reaches the AI answer first wins preference.')+'</p></div><div class="preview-tabs" role="tablist" aria-label="'+L('platformEyebrow','WHAT KEEP IS')+'"><button role="tab" aria-selected="true" class="active" data-action="landing-tab" data-tab="overview">'+L('tabOverview','Overview')+'</button><button role="tab" aria-selected="false" data-action="landing-tab" data-tab="radar">'+L('tabRadar','Opportunities')+'</button><button role="tab" aria-selected="false" data-action="landing-tab" data-tab="articles">'+L('tabArticles','Content')+'</button></div><div class="product-preview" id="landing-preview">'+landingPreview()+'</div><p class="preview-caption">'+L('previewCaption','The product you operate. No loose generator in the middle.')+'</p>'+
 '<div class="proof-band" id="resultado"><div class="proof-copy reveal"><div class="eyebrow">'+L('proofEyebrow','BEFORE THE NEXT POST')+'</div><h3>'+L('proofTitle','If AI answered now<br>without citing you,<br>what changes tomorrow?')+'</h3><p class="proof-lede">'+L('proofLede','Keep turns that threat into brand presence, with copy you approve.')+'</p><p class="proof-sub">'+L('proofSub','No magic character. With method and judgment.<br>Every day without this is a lead that went elsewhere.')+'</p></div><div class="proof-stage reveal" style="--d:120ms" aria-hidden="true"><div class="mg-cycle"><div class="mg-cycle-head"><span>'+L('cycleHead','What Keep delivers')+'</span><em>'+L('cycleHeadEm','for the team')+'</em></div><div class="mg-cycle-track"><div class="mg-cycle-step s1"><b>01</b><span>'+L('cycle1','Priority')+'</span></div><i class="mg-cycle-pipe p1"></i><div class="mg-cycle-step s2"><b>02</b><span>'+L('cycle2','Copy')+'</span></div><i class="mg-cycle-pipe p2"></i><div class="mg-cycle-step s3"><b>03</b><span>'+L('cycle3','Quality')+'</span></div><i class="mg-cycle-pipe p3"></i><div class="mg-cycle-step s4"><b>04</b><span>'+L('cycle4','Live')+'</span></div></div><div class="mg-cycle-signal"></div><div class="mg-cycle-result"><span class="mg-cycle-dot"></span><div><strong>'+L('cycleResult','Brand cited')+'</strong><small>'+L('cycleResultSub','With your approval')+'</small></div></div></div></div></div></div></section>'+
 '<section class="section features" id="como-ajuda"><div class="wrap"><div class="feature-row"><div class="feature-art reveal" style="--d:40ms"><div class="mg mg-radar" aria-hidden="true"><div class="mg-radar-scope"><i class="mg-radar-ring"></i><i class="mg-radar-ring r2"></i><i class="mg-radar-ring r3"></i><i class="mg-radar-sweep"></i><i class="mg-radar-blip b1"></i><i class="mg-radar-blip b2"></i><i class="mg-radar-blip b3"></i></div><div class="mg-feed"><div class="mg-feed-item delay-1"><span>How do I run 10 clients with a lean team?</span><b>Mid</b></div><div class="mg-feed-item delay-2"><span>What to evaluate before hiring a kit?</span><b>Bottom</b></div><div class="mg-feed-item delay-3"><span>Where does the brand vanish in AI answers?</span><b>Citation</b></div></div></div></div><div class="feature-copy reveal" style="--d:140ms"><span class="feature-num">'+L('f1Num','01 / PRIORITIES')+'</span><h3>'+L('f1Title','Find the question<br>the market is already<br>asking without you.')+'</h3><p>'+L('f1Body','Per brand: what buyers ask, where rivals show up, and where your voice is still missing. The monthly brief stops being a guess and becomes priority with return.')+'</p><ul><li>'+icon('check',15)+' '+L('f1Li1','Opportunities per brand, on time')+'</li><li>'+icon('check',15)+' '+L('f1Li2','Monthly editorial suggestion ready')+'</li><li>'+icon('check',15)+' '+L('f1Li3','Citation gaps visible before writing')+'</li></ul><a class="text-link" href="/login">'+L('f1Cta','I want this on my portfolio')+' '+icon('arrow',15)+'</a></div></div>'+
'<div class="feature-row reverse" id="criacao"><div class="feature-art reveal" style="--d:40ms"><div class="mg mg-writer" aria-hidden="true"><div class="mg-writer-chrome"><i></i><i></i><i></i><span>'+L('f2Chrome','Draft · human review')+'</span></div><div class="mg-writer-body"><div class="mg-writer-title">'+L('f2DraftTitle','Small team. Large book. Method.')+'</div><div class="mg-writer-line w1"></div><div class="mg-writer-line w2"></div><div class="mg-writer-line w3"></div><div class="mg-writer-cursor"></div><div class="mg-writer-badge">'+L('f2Badge','Ready for your review')+'</div></div></div></div><div class="feature-copy reveal" style="--d:140ms"><span class="feature-num">'+L('f2Num','02 / WRITING WITH VOICE')+'</span><h3>'+L('f2Title','Copy that sounds<br>like your brand.<br>Because it follows its contract.')+'</h3><p>'+L('f2Body','From brief to draft in the right voice. You review and have the last word. No farm. No generic voice. No character in the middle.')+'</p><ul><li>'+icon('check',15)+' '+L('f2Li1','Editorial premises per brand')+'</li><li>'+icon('check',15)+' '+L('f2Li2','Readable for people, citable for AIs')+'</li><li>'+icon('check',15)+' '+L('f2Li3','Nothing goes live without your approval')+'</li></ul><a class="text-link" href="/login">'+L('f2Cta','I want house-voice copy')+' '+icon('arrow',15)+'</a></div></div>'+
'<div class="feature-row" id="qualidade"><div class="feature-art reveal" style="--d:40ms"><div class="mg mg-audit" aria-hidden="true"><div class="mg-audit-row delay-1"><span>Brand clarity</span><i class="mg-bar"><b style="--p:28%"></b></i><em class="bad">Watch</em></div><div class="mg-audit-row delay-2"><span>Content hub</span><i class="mg-bar"><b style="--p:12%"></b></i><em class="bad">Missing</em></div><div class="mg-audit-row delay-3"><span>Ready to publish</span><i class="mg-bar ok"><b style="--p:78%"></b></i><em class="ok">Ok</em></div><div class="mg-publish"><span class="mg-pub-dot"></span><strong>Publish approved</strong><small>Live with your ok</small></div></div></div><div class="feature-copy reveal" style="--d:140ms"><span class="feature-num">'+L('f3Num','03 / QUALITY & LIVE')+'</span><h3>'+L('f3Title','Fix what blocks<br>being cited.<br><span style="color:var(--blue)">Then publish with control.</span>')+'</h3><p>'+L('f3Body','Keep shows what hurts brand visibility and organises the path to live. You approve. Publish stops being improvisation.')+'</p><ul><li>'+icon('check',15)+' '+L('f3Li1','Clear priorities of what to fix')+'</li><li>'+icon('check',15)+' '+L('f3Li2','Multi-brand at the same pace')+'</li><li>'+icon('check',15)+' '+L('f3Li3','Publish with a brake. No blind farm.')+'</li></ul><a class="text-link" href="/login">'+L('f3Cta','I want to operate with control')+' '+icon('arrow',15)+'</a></div></div></div></section>'+
'<section class="section dual"><div class="wrap"><div class="dual-art reveal"><img src="' + KEEP_ASSET_URLS["assets/keep-mascot.png"] + '" alt="Keep" loading="lazy"></div><div class="dual-copy reveal" style="--d:120ms"><div class="eyebrow">'+L('dualEyebrow','METHOD + JUDGMENT')+'</div><h2>'+L('dualTitle','One mind organises.<br>Another writes well.<br>Yours decides what goes live.')+'</h2><p>'+L('dualBody','Keep does not sell volume. It sells presence with judgment across every brand in the portfolio. That is how agencies and in-house teams recover margin and citation.')+'</p><div class="persona-row"><div>'+icon('square',21)+'<br><strong>'+L('dualP1','System.')+'</strong><p>'+L('dualP1Body','Order to run several brands without losing the thread.')+'</p></div><div>'+icon('circle',21)+'<br><strong>'+L('dualP2','Writing with voice.')+'</strong><p>'+L('dualP2Body','Copy that sounds like the house, ready for your review.')+'</p></div></div></div></div></section>'+
 '<section class="section languages" id="idiomas"><div class="wrap languages-layout"><div class="languages-copy reveal"><div class="eyebrow">'+L('languagesEyebrow','IN THE LANGUAGE OF THE BUYER')+'</div><h2>'+L('languagesTitle','Native voice in every market you sell.<br>Scale to 60+ languages<br>when you need them.')+'</h2><p class="languages-lede">'+L('languagesBody','Buyers want native voice where they buy. Not mass translation. Keep writes in-language with the brand signature, and scales without a content farm.')+'</p><ul class="languages-points"><li>'+icon('check',15)+' '+L('languagesPoint1','Native voice per market, not a dump of translated posts')+'</li><li>'+icon('check',15)+' '+L('languagesPoint2','Editorial contract per brand and per country, not generic copy')+'</li><li>'+icon('check',15)+' '+L('languagesPoint3','60+ languages as scale, not as the headline promise')+'</li></ul><a class="text-link" href="/login">'+L('languagesCta','I want this for my brands')+' '+icon('arrow',15)+'</a></div><div class="languages-orbit reveal" style="--d:160ms" aria-hidden="true"><div class="lang-orbit-glow"></div><div class="lang-ring"></div><div class="lang-ring r2"></div><div class="lang-core"><strong>'+L('languagesCoreStrong','EU')+'</strong><span>'+L('languagesCoreSpan','native first')+'</span></div>'+languagesOrbitMarkup().chips+'</div></div></section>'+
 '<section class="section section-soft"><div class="wrap"><div class="section-head reveal"><div class="eyebrow">'+L('audienceEyebrow','FOR TEAMS THAT CANNOT LOSE CITATION')+'</div><h2>'+L('audienceTitle','Built for operators of<br><span>real brands, not loose posts.</span>')+'</h2><p>'+L('audienceBody','Agencies, mid-market teams and business owners who need serious content and to appear in AI answers - without turning the week into a content farm.')+'</p></div><div class="audience-grid"><div class="audience-card reveal" style="--d:60ms">'+icon('users',25)+'<h3>'+L('aud1Title','Multi-client agencies')+'</h3><p>'+L('aud1Body','Switch workspaces without losing the thread. Each brand keeps its own voice. More margin. Less Friday rework.')+'</p></div><div class="audience-card reveal" style="--d:140ms">'+icon('briefcase',25)+'<h3>'+L('aud2Title','In-house multi-brand')+'</h3><p>'+L('aud2Body','A group with several properties. One editorial operation, several voices, one OS. Fewer meetings, more citation.')+'</p></div><div class="audience-card reveal" style="--d:220ms">'+icon('pen',25)+'<h3>'+L('aud3Title','Content / SEO heads')+'</h3><p>'+L('aud3Body','Priority with intent and copy with judgment. Enough of keyword scores with no outcome for the brand.')+'</p></div><div class="audience-card reveal" style="--d:300ms">'+icon('spark',25)+'<h3>'+L('aud4Title','Business owners')+'</h3><p>'+L('aud4Body','A real business that needs a strategic blog without becoming a newsroom. Clear priorities, drafts ready to approve.')+'</p></div></div></div></section>'+
 '<section class="section section-faq" id="perguntas"><div class="wrap faq-layout"><div class="section-head reveal"><div class="eyebrow">'+L('faqEyebrow','QUICK ALIGNMENT')+'</div><h2>'+L('faqTitle','Before you<br>ask.')+'</h2><p>'+L('faqBody','The essentials: what Keep is and what Keep is not.')+'</p></div><div class="faq-list">'+[
 [L('faq1q','Is Keep a blog generator?'),L('faq1a','No. No farm. Copy follows the brand voice and goes live only with your approval.')],
 [L('faq2q','What does Keep do in practice?'),L('faq2a','It helps prioritise what to write, produce copy in the brand voice, review what blocks citation, and publish with control - across several brands, at the same pace.')],
 [L('faq3q','Does it work for several brands?'),L('faq3a','Yes. Each brand has its own space, with its own voice and its own priorities.')],
 [L('faq4q','Does it support several languages?'),L('faq4a','Yes. Keep UI and editorial voice ship in English, Deutsch, Nederlands, Français, Español, Italiano and Português (Europe-first). Each brand keeps its voice per market, with room to scale beyond 60 languages when needed.')],
 [L('faq5q','Can I see it working now?'),L('faq5a','Yes. Leave your contact. A confirmed account opens the panel. The first paying client seats are open.')]
 ].map(f=>'<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>').join('')+'</div></div></section></main>'+
 '<footer class="site-footer"><div class="wrap"><div class="footer-main"><div><a href="/" aria-label="Keep">'+logo()+'</a><p>'+L('footerTag','Editorial OS.<br>Multi-brand.')+'</p></div><div class="footer-links"><div><strong>'+L('footerProduct','Product')+'</strong><a href="#plataforma">'+L('footerProductLink','The product')+'</a><a href="#como-ajuda">'+L('footerHelpLink','How it helps')+'</a><a href="#perguntas">'+L('navFaq','FAQ')+'</a></div><div><strong>'+L('footerAccount','Account')+'</strong><a href="/login">'+L('navLogin','Log in')+'</a><a href="'+KEEP_CONTACT_MAILTO+'">'+L('footerTalk','Talk to us')+'</a></div></div></div><div class="footer-bottom"><span>'+L('footerCopy','© 2026 Keep. Multi-brand editorial operations.')+'</span><button type="button" class="text-link" data-action="cookie-settings" style="border:0;background:none;padding:0;font:inherit;color:inherit;cursor:pointer">'+L('footerCookies','Cookie settings')+'</button></div></div></footer></div>';
}
function pageTitle(title,description,actions=''){return '<div class="page-title"><div><h1>'+title+'</h1><p>'+description+'</p></div><div class="title-actions">'+actions+'</div></div>';}
function sideLink(item,active){return '<a class="side-link '+(item[0]===active||(active==='writer'&&item[0]==='articles')?'active':'')+'" href="/app/'+item[0]+'">'+icon(item[1],16)+item[2]+(item[0]==='articles'?'<span class="side-count">'+brandDraftCount()+'</span>':'')+'</a>';}
function accountEmail(){return sessionEmail()||'';}
function accountLabel(){const email=accountEmail();if(email)return email;return state.profile||'Conta Keep';}
function accountInitials(){const email=accountEmail();if(email){const local=email.split('@')[0]||'';const parts=local.replace(/[^a-z0-9]+/gi,' ').trim().split(/\s+/).filter(Boolean);if(parts.length>=2)return (parts[0][0]+parts[1][0]).toUpperCase();return local.slice(0,2).toUpperCase()||'KE';}return String(state.profile||'KE').slice(0,2).toUpperCase();}
function timezoneOptions(){
 return [
  ['Europe/Lisbon','Lisboa · Europe/Lisbon'],
  ['Europe/London','Londres · Europe/London'],
  ['Europe/Dublin','Dublin · Europe/Dublin'],
  ['Europe/Amsterdam','Amsterdã · Europe/Amsterdam'],
  ['Europe/Brussels','Bruxelas · Europe/Brussels'],
  ['Europe/Berlin','Berlim · Europe/Berlin'],
  ['Europe/Paris','Paris · Europe/Paris'],
  ['Europe/Madrid','Madri · Europe/Madrid'],
  ['Europe/Zurich','Zurique · Europe/Zurich'],
  ['Europe/Vienna','Viena · Europe/Vienna'],
  ['Europe/Stockholm','Estocolmo · Europe/Stockholm'],
  ['Europe/Helsinki','Helsinque · Europe/Helsinki'],
  ['America/Sao_Paulo','Brasília · America/Sao_Paulo'],
  ['America/New_York','Nova York · America/New_York'],
  ['UTC','UTC']
 ];
}
function interfaceLangOptions(){
 return [
  ['en','English'],
  ['de','Deutsch'],
  ['nl','Nederlands'],
  ['fr','Français'],
  ['es','Español'],
  ['it','Italiano'],
  ['pt','Português (Portugal)']
 ];
}
function selectOptions(list,current){
 return list.map(function(row){return '<option value="'+esc(row[0])+'"'+(row[0]===current?' selected':'')+'>'+esc(row[1])+'</option>';}).join('');
}
function workspaceBrandImage(brand){
 brand=brand||state.brand;
 const row=state.workspaceSettings&&state.workspaceSettings[brand];
 return (row&&row.brandImage)||'';
}
function setWorkspaceBrandImage(brand,src){
 state.workspaceSettings=Object.assign({},state.workspaceSettings,{[brand]:Object.assign({},state.workspaceSettings[brand]||{},{brandImage:src||''})});
}
function workspaceAvatarMarkup(name,sizeClass){
 const img=workspaceBrandImage(name);
 const cls='workspace-avatar'+(sizeClass?' '+sizeClass:'');
 if(img)return '<span class="'+cls+' has-image"><img src="'+esc(img)+'" alt=""></span>';
 return '<span class="'+cls+'">'+workspaceAvatar(name)+'</span>';
}
function templateThumb(id){
 if(id==='editorial'){
  return '<div class="template-thumb template-thumb--editorial" aria-hidden="true"><i class="tt-kicker"></i><i class="tt-title"></i><i class="tt-line"></i><div class="tt-split"><span><b></b><b></b><b></b></span><span><b></b><b class="short"></b></span></div><i class="tt-line"></i><i class="tt-line short"></i></div>';
 }
 return '<div class="template-thumb template-thumb--digest" aria-hidden="true"><i class="tt-kicker"></i><i class="tt-title"></i><i class="tt-line"></i><i class="tt-line short"></i><div class="tt-media"></div><i class="tt-block"></i><i class="tt-line"></i><div class="tt-callout"></div><i class="tt-line short"></i></div>';
}
function templatePickerMarkup(selectedId){
 const templates=window.KeepBrand&&window.KeepBrand.listTemplates?window.KeepBrand.listTemplates():[{id:'digest',name:'Digest · Leitura leve',blurb:'Leitura rápida e escaneável.'},{id:'editorial',name:'Editorial · Leitura completa',blurb:'Matéria completa com FAQ.'}];
 const selected=(selectedId==='ebookgpt'?'digest':selectedId)||'digest';
 return '<div class="field template-field"><span>Template de artigo</span><p class="settings-help">Escolha o molde desta marca. Clique na miniatura para selecionar ou abra o template completo.</p><input type="hidden" name="templateId" id="settings-template-id" value="'+esc(selected)+'"><div class="template-picker" role="listbox" aria-label="Templates de artigo">'+templates.map(function(t){
  const active=t.id===selected;
  return '<article class="template-pick'+(active?' is-active':'')+'" role="option" aria-selected="'+(active?'true':'false')+'" data-action="pick-template" data-id="'+esc(t.id)+'"><div class="template-pick-media">'+templateThumb(t.id)+(active?'<span class="template-pick-badge">'+icon('check',12)+' Ativo</span>':'')+'</div><div class="template-pick-body"><strong>'+esc(t.name)+'</strong><p>'+esc(t.blurb||'')+'</p><button type="button" class="btn ghost small" data-action="preview-template" data-id="'+esc(t.id)+'">Ver template completo '+icon('external',13)+'</button></div></article>';
 }).join('')+'</div></div>';
}
function previewTemplateModal(id){
 const templates=window.KeepBrand&&window.KeepBrand.listTemplates?window.KeepBrand.listTemplates():[];
 const meta=templates.find(function(t){return t.id===id;})||{id:id,name:id==='editorial'?'Editorial · Leitura completa':'Digest · Leitura leve',blurb:''};
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 let html='';
 try{
  html=window.KeepBrand&&window.KeepBrand.renderTemplate?window.KeepBrand.renderTemplate(id,{title:'Prévia · '+meta.name,topic:'a pergunta que o comprador já está fazendo',brand:state.brand,heart:heart}):'';
 }catch(e){html='<p>Não foi possível montar a prévia deste template.</p>';}
 modal(meta.name,'<p class="template-preview-lede">'+esc(meta.blurb||'Estrutura completa usada nos novos artigos desta marca.')+'</p><div class="template-full-preview">'+html+'</div>',btn('Usar este template','use-template','','check','data-id="'+esc(id)+'"')+btn('Voltar ao Brand Heart','back-brand-heart','secondary',''),true,'Template completo · '+esc(state.brand));
}
function brandHeartFormMarkup(){
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):{voice:{tone:'',person:'você',authorName:'',authorPhoto:'',forbidden:[],cta:''},imagery:{style:'',styleRef:'',ratio:'16:9',palette:['#221C7A','#4B6BFB','#F6F7FB']},templateId:'digest'};
 const authorPhoto=heart.voice&&heart.voice.authorPhoto||'';
 const styleRef=heart.imagery&&heart.imagery.styleRef||'';
 const selectedTpl=heart.templateId==='ebookgpt'?'digest':(heart.templateId||'digest');
 return '<form id="brand-heart-form" class="settings-block brand-heart-block">'+
  '<div class="settings-block-head"><h3>Brand Heart</h3><p>Voz, autor e visual desta marca.</p></div>'+
  '<div class="brand-heart-grid">'+
   '<label class="field"><span>Tom de voz</span><input name="tone" value="'+esc(heart.voice&&heart.voice.tone||'')+'" placeholder="Direto, técnico, sem jargão vazio"></label>'+
   '<div class="field settings-author-block"><span>Autor da marca</span><p class="settings-help">Quem assina os artigos. Foto real ou autor de demonstração com IA.</p><input name="authorName" value="'+esc(heart.voice&&heart.voice.authorName||'')+'" placeholder="Ex.: Ana Ribeiro, editora Avalon"><div class="settings-attach-row">'+settingsAttachPreview(authorPhoto,'authorPhoto')+'<div class="settings-attach-actions"><button type="button" class="btn secondary small" data-action="pick-author-photo">Anexar foto '+icon('image',14)+'</button><button type="button" class="btn ghost small" data-action="ai-author">Criar com IA '+icon('spark',14)+'</button><input type="hidden" name="authorPhoto" id="settings-author-photo" value="'+esc(authorPhoto)+'"><input type="file" id="settings-author-file" accept="image/*" hidden></div></div></div>'+
   '<label class="field"><span>Pessoa gramatical</span><input name="person" value="'+esc(heart.voice&&heart.voice.person||'você')+'" placeholder="você / nós"><small>Como o texto se dirige ao leitor.</small></label>'+
   '<div class="field image-prompt-field"><span>Prompt de imagem</span><p class="settings-help">Design system visual desta marca: luz, assunto, paleta e regras da série de capas. Em inglês para o gerador; a referência anexa ancora o look.</p><textarea name="imageStyle" id="settings-image-prompt" rows="8" maxlength="2400" placeholder="Article cover system for this brand, 16:9… light… subject world… palette… lens rules… no text…">'+esc(heart.imagery&&heart.imagery.style||'')+'</textarea><div class="image-prompt-toolbar"><small>Só desta marca · 16:9 · sem texto na arte · série consistente entre artigos</small></div><div class="settings-attach-row">'+settingsAttachPreview(styleRef,'styleRef')+'<div class="settings-attach-actions"><button type="button" class="btn secondary small" data-action="pick-style-ref">Anexar referência visual '+icon('image',14)+'</button><input type="hidden" name="styleRef" id="settings-style-ref" value="'+esc(styleRef)+'"><input type="file" id="settings-style-file" accept="image/*" hidden></div></div></div>'+
   templatePickerMarkup(selectedTpl)+
  '</div>'+
  '<div class="brand-heart-actions"><button class="btn" type="submit">Salvar Brand Heart '+icon('check',14)+'</button></div>'+
 '</form>';
}
function accountSettingsModal(){
 const email=accountEmail()||'';
 const lang=state.uiLang||'en';
 const tz=state.timezone||'Europe/Lisbon';
 const body='<form id="account-settings-form" class="settings-modal">'
  +'<div class="settings-block"><div class="settings-block-head"><h3>Perfil</h3><p>Vale para todos os workspaces.</p></div>'
  +'<label class="field"><span>Nome do usuário</span><input name="profile" id="account-name" value="'+esc(state.profile||'')+'" autocomplete="name" required></label>'
  +'<label class="field"><span>E-mail</span><input type="email" name="email" id="account-email" value="'+esc(email)+'" autocomplete="email" '+(email?'readonly':'')+'><small>'+(email?'E-mail da conta Keep.':'Sem sessão: salva só neste navegador.')+'</small></label>'
  +'</div>'
  +'<div class="settings-block"><div class="settings-block-head"><h3>Senha</h3><p>Troque quando quiser. Mínimo 6 caracteres.</p></div>'
  +'<label class="field"><span>Senha atual</span><input type="password" name="currentPassword" id="account-current-password" autocomplete="current-password" placeholder="••••••••"></label>'
  +'<label class="field"><span>Nova senha</span><input type="password" name="newPassword" id="account-new-password" autocomplete="new-password" minlength="6" placeholder="Nova senha"></label>'
  +'<label class="field"><span>Confirmar nova senha</span><input type="password" name="confirmPassword" id="account-confirm-password" autocomplete="new-password" minlength="6" placeholder="Repita a nova senha"></label>'
  +'<p class="settings-help">Deixe em branco se não for trocar a senha agora.</p>'
  +'</div>'
  +'<div class="settings-block"><div class="settings-block-head"><h3>Preferências</h3><p>Idioma e fuso da sua conta.</p></div>'
  +'<label class="field"><span>Idioma da interface</span><select name="uiLang" id="account-lang">'+selectOptions(interfaceLangOptions(),lang)+'</select></label>'
  +'<label class="field"><span>Fuso horário</span><select name="timezone" id="account-timezone">'+selectOptions(timezoneOptions(),tz)+'</select></label>'
  +'</div></form>';
 const foot='<button type="button" class="btn secondary" data-action="close-modal">Cancelar</button><button type="submit" form="account-settings-form" class="btn">Salvar conta '+icon('check',14)+'</button>';
 modal('Conta Keep',body,foot,true,'Configurações do sistema · todos os workspaces');
}
function workspaceSettingsModal(){
 const brandImg=workspaceBrandImage(state.brand);
 const body='<div class="settings-shell"><form id="workspace-settings-form" class="settings-modal">'
  +'<div class="settings-block"><div class="settings-block-head"><h3>Workspace · '+esc(state.brand)+'</h3><p>Só desta marca. Troque o workspace no seletor para editar outra.</p></div>'
  +'<label class="field"><span>Nome do workspace</span><input name="workspaceName" id="workspace-name" value="'+esc(workspaceSiteName())+'" required><small>Aparece no painel desta marca.</small></label>'
  +'<div class="field"><span>Imagem da marca</span><p class="settings-help">Logo ou marca visual deste workspace.</p><div class="settings-attach-row">'+settingsAttachPreview(brandImg,'brandImage')+'<div class="settings-attach-actions"><button type="button" class="btn secondary small" data-action="pick-brand-image">Enviar imagem '+icon('image',14)+'</button><input type="hidden" name="brandImage" id="settings-brand-image" value="'+esc(brandImg)+'"><input type="file" id="settings-brand-file" accept="image/*" hidden></div></div></div>'
  +'</div></form>'
  +brandHeartFormMarkup()
  +'</div>';
 const foot='<button type="button" class="btn secondary" data-action="workspace">Voltar às marcas</button><button type="submit" form="workspace-settings-form" class="btn">Salvar workspace '+icon('check',14)+'</button>';
 modal('Workspace · '+esc(state.brand),body,foot,true,'Configurações da marca · Brand Heart incluso');
}
function workspacePickerModal(){
 modal('Cada marca, uma nova perspectiva.','<p style="margin-bottom:15px">Escolha a marca que você quer acompanhar. Contas criadas por você podem ser excluídas.</p>'
  +'<button type="button" class="option-card workspace-config-card" data-action="workspace-settings" style="width:100%;text-align:left;margin-bottom:14px">'+icon('gear',16)+'<span><strong>Configurar '+esc(state.brand)+'</strong><p>Nome, imagem da marca e Brand Heart</p></span></button>'
  +visibleWorkspaceNames().map(function(b){const w=workspaceOf(b);const custom=isCustomWorkspace(b);return '<div class="option-card" style="background:white;width:100%;display:flex;align-items:center;gap:10px;text-align:left"><button style="flex:1;border:0;background:none;display:flex;align-items:center;gap:10px;text-align:left;font:inherit;color:inherit;cursor:pointer;padding:0" data-action="switch-brand" data-value="'+esc(b)+'">'+workspaceAvatarMarkup(b)+'<span style="flex:1;min-width:0"><strong>'+esc(b)+'</strong><p>'+esc(w.brandData.domain||'')+'</p></span>'+(state.brand===b?icon('check',17):'')+'</button>'+(custom?'<button class="icon-btn" data-action="delete-workspace" data-value="'+esc(b)+'" aria-label="Excluir '+esc(b)+'" title="Excluir conta">'+icon('trash',16)+'</button>':'')+'</div>';}).join('')
  +'<button class="btn secondary wide" style="margin-top:14px" data-action="new-workspace">Nova marca</button>');
}
function accountDisplayName(){
 const email=accountEmail();
 const profile=String(state.profile||'').trim();
 if(profile && (!email || profile.toLowerCase()!==email.toLowerCase()))return profile;
 if(email){
  const local=(email.split('@')[0]||'').replace(/[._-]+/g,' ').trim();
  if(local)return local.replace(/\b\w/g,function(c){return c.toUpperCase();});
 }
 return 'Conta Keep';
}
function userMenuModal(){
 const email=accountEmail();
 const name=accountDisplayName();
 const item=function(action,ico,label,hint){
  return '<button type="button" class="user-menu-item" data-action="'+action+'">'+
   '<span class="user-menu-ico" aria-hidden="true">'+icon(ico,16)+'</span>'+
   '<span class="user-menu-copy"><strong>'+label+'</strong><small>'+hint+'</small></span>'+
   '<span class="user-menu-chev" aria-hidden="true">'+icon('chevron',14)+'</span>'+
  '</button>';
 };
 const body='<div class="user-menu">'+
  '<div class="user-menu-card">'+
   '<span class="profile-avatar lg">'+accountInitials()+'</span>'+
   '<div class="user-menu-meta">'+
    '<strong>'+esc(name)+'</strong>'+
    (email?'<p>'+esc(email)+'</p>':'')+
    '<span class="user-menu-status">Conta confirmada</span>'+
   '</div>'+
  '</div>'+
  '<div class="user-menu-actions" role="menu" aria-label="Ações da conta">'+
   item('workspace','grid','Workspaces','Trocar ou configurar marcas')+
   item('account-settings','gear','Configurações da conta','Idioma, fuso e preferências')+
   item('go-plan','wallet','Plano e créditos','Assinatura, saldo e recargas')+
   item('refer-earn','gift','Indique e ganhe','Convide times e ganhe crédito')+
  '</div>'+
  '<div class="user-menu-foot">'+
   '<button type="button" class="user-menu-signout" data-action="sign-out">'+icon('logout',15)+'<span>Sair da conta</span></button>'+
  '</div>'+
 '</div>';
 modal('Sua conta',body,'',false,'Sistema · vale para todos os workspaces');
}
function referEarnModal(){
 modal('Indique e Ganhe','<p>Compartilhe o Keep com outra equipe e ganhe crédito quando o workspace indicado começar a operar.</p><label class="field"><span>Seu link de indicação</span><input readonly value="https://keep.so/r/demo" onclick="this.select()"><small>Programa ilustrativo neste protótipo.</small></label>',btn('Copiar link','copy-refer','','')+btn('Fechar','close-modal','secondary',''),false,'Convide marcas. Amplie a operação.');
}

function appShell(active,body){
 const sideHidden=!!state.sidebarCollapsed;
 const sideToggleLabel=sideHidden?'Mostrar menu':'Esconder menu';
 return '<div class="app-layout'+(sideHidden?' sidebar-collapsed':'')+'"><aside class="sidebar '+(state.appSidebar?'open':'')+'"><a href="/" aria-label="Voltar ao site do Keep">'+logo()+'</a><button class="workspace-select" data-action="workspace">'+workspaceAvatarMarkup(state.brand)+'<span><strong>'+state.brand+'</strong><small>Workspace da marca</small></span>'+icon('down',13)+'</button><div class="side-label">Entenda o cenário</div>'+navItems.slice(0,4).map(n=>sideLink(n,active)).join('')+'<div class="side-label">Coloque em movimento</div>'+navItems.slice(4,7).map(n=>sideLink(n,active)).join('')+'<div class="side-label">Seu espaço</div>'+navItems.slice(7).map(n=>sideLink(n,active)).join('')+'<div class="side-bottom"><button type="button" class="side-link '+(active==='settings'?'active':'')+'" data-action="workspace-settings" style="border:0;background:none;width:100%;text-align:left">'+icon('gear',16)+' Configurações</button><a class="usage-mini" style="display:block" href="/app/plan"><div class="usage-title"><span>Créditos Keep</span><span>'+formatCredits(state.credits)+'</span></div><div class="tiny-progress"><i style="width:'+Math.min(100,Math.round((state.credits/(isOsMember()?KEEP_PRICING.os.credits:100))*100))+'%"></i></div><p>'+(isOsMember()?'Keep OS · saldo disponível':'Packs e Keep OS')+'</p></a><button type="button" class="sidebar-profile" data-action="user-menu" aria-haspopup="dialog" aria-label="Conta"><span class="profile-avatar">'+accountInitials()+'</span><span><strong>'+esc(accountLabel())+'</strong><small>Conta confirmada</small></span>'+icon('down',12)+'</button></div></aside><div class="sidebar-scrim" data-action="close-sidebar"></div><div class="app-right"><header class="app-header"><div style="display:flex;align-items:center;gap:8px"><button class="icon-btn sidebar-toggle" data-action="toggle-sidebar" aria-label="'+sideToggleLabel+'" title="'+sideToggleLabel+'" aria-expanded="'+(!sideHidden)+'">'+icon(sideHidden?'menu':'panel',20)+'</button><div class="breadcrumb"><span>Workspace</span>'+icon('chevron',10)+'<strong>'+state.brand+'</strong>'+icon('chevron',10)+'<span>'+(navItems.find(n=>n[0]===active)?.[2]||(active==='writer'?'Editor de artigo':'Configurações'))+'</span></div></div><div class="header-actions">'+headerConnectionPill()+'<button class="search-trigger" data-action="search" aria-label="Buscar no Keep">'+icon('search',14)+'<span>Encontre no Keep</span><kbd>⌘ K</kbd></button>'+headerCreditCoins()+'<button class="icon-btn notification-btn'+(state.notificationsUnread?' has-unread':'')+'" data-action="notifications" aria-label="'+(state.notificationsUnread?'Abrir notificações (novas)':'Abrir notificações')+'">'+icon('bell',18)+'</button>'+headerWorkspaceAvatar()+'</div></header><main class="app-main" id="main">'+body+'</main></div>'+helpDockMarkup()+'</div>';
}
function helpDockMarkup(){
 const open=!!state.helpOpen;
 return '<div class="keep-help-dock'+(open?' open':'')+'" id="keep-help-dock">'+
  '<div class="keep-help-panel" role="dialog" aria-modal="false" aria-label="Ajuda Keep" aria-hidden="'+(open?'false':'true')+'">'+
   '<header class="keep-help-head"><div><p class="keep-help-kicker">Ajuda</p><strong>Às vezes, uma mão muda tudo.</strong></div><button type="button" class="icon-btn" data-action="help-close" aria-label="Fechar ajuda">'+icon('close',16)+'</button></header>'+
   '<div class="keep-help-body"><p>O Keep organiza a presença editorial em três movimentos.</p>'+
    '<div class="keep-help-step"><span>01</span><div><strong>Encontre uma boa pergunta.</strong><p>Use o Radar e Buscas para descobrir onde vale colocar energia.</p></div></div>'+
    '<div class="keep-help-step"><span>02</span><div><strong>Transforme em uma resposta útil.</strong><p>Crie um rascunho, revise a informação e acrescente a voz da marca.</p></div></div>'+
    '<div class="keep-help-step"><span>03</span><div><strong>Publique no hub.</strong><p>Cuide da Home Blog e acompanhe as prioridades em Saúde do site.</p></div></div>'+
   '</div>'+
   '<footer class="keep-help-foot">'+routeLink('Começar pelo radar','app/radar','btn small')+'</footer>'+
  '</div>'+
  '<button type="button" class="keep-help-fab" data-action="help" aria-expanded="'+(open?'true':'false')+'" aria-controls="keep-help-panel" title="Precisa de uma mão?">'+
   '<span class="keep-help-pulse" aria-hidden="true"></span><span class="keep-help-pulse delay" aria-hidden="true"></span>'+
   '<span class="keep-help-fab-icon">'+(open?icon('close',16):icon('help',16))+'</span>'+
   '<span class="keep-help-fab-label">'+(open?'Fechar':'Precisa de uma mão?')+'</span>'+
  '</button></div>';
}
function setHelpOpen(open){
 state.helpOpen=!!open;
 const dock=$('#keep-help-dock');
 if(!dock){rerender();return;}
 dock.classList.toggle('open',state.helpOpen);
 const fab=dock.querySelector('.keep-help-fab');
 const panel=dock.querySelector('.keep-help-panel');
 if(panel)panel.setAttribute('aria-hidden',state.helpOpen?'false':'true');
 if(fab){
  fab.setAttribute('aria-expanded',state.helpOpen?'true':'false');
  const ico=fab.querySelector('.keep-help-fab-icon');
  const label=fab.querySelector('.keep-help-fab-label');
  if(ico)ico.innerHTML=state.helpOpen?icon('close',16):icon('help',16);
  if(label)label.textContent=state.helpOpen?'Fechar':'Precisa de uma mão?';
 }
}
function overview(){
 const d=brandData[state.brand]||{pt:0,total:0,intents:0,links:0,orphans:0,geo:0,structure:0,coverage:0,langScore:0};
 const pt=Number(d.pt)||0,links=Number(d.links)||0,intents=Number(d.intents)||0;
 const pct=pt?Math.round((links/pt)*100):0;
 const briefs=(currentWorkspace().monthlyBriefs||[]).length;
 const domain=(d.domain||(currentWorkspace().brandData&&currentWorkspace().brandData.domain)||'');
 const healthCount=issues().length;
 const structure=Number(d.structure)||0,geo=Number(d.geo)||0,coverage=Number(d.coverage)||0,langScore=Number(d.langScore)||0;
 const fundo=links;
 const meio=Math.max(Math.min(Math.round(pt*0.35), pt-fundo),0);
 const topo=Math.max(pt-meio-fundo,0);
 const scoreColor=function(n){return n>=70?'#1f9d63':n>=45?'#d97706':'#dc2626';};
 const cards=[['Estrutura & canonical',structure,'Estrutura do site'],['Prontidão GEO',geo,'Citação em IA'],['Autoridade temática',coverage,'Cobertura de temas'],['Arquitetura de idiomas',langScore,'Idiomas do workspace']].map(function(s,i){
  return '<article class="overview-scorecard"><span class="overview-scorecard-num">'+(i+1)+'.</span><div><h3>'+esc(s[0])+'</h3><strong style="color:'+scoreColor(s[1])+'">'+s[1]+'<small>/100</small></strong><p>'+esc(s[2])+'</p></div></article>';
 }).join('');
 return '<div class="overview-summary">'+pageTitle('Visão geral','Resumo de '+esc(state.brand)+(domain?' · '+esc(domain):'')+'.',btn('Comparar','compare','secondary','compare')+btn('Novo artigo','new-article','','plus'))+
 '<div class="stat-grid"><div class="stat-card blue"><span class="stat-label">Artigos</span>'+icon('file',19,'class="stat-icon"')+'<strong>'+pt+'</strong><small>'+(Number(d.total)||0)+' URLs no catálogo</small></div><div class="stat-card indigo"><span class="stat-label">Intenções</span>'+icon('spark',19,'class="stat-icon"')+'<strong>'+intents+'</strong><small>Buscas + prompts</small></div><div class="stat-card"><span class="stat-label">Com próximo passo</span>'+icon('link',19,'class="stat-icon"')+'<strong>'+pct+'<span style="font-size:22px">%</span></strong><small>'+links+' de '+pt+' artigos</small></div></div>'+
 '<section class="panel overview-chart-panel"><div class="panel-head"><div><h2>Evolução temporal</h2><p>Cadência editorial deste workspace</p></div><div class="segmented"><button type="button" class="'+(state.chartPeriod==='6m'?'active':'')+'" data-action="chart-period" data-value="6m">6 meses</button><button type="button" class="'+(state.chartPeriod==='12m'?'active':'')+'" data-action="chart-period" data-value="12m">12 meses</button></div></div>'+graph(false,state.chartPeriod==='12m')+'<div class="chart-legend"><span><i style="background:var(--blue)"></i>Artigos</span><span><i style="background:#8d83d5"></i>Intenções</span><span><i style="background:#7dcea0"></i>Com próximo passo</span></div><p class="overview-note">Leitura ilustrativa da evolução editorial deste workspace.</p></section>'+
 '<section class="panel overview-funnel-panel"><div class="panel-head"><div><h2>Funil e scorecard</h2><p>Conversão editorial e as quatro frentes</p></div>'+routeLink('Ver Saúde','app/audit','text-link')+'</div><div class="overview-funnel-grid"><div class="overview-funnel-card"><div class="overview-funnel-kicker">Organic + GEO</div><strong class="overview-funnel-rate">Conversão p/ próximo passo · '+pct+'%</strong><div class="overview-donut" style="--p:'+pct+'"><span><b>'+pt+'</b><small>artigos</small></span></div><p class="overview-funnel-split">Topo: '+topo+' · Meio: '+meio+' · Fundo: '+fundo+'</p><p class="overview-note" style="margin-top:10px">'+(briefs?briefs+' pautas no radar este mês.':(healthCount?healthCount+' achados abertos em Saúde.':'Abra o radar para priorizar a próxima pauta.'))+'</p></div><div class="overview-scorecards">'+cards+'</div></div>'+(typeof overviewHealthFindings==='function'?overviewHealthFindings():'')+'</section></div>';
}

function opportunityCard(o){return '<article class="opportunity-card"><span class="topic-icon">'+icon(o.icon,17)+'</span>'+pill(o.pillar)+'<h3>'+o.title+'</h3><p>'+o.text+'</p><div class="card-bottom"><span>'+o.type+' de conversa</span><button class="icon-btn" data-action="brief" data-id="'+o.id+'" aria-label="Ver pauta: '+o.title+'">'+icon('arrow',16)+'</button></div></article>';}
function catalogRows(list){
 if(!list.length)return '<tr><td colspan="7">'+empty('Nenhum artigo por aqui.','Tente outro assunto ou outra palavra.')+'</td></tr>';
 const domain=((brandData[state.brand]&&brandData[state.brand].domain)||(state.brand.toLowerCase()+'.com'));
 return list.map((a,i)=>'<tr><td class="title-cell">'+a.title+'<small>'+esc(domain)+'/artigos/</small></td><td>'+pill(a.pillar)+'</td><td>'+a.lang+'</td><td>'+a.words+'</td><td>'+(a.links?'<span style="color:var(--green)">'+a.links+'</span>':pill('Sem ligação','amber'))+'</td><td><span class="score">'+a.score+'</span></td><td><button class="icon-btn" data-action="open-catalog" data-index="'+catalog.indexOf(a)+'" aria-label="Abrir '+a.title+'">'+icon('external',14)+'</button></td></tr>').join('');
}
function radar(){
 const selected=state.radarPillar;
 return pageTitle('Uma pergunta. Muitas possibilidades.','Descubra os assuntos que merecem uma boa resposta da sua marca.',btn('Como funciona o radar','radar-help','secondary','help'))+
 '<div class="tabs"><button data-action="radar-tab" data-tab="opportunities" class="'+(state.radarTab==='opportunities'?'active':'')+'">Oportunidades de conteúdo</button><button data-action="radar-tab" data-tab="catalog" class="'+(state.radarTab==='catalog'?'active':'')+'">Catálogo de artigos</button></div>'+
 '<div class="pillar-grid">'+pillars.map(p=>'<button class="pillar-card '+(selected===p.name?'active':'')+'" data-action="pillar" data-value="'+p.name+'" aria-pressed="'+(selected===p.name)+'">'+icon(p.icon,20)+'<strong>'+p.name+'</strong><span>'+p.count+' conteúdos ilustrativos</span></button>').join('')+'</div>'+
 '<div class="filters"><label class="input-wrap">'+icon('search',15)+'<input id="radar-search" type="search" placeholder="Busque uma pergunta, artigo ou assunto" value="'+esc(state.radarSearch)+'" aria-label="Buscar no radar"></label><button class="filter-chip '+(selected==='Todos'?'active':'')+'" data-action="pillar" data-value="Todos">Todos os assuntos</button><select id="radar-lang" aria-label="Idioma"><option value="Todos">Todos os idiomas</option><option>PT-BR</option><option>PT-PT</option><option>EN-GB</option><option>EN-US</option><option>DE</option><option>NL</option><option>FR</option><option>ES</option><option>IT</option></select></div>'+
 '<div id="radar-results">'+radarResults()+'</div>';
}
function radarResults(){
 const selected=state.radarPillar,q=state.radarSearch.toLowerCase(),lang=$('#radar-lang')?.value||'Todos';
 if(state.radarTab==='catalog'){
  const list=catalog.filter(a=>(selected==='Todos'||a.pillar===selected)&&a.title.toLowerCase().includes(q)&&(lang==='Todos'||a.lang===lang));
  return '<section class="panel no-pad">'+(state.brand==='Avalon'&&!catalog.length?'<div class="insight-note" style="margin:16px">'+icon('spark',18)+'<div><strong>Insights ainda não publicados.</strong><br>Use as oportunidades e o template Hermes para abrir o hub.</div></div>':'')+'<div class="table-wrap"><table class="data-table"><thead><tr><th>Artigo</th><th>Assunto</th><th>Idioma</th><th>Palavras</th><th>Links úteis</th><th>Qualidade</th><th></th></tr></thead><tbody>'+catalogRows(list)+'</tbody></table></div><div class="table-footer"><span>'+list.length+(state.brand==='Avalon'?' matérias no Insights':' artigos de exemplo')+'</span><span>Catálogo '+state.brand+'</span></div></section>';
 }
 const list=opportunities.filter(o=>(selected==='Todos'||o.pillar===selected)&&(o.title+' '+o.keyword).toLowerCase().includes(q));
 return '<div class="insight-note">'+icon('spark',18)+'<div><strong>A melhor pauta é a que tem um motivo.</strong><br>Estes exemplos mostram como conectar as dúvidas do público ao conhecimento da sua marca.</div></div>'+(list.length?'<div class="three-col">'+list.map(opportunityCard).join('')+'</div>':empty('Ainda não encontramos uma pergunta.','Experimente outro termo ou veja todos os assuntos.'));
}
function empty(title,desc){return '<div class="empty">'+icon('search',30)+'<h3>'+title+'</h3><p>'+desc+'</p></div>';}
function promptPage(){
 return pageTitle('Quem responde quando perguntam por você?','Veja onde a sua experiência pode entrar nas conversas de busca e de IA.',btn('Entender as respostas','prompt-help','secondary','help'))+
 '<div class="tabs"><button data-action="prompt-tab" data-tab="ia" class="'+(state.promptTab==='ia'?'active':'')+'">Perguntas para a IA</button><button data-action="prompt-tab" data-tab="google" class="'+(state.promptTab==='google'?'active':'')+'">Buscas no Google</button></div>'+
 '<div class="insight-note">'+icon('spark',19)+'<div><strong>Uma resposta pode apresentar sua marca. Ou deixar ela de fora.</strong><br>Use as lacunas como ponto de partida para conteúdos que esclarecem, sustentam e conectam.</div></div>'+
 '<div class="filters"><label class="input-wrap">'+icon('search',15)+'<input id="prompt-search" type="search" value="'+esc(state.promptSearch)+'" placeholder="Busque uma dúvida ou um assunto" aria-label="Buscar perguntas"></label>'+(state.promptTab==='ia'?['Todos','ChatGPT','Perplexity','Gemini'].map(e=>'<button class="filter-chip '+(state.promptEngine===e?'active':'')+'" data-action="prompt-engine" data-value="'+e+'">'+e+'</button>').join(''):'')+'</div><div id="prompt-results">'+promptResults()+'</div>';
}
function promptResults(){
 const q=state.promptSearch.toLowerCase();
 if(state.promptTab==='google'){
 const rows=opportunities.filter(o=>(o.keyword+o.title).toLowerCase().includes(q));
 return '<section class="panel no-pad"><div class="table-wrap"><table class="data-table"><thead><tr><th>Uma busca pode começar assim</th><th>Assunto</th><th>O que fazer com ela</th><th></th></tr></thead><tbody>'+rows.map(o=>'<tr><td class="title-cell">'+o.keyword+'<small>Termo ilustrativo · Brasil · português</small></td><td>'+pill(o.pillar)+'</td><td>Explorar uma resposta útil</td><td>'+btn('Ver pauta','brief','small secondary','arrow','data-id="'+o.id+'"')+'</td></tr>').join('')+'</tbody></table></div>'+(rows.length?'':empty('Nenhuma busca encontrada.','Tente uma palavra diferente.'))+'</section>';
 }
 const list=prompts.filter(p=>(state.promptEngine==='Todos'||p.engine===state.promptEngine)&&p.q.toLowerCase().includes(q));
 return '<section class="panel no-pad"><div class="table-wrap"><table class="data-table"><thead><tr><th>O que as pessoas podem perguntar</th><th>Ferramenta</th><th>Sua marca na resposta</th><th></th></tr></thead><tbody>'+list.map(p=>'<tr><td class="title-cell">'+p.q+'<small>'+p.pillar+'</small></td><td><span class="engine-tag">'+p.engine+'</span></td><td>'+pill(p.status,p.status==='Citada'?'green':p.status==='Parcial'?'amber':'gray',true)+'</td><td>'+btn('Ver oportunidade','prompt-detail','small secondary','arrow','data-id="'+prompts.indexOf(p)+'"')+'</td></tr>').join('')+'</tbody></table></div>'+(list.length?'':empty('Nenhuma pergunta com esse termo.','Tente outra busca.'))+'<div class="table-footer"><span>'+list.length+' perguntas ilustrativas</span><span>Respostas simuladas para explorar a UI</span></div></section>';
}
const issuesAgro=[
 {title:'Cada artigo precisa do seu próprio endereço de referência.',desc:'A referência principal está apontando para a página inicial.',priority:'Prioridade alta',technical:'Canonical global fixo',detail:'O handoff identifica uma canonical para a home no cabeçalho global. Cada artigo deve apontar para sua própria URL, sem tags duplicadas.',code:'<link rel="canonical" href="https://nordwerk.eu/artigos/seu-artigo/" />',task:'Revisar a canonical no tema e no plugin de SEO.'},
 {title:'Ajude as IAs a entender quem publica e o que é o artigo.',desc:'Falta uma identificação estruturada para organização e conteúdo.',priority:'Prioridade alta',technical:'Dados estruturados ausentes',detail:'A Nordwerk está sem marcações Article, Organization e FAQPage no diagnóstico de referência. A estrutura deve refletir o conteúdo de cada página.',code:'{ "@context": "https://schema.org", "@type": "Article", "headline": "Título real do artigo", "publisher": { "@type": "Organization", "name": "Nordwerk" } }',task:'Definir e implementar os dados estruturados de cada tipo de página.'},
 {title:'O título principal precisa aparecer no lugar certo.',desc:'No diagnóstico, o rodapé usa o nível de título que falta ao artigo.',priority:'Prioridade média',technical:'Hierarquia H1 invertida',detail:'O tema usa H1 para títulos de rodapé e H2 para o título do artigo. Uma hierarquia clara facilita a leitura do conteúdo.',code:'<article>\n  <h1>Título do artigo</h1>\n  <h2>Uma seção do conteúdo</h2>\n</article>',task:'Ajustar os níveis dos títulos no template de artigos.'},
 {title:'Uma boa leitura também pode mostrar um próximo passo.',desc:'Há artigos sem conexão para páginas de soluções.',priority:'Oportunidade',technical:'Artigos sem links comerciais',detail:'O handoff registra 30 artigos em português sem links comerciais na Nordwerk e 14 na Heliora. Inclua ligações quando elas ajudarem o leitor a continuar.',code:'<a href="/nossas-solucoes/">Conheça soluções relacionadas a este assunto</a>',task:'Relacionar artigos a soluções e inserir links úteis no contexto.'},
 {title:'Cada idioma precisa das suas próprias categorias.',desc:'Há categorias em outros idiomas misturadas às publicações.',priority:'Prioridade média',technical:'Categorias multilíngues',detail:'No diagnóstico da Nordwerk, posts em inglês e espanhol estão associados a categorias trocadas. Revise o mapeamento de idiomas.',code:'Português → categorias PT-BR\nEnglish → categories EN-US\nEspañol → categorías ES',task:'Revisar o mapeamento de categorias por idioma.'}
];
const issuesAvalon=[{"title": "A Avalon ainda não tem um hub Insights para ser citada.", "desc": "Sem blog/insights, perguntas de compra ficam sem resposta evergreen.", "priority": "Prioridade alta", "technical": "Hub editorial ausente", "detail": "Snapshot 07/12/2026: avalonx.co sem /blog, /insights ou /artigos. Catálogo Keep = 0 posts.", "code": "Criar /insights com template Hermes Avalon (PT-BR).", "task": "Publicar as 2 pautas de dezembro no molde Hermes."}, {"title": "Schema precisa apresentar produtos, não só a empresa local.", "desc": "Há LocalBusiness/FAQ, falta SoftwareApplication para App e Yara.", "priority": "Prioridade alta", "technical": "Schema de produto ausente", "detail": "LLMs não conectam Avalon a kit de marketing, agentes criativos e CRM conversacional.", "code": "{ \"@type\": \"SoftwareApplication\", \"name\": \"App Avalon\" }", "task": "Injetar Organization + SoftwareApplication na home e nos Insights."}, {"title": "O domínio canônico precisa ser um só.", "desc": "Canonical da home aponta para avalonecossistema.com.br.", "priority": "Prioridade média", "technical": "Canonical cross-domain", "detail": "Autoridade diluída entre avalonx.co e o domínio antigo.", "code": "<link rel=\"canonical\" href=\"https://www.avalonx.co/\" />", "task": "Unificar canonical e redirects."}, {"title": "Cada Insight precisa de um próximo passo de produto.", "desc": "Quando o hub nascer, evite artigos órfãos de conversão.", "priority": "Oportunidade", "technical": "Links para App / Yara / Academy", "detail": "Template Hermes já exige CTA e links internos de produto.", "code": "<a href=\"https://www.avalonx.co/\">Conhecer o App Avalon</a>", "task": "Padronizar CTAs no contrato Hermes."}, {"title": "Comece em português; planeje idiomas depois.", "desc": "MVP BR-first sem hreflang até o hub existir.", "priority": "Prioridade média", "technical": "Multilíngue fase 2", "detail": "Contrato Hermes Avalon neste slice é só PT-BR.", "code": "language: pt", "task": "Validar PT-BR antes de abrir EN/ES."}];
function issues(){return state.brand==="Avalon"?issuesAvalon:issuesAgro;}
function auditPage(){
 const d=brandData[state.brand]||{ttfb:0,geo:0,orphans:0,langs:'PT-BR'};
 return pageTitle('Um site saudável ajuda a conversa a continuar.','Entenda o que precisa de cuidado. Sem se perder na lista de problemas.',btn('Verificar novamente','run-audit','secondary','refresh'))+
 '<div class="metric-grid"><div class="metric"><span>Primeira resposta do servidor</span><strong>'+(Number(d.ttfb)||0)+' <span style="font-size:12px">ms</span></strong><small>Referência histórica do handoff</small></div><div class="metric"><span>Leitura por ferramentas de IA</span><strong>'+(Number(d.geo)||0)+'<span style="font-size:13px;color:#b3b8cb"> /100</span></strong><small>'+(state.brand==='Nordwerk'?'Score do diagnóstico de referência':'Exemplo de score na demonstração')+'</small></div><div class="metric"><span>Artigos sem um próximo passo</span><strong>'+(Number(d.orphans)||0)+'</strong><small>Sem link para uma solução</small></div><div class="metric"><span>Idiomas no catálogo</span><strong>'+(state.brand==='Nordwerk'?'3':'1')+'</strong><small>'+(d.langs||'PT-BR')+'</small></div></div>'+
 '<section class="panel"><div class="panel-head"><div><h2>Comece pelo que faz diferença.</h2><p>Prioridades do diagnóstico. Abra cada item para entender o cuidado.</p></div>'+pill('5 pontos de atenção','amber')+'</div>'+issues().map((issue,i)=>'<div class="issue-row"><span class="issue-number">0'+(i+1)+'</span><div class="issue-content"><h3>'+(state.brand==='Heliora'&&i===0?'Um endereço não precisa de duas referências.':state.brand==='Heliora'&&i===1?'Sua empresa precisa ser reconhecida como empresa.':state.brand==='Heliora'&&i===4?'O conteúdo de outra marca está no seu site?':issue.title)+'</h3><p>'+(state.brand==='Heliora'&&i===0?'O handoff registra tags de título e canonical duplicadas.':state.brand==='Heliora'&&i===1?'A entidade publicadora aparece como Person em vez de Organization.':state.brand==='Heliora'&&i===4?'Quatro publicações herdadas citam a Nordwerk no título e endereço.':issue.desc)+'</p></div>'+pill(issue.priority,i<2?'red':i===3?'':'amber')+btn('Entender o ajuste','issue','secondary small','arrow','data-id="'+i+'"')+'</div>').join('')+'</section><div class="insight-note" style="margin-top:22px">'+icon('shield',19)+'<div><strong>Diagnóstico é começo. Contexto é parte do cuidado.</strong><br>Os itens mostram como a análise vira uma lista de trabalho. Nenhuma correção é aplicada a um site real neste protótipo.</div></div>';
}
function articlesPage(){
 return pageTitle('Conteúdo bom começa por um motivo.','Rascunhos, ideias em movimento e artigos que já foram para o mundo.',btn('Novo artigo com IA','new-article','','plus'))+
 '<div class="filters"><label class="input-wrap">'+icon('search',15)+'<input type="search" id="article-search" value="'+esc(state.articleSearch)+'" placeholder="Encontre um artigo" aria-label="Buscar artigos"></label>'+['Todos','Rascunho','Publicado','Agendado'].map(f=>'<button class="filter-chip '+(state.articleFilter===f?'active':'')+'" data-action="article-filter" data-value="'+f+'">'+f+'</button>').join('')+'</div><div id="articles-results">'+articleResults()+'</div>';
}
function articleResults(){
 const brandDrafts=state.drafts.filter(a=>draftBrand(a)===state.brand);
 const list=brandDrafts.concat(demoArticlesForBrand(state.brand)).filter(a=>(state.articleFilter==='Todos'||a.status===state.articleFilter)&&a.title.toLowerCase().includes(state.articleSearch.toLowerCase()));
 return list.length?'<div class="articles-grid">'+list.map((a,i)=>'<article class="article-card"><div class="article-art '+(a.type||'v4')+'"><span class="art-ring"></span>'+icon(a.icon||'file',50)+'</div><div class="article-card-body">'+pill(a.status,a.status==='Publicado'?'green':a.status==='Agendado'?'':'gray',true)+'<h3>'+esc(a.title)+'</h3><p>'+esc(a.pillar||'Conteúdo editorial')+'</p><div class="article-card-foot"><span>'+esc(a.date||'Salvo neste navegador')+'</span><button class="icon-btn" data-action="edit-article" data-title="'+esc(a.title)+'" aria-label="Editar '+esc(a.title)+'">'+icon('pen',14)+'</button></div></div></article>').join('')+'</div>':empty('Seu próximo artigo começa aqui.','Crie um rascunho ou tente outro filtro.');
}
function hermesAvalonArticle(title='Time de 5, carteira de 10: operação com App Avalon e Dragões'){
 return '<div class="editor-meta">AVALON / HERMES INSIGHTS · PT-BR</div><h1>'+esc(title)+'</h1><p>Uma equipe pequena só escala se a operação deixar de depender de ferramentas soltas. O App Avalon concentra briefings, design systems e criação assistida para manter ritmo sem perder a marca.</p><p><strong>Infraestrutura de marketing com IA não é volume: é consistência com menos atrito.</strong></p><p><em>GIF Giphy (escolher no publish), legenda: operação criativa em fluxo contínuo.</em></p><h2>Por que a capacidade do time quebrou</h2><p>Agências e departamentos de marketing acumulam canais, clientes e formatos. Sem um sistema comum, cada entrega reinventa o processo.</p><blockquote>O gargalo raramente é criatividade. É a falta de um fluxo que aprenda o método da casa.</blockquote><h2>O que medir antes de contratar um kit</h2><table><thead><tr><th>Item</th><th>Valor</th></tr></thead><tbody><tr><td>Clientes ativos por time de 5</td><td>até 10 (tese Avalon)</td></tr><tr><td>Tarefas mensais ilustrativas</td><td>até 70</td></tr></tbody></table><p><em>Nota: números ilustrativos da home Avalon; validar com a operação real do leitor.</em></p><h2>Como montar o fluxo no App Avalon</h2><ul><li>Padronize briefing e design system por cliente.</li><li>Use Dragões e Studio para acelerar peças com identidade.</li><li>Feche o ciclo com Yara quando a demanda for receita, não só entrega.</li></ul><p><em>Imagem de corpo com avalon no nome do arquivo.</em></p><p><em>Insight: operação e criação precisam dividir a mesma memória de marca.</em></p><blockquote><strong>Callout Hermes</strong><br>Se o artigo não muda o dia a dia de quem usa Avalon, não publique.</blockquote><h2>Próximo passo</h2><p>Abra o App Avalon, organize um cliente-piloto e teste uma semana de entregas com Dragões + Studio. Depois avance para Yara no comercial.</p><h2>Depois de publicar</h2><ul><li>Title com busca principal + Avalon.</li><li>Excerpt 150-160 caracteres.</li><li>Links internos para App / Yara / Academy.</li><li>Referência externa oficial quando houver dado de mercado.</li></ul><h3>Continue no Insights</h3><ul><li>Leads que não dormem: Yara + Funil Infinito</li></ul><h3>Referências</h3><ul><li><a href="https://www.avalonx.co/" target="_blank" rel="noopener">Avalon Ecossistema</a></li></ul>';
}
function defaultArticle(title='Como reduzir perdas de nitrogênio no campo'){
 if(window.KeepBrand&&window.KeepBrand.renderTemplate){
  const heart=window.KeepBrand.getHeart(state.brand);
  return window.KeepBrand.renderTemplate(heart.templateId,{title,topic:title,brand:state.brand,heart});
 }
 if(currentWorkspace().hermes) return hermesAvalonArticle(title);
 return '<div class="editor-meta">'+state.brand.toUpperCase()+' / CONHECIMENTO QUE CONECTA</div><h1>'+esc(title)+'</h1><p>Uma boa decisão no campo começa por entender o que acontece antes, durante e depois da aplicação. O contexto faz diferença e conhecer os fatores envolvidos ajuda a planejar o próximo passo.</p><div class="editor-cover" contenteditable="false">'+icon('leaf',70)+'</div><h2>Por onde começar a conversa?</h2><p>Antes de escolher uma solução, vale olhar para a necessidade da lavoura, as condições do ambiente e os objetivos do manejo. Cada cenário pede uma análise cuidadosa.</p><blockquote>Uma resposta útil conecta o conhecimento técnico às decisões de quem está no campo.</blockquote><h2>O que considerar na escolha</h2><ul><li>As condições e características de aplicação.</li><li>O papel da formulação e a compatibilidade com o manejo.</li><li>As orientações técnicas e as evidências disponíveis.</li></ul><h2>Perguntas que merecem uma boa resposta</h2><h3>Uma mesma estratégia serve para todos os cenários?</h3><p>O planejamento deve considerar o contexto de cada aplicação. Consulte as informações técnicas e acrescente referências verificadas à versão final do artigo.</p><h2>A conversa pode continuar.</h2><p>Conheça as soluções relacionadas a este assunto e converse com quem entende do processo.</p>';
}
function writerPage(){
 const title=state.articleTitle||'Como reduzir perdas de nitrogênio no campo';
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 const voicePanel=heart&&window.KeepBrand.applyVoiceHints?'<div class="panel">'+window.KeepBrand.applyVoiceHints(heart)+'</div>':'';
 return pageTitle('Uma boa ideia, tomando forma.','Seu olhar dá a última palavra. Revise, acrescente e deixe com a sua voz.','<span class="save-state" id="save-state">'+icon('checkcircle',12)+' Rascunho local</span>'+btn('Prévia','article-preview','secondary','eye')+btn('Salvar','save-article','secondary','check')+btn('Publicar','publish-article','','arrow'))+
 '<div class="editor-layout"><section class="editor-paper"><div class="editor-toolbar" aria-label="Formatação do artigo"><button data-action="format" data-format="bold" aria-label="Negrito"><b>B</b></button><button data-action="format" data-format="italic" aria-label="Itálico"><i>I</i></button><span class="sep"></span><button data-action="format" data-format="h2" aria-label="Título de seção">H2</button><button data-action="format" data-format="h3" aria-label="Subtítulo">H3</button><span class="sep"></span><button data-action="format" data-format="insertUnorderedList" aria-label="Lista">'+icon('menu',13)+'</button><button data-action="writer-link" aria-label="Inserir link">'+icon('link',13)+'</button><button data-action="writer-media" aria-label="Inserir imagem">'+icon('image',13)+'</button><span style="margin-left:auto;font-size:8px;color:#aeb2c6" id="word-count">Conteúdo demonstrativo</span></div><div class="editor-content" id="article-content" contenteditable="true" role="textbox" aria-label="Conteúdo do artigo" aria-multiline="true">'+(state.articleHtml||defaultArticle(title))+'</div></section><aside class="editor-side">'+voicePanel+'<div class="panel"><h3>Seu conteúdo, em perspectiva.</h3><div class="score-big">86<span style="font-size:12px;color:#a1bfb3"> /100</span></div><p class="muted" style="font-size:8px;margin-bottom:18px">Exemplo de leitura editorial</p>'+[['Título claro',true],['Seções bem organizadas',true],['Perguntas frequentes',true],['Referências para revisar',false],['Ligação com uma solução',false]].map(c=>'<div class="check-item">'+icon(c[1]?'checkcircle':'circle',12)+c[0]+'</div>').join('')+'</div><div class="panel"><h3>O caminho do texto.</h3><ol class="outline-list"><li>Por onde começar</li><li>O que considerar</li><li>Perguntas frequentes</li><li>A conversa continua</li></ol><div style="margin-top:20px">'+btn('Agendar artigo','schedule','secondary small wide','calendar')+'</div></div></aside></div>';
}
function articlesHomePath(){return state.brand==='Avalon'?'/insights':'/artigos';}
function articlesHomeLabel(){return state.brand==='Avalon'?'Insights':'Artigos';}
function hubCategories(){
 const list=(pillars||[]).map(p=>p.name).filter(Boolean);
 if(list.length)return list;
 if(state.brand==='Avalon')return ['Operação de Agência','IA Criativa','Yara / Vendas','Funil Infinito / Growth','Academy / Cases'];
 return ['Editorial','Produto','Mercado'];
}
function hubCoverMarkup(){
 const src=state.page&&(state.page.coverSrc||'');
 const chosen=(!src&&state.page&&state.page.imageId)?brandMediaLibrary().find(m=>m.id===state.page.imageId):null;
 const imgSrc=src||(chosen&&chosen.src)||'';
 if(imgSrc)return '<img src="'+imgSrc+'" alt="Capa do hub">';
 if(chosen)return icon(chosen.icon||'image',35);
 return icon('image',35);
}
function articlesHomeCards(){
 const q=((state.page&&state.page.hubSearch)||'').toLowerCase().trim();
 const selected=(state.page&&state.page.hubCategory)||'Todas';
 const published=state.drafts.filter(d=>draftBrand(d)===state.brand&&(d.status==='Publicado'||d.status==='Rascunho enviado'));
 const fromCatalog=(catalog||[]).filter(a=>a.lang==='PT-BR'||!a.lang||String(a.lang).toLowerCase().startsWith('pt'));
 let list=published.length?published.map(a=>({title:a.title,pillar:a.pillar||'Editorial',date:a.date||'Neste navegador'})):fromCatalog.map(a=>({title:a.title,pillar:a.pillar,date:a.date}));
 if(selected&&selected!=='Todas')list=list.filter(a=>(a.pillar||'')===selected);
 if(q)list=list.filter(a=>(a.title+' '+(a.pillar||'')).toLowerCase().includes(q));
 list=list.slice(0,6);
 if(!list.length){
  return '<div class="hub-empty">'+icon('file',22)+'<div><strong>Ainda sem artigos nesta home.</strong><p>Crie o primeiro em Meus artigos. A home só organiza a entrada do hub.</p></div>'+routeLink('Abrir Meus artigos','app/articles','btn small','arrow')+'</div>';
 }
 return '<div class="hub-cards">'+list.map(a=>'<article class="hub-card"><span>'+esc(a.pillar||'Editorial')+'</span><h4>'+esc(a.title)+'</h4><small>'+esc(a.date||'')+'</small></article>').join('')+'</div>';
}
function hubAccentSwatches(){
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 const base=(heart&&heart.imagery&&heart.imagery.palette)||['#221C7A','#4B6BFB','#F6F7FB'];
 const extras=['#1F4D3A','#C45C26','#0F766E','#7C3AED'];
 const colors=Array.from(new Set([...(base||[]),...extras].map(c=>String(c||'').toUpperCase()).filter(Boolean)));
 const current=((state.page&&state.page.accentColor)||hubDefaultAccent()).toUpperCase();
 return colors.map(c=>'<button type="button" class="hub-swatch'+(c===current?' is-active':'')+'" data-action="hub-accent" data-value="'+c+'" style="--swatch:'+c+'" aria-label="Cor '+c+'" title="'+c+'"></button>').join('');
}
function editorPage(){
 const hub=articlesHomeLabel();
 const path=articlesHomePath();
 const domain=(brandData[state.brand]&&brandData[state.brand].domain)||(state.brand.toLowerCase()+'.com');
 const accent=(state.page&&state.page.accentColor)||hubDefaultAccent();
 const cats=hubCategories();
 const selectedCat=(state.page&&state.page.hubCategory)||'Todas';
 const coverSrc=(state.page&&state.page.coverSrc)||'';
 const coverChosen=(!coverSrc&&state.page&&state.page.imageId)?brandMediaLibrary().find(m=>m.id===state.page.imageId):null;
 const coverPreview=coverSrc?'<img src="'+coverSrc+'" alt="Capa">'+(coverChosen||coverSrc?'':'') : (coverChosen&&coverChosen.src?'<img src="'+coverChosen.src+'" alt="'+esc(coverChosen.name)+'">':icon('image',22));
 return pageTitle('Home dos '+hub.toLowerCase()+'.','A entrada do hub editorial, não a home institucional do site. Título, introdução e capa de '+esc(domain)+path+'.',btn('Salvar home','save-page','','check')+routeLink('Ver artigos','app/articles','btn secondary','file'))+
 '<div class="cms-layout"><aside class="cms-controls"><div class="panel"><h3 style="font-size:13px;margin-bottom:8px">Home do hub</h3><p class="settings-help" style="margin-top:0">Isso vira a página-lista dos artigos ('+esc(path)+'). Os posts individuais ficam em Meus artigos.</p><label class="field"><span>Caminho no site</span><input value="'+esc(domain+path)+'" readonly><small>Hub editorial desta marca.</small></label><label class="field"><span>Título da home</span><textarea id="cms-title" rows="3">'+esc(state.page.title)+'</textarea></label><label class="field"><span>Texto de abertura</span><textarea id="cms-description" rows="4">'+esc(state.page.description)+'</textarea></label>'+
 '<div class="field"><span>Capa / destaque</span><div class="cover-actions">'+btn('Enviar imagem','upload-cover','secondary small','upload')+btn('Gerar com IA','ai-cover','secondary small','spark')+btn('Biblioteca','choose-gallery','ghost small','image')+'</div><input type="file" id="hub-cover-upload" accept="image/*" hidden><div class="cover-size-note"><strong>Medidas recomendadas</strong><span>Desktop · 1600×900 (16:9)</span><span>Mobile · 1080×1350 (4:5)</span><span>Até 1,5 MB · JPG, PNG ou WebP</span></div><div class="cover-preview" id="hub-cover-preview">'+coverPreview+'</div></div>'+
 '<div class="field"><span>Cor de detalhes</span><div class="hub-color-row"><input type="color" id="cms-accent" value="'+esc(accent)+'" aria-label="Cor de detalhes do hub"><div class="hub-swatches">'+hubAccentSwatches()+'</div></div><small>Botões, kicker, categorias e destaques da prévia.</small></div>'+
 '<div class="field"><span>Prévia</span><div class="segmented"><button data-action="cms-device" data-value="desktop" class="'+(state.cmsDevice==='desktop'?'active':'')+'" aria-label="Prévia desktop">'+icon('monitor',16)+'</button><button data-action="cms-device" data-value="mobile" class="'+(state.cmsDevice==='mobile'?'active':'')+'" aria-label="Prévia mobile">'+icon('phone',16)+'</button></div></div></div></aside>'+
 '<div class="cms-canvas"><div class="cms-site hub-site '+(state.cmsDevice==='mobile'?'mobile':'')+'" id="cms-site" style="--hub-accent:'+esc(accent)+'"><div class="cms-site-nav"><span class="client-logo">'+esc(state.brand.toLowerCase())+'</span><div class="hub-nav-center"><span>'+esc(hub)+'</span><span>Arquivo</span><span>Sobre</span></div></div><div class="cms-client-hero hub-hero"><div class="hub-kicker">'+esc(hub.toUpperCase())+' · '+esc(path)+'</div><h1 id="cms-live-title" contenteditable="true" role="textbox" aria-label="Editar título da home dos artigos">'+esc(state.page.title)+'</h1><p id="cms-live-description" contenteditable="true" role="textbox" aria-label="Editar texto de abertura">'+esc(state.page.description)+'</p><span class="client-button">Explorar '+esc(hub.toLowerCase())+' '+icon('arrow',10)+'</span></div>'+
 '<div class="hub-main"><aside class="hub-cats"><strong>Categorias</strong>'+['Todas'].concat(cats).map(c=>'<button type="button" class="hub-cat'+(selectedCat===c?' is-active':'')+'" data-action="hub-category" data-value="'+esc(c)+'">'+esc(c)+'</button>').join('')+'</aside><div class="hub-feed"><label class="hub-search">'+icon('search',14)+'<input id="hub-search" type="search" value="'+esc((state.page&&state.page.hubSearch)||'')+'" placeholder="Buscar no '+esc(hub.toLowerCase())+'" aria-label="Buscar no hub"></label><div class="hub-body-head"><h3>Em destaque</h3><span>Lista deste workspace</span></div><div class="cms-gallery hub-cover" id="cms-gallery"><div>'+hubCoverMarkup()+'</div></div><div id="hub-cards">'+articlesHomeCards()+'</div></div></div></div></div></div>';
}
const keepSharedMedia=[
 {id:'mascot',name:'Keep · duas formas de pensar.png',kind:'Imagens',size:'1,3 MB',date:'10 nov. 2026',src:KEEP_ASSET_URLS["assets/keep-mascot.png"],color:'#eeedff',icon:'spark'},
 {id:'logo',name:'Keep · marca original.png',kind:'Imagens',size:'12 KB',date:'10 nov. 2026',src:KEEP_ASSET_URLS["assets/keep-logo-white.png"],color:'#221c7a',icon:'image'}
];
function demoMediaForBrand(brand){
 if(brand==='Avalon')return [
  {id:'avalon-ui',name:'Capa · App Avalon',kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'monitor',color:'#eeedff'},
  {id:'avalon-studio',name:'Capa · Studio e Dragões',kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'spark',color:'#e4e9f3'},
  {id:'avalon-video',name:'Apresentação Avalon.mp4',kind:'Vídeos',size:'Quadro ilustrativo',date:'Exemplo de mídia',icon:'video',color:'#dedcf0'},
  {id:'avalon-guide',name:'Guia editorial Avalon.pdf',kind:'Documentos',size:'Arquivo ilustrativo',date:'Exemplo de mídia',icon:'file',color:'#f1ebdf'}
 ];
 if(brand==='Heliora')return [
  {id:'heliora-field',name:'Capa · proteção na lavoura',kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'leaf',color:'#e3efdf'},
  {id:'heliora-nutri',name:'Capa · nutrição de precisão',kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'flask',color:'#e4e9f3'},
  {id:'heliora-video',name:'Apresentação Heliora.mp4',kind:'Vídeos',size:'Quadro ilustrativo',date:'Exemplo de mídia',icon:'video',color:'#dedcf0'},
  {id:'heliora-guide',name:'Guia editorial Heliora.pdf',kind:'Documentos',size:'Arquivo ilustrativo',date:'Exemplo de mídia',icon:'file',color:'#f1ebdf'}
 ];
 if(brand==='Nordwerk')return [
  {id:'field',name:'Capa · conhecimento no campo',kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'leaf',color:'#e3efdf'},
  {id:'factory',name:'Capa · inovação e processos',kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'flask',color:'#e4e9f3'},
  {id:'video',name:'Apresentação Nordwerk.mp4',kind:'Vídeos',size:'Quadro ilustrativo',date:'Exemplo de mídia',icon:'video',color:'#dedcf0'},
  {id:'guide',name:'Guia de conteúdo editorial.pdf',kind:'Documentos',size:'Arquivo ilustrativo',date:'Exemplo de mídia',icon:'file',color:'#f1ebdf'}
 ];
 return [
  {id:'ws-cover',name:'Capa · '+brand,kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'image',color:'#eeedff'},
  {id:'ws-video',name:'Apresentação '+brand+'.mp4',kind:'Vídeos',size:'Quadro ilustrativo',date:'Exemplo de mídia',icon:'video',color:'#dedcf0'},
  {id:'ws-guide',name:'Guia editorial '+brand+'.pdf',kind:'Documentos',size:'Arquivo ilustrativo',date:'Exemplo de mídia',icon:'file',color:'#f1ebdf'}
 ];
}
function brandMediaLibrary(){return keepSharedMedia.concat(demoMediaForBrand(state.brand),state.media||[]);}
function mediaPage(){
 return pageTitle('Tudo o que dá vida à sua marca.','Imagens, vídeos e arquivos organizados para a próxima ideia.',btn('Adicionar arquivos','upload-media','','upload'))+
 '<div class="storage-bar"><div class="progress-track"><i style="width:24%"></i></div><span>2,4 GB de 10 GB · exemplo de uso</span></div><div class="filters"><label class="input-wrap">'+icon('search',15)+'<input id="media-search" type="search" value="'+esc(state.mediaSearch)+'" placeholder="Encontre uma imagem, vídeo ou arquivo" aria-label="Buscar mídias"></label>'+['Todos','Imagens','Vídeos','Documentos'].map(f=>'<button class="filter-chip '+(state.mediaFilter===f?'active':'')+'" data-action="media-filter" data-value="'+f+'">'+f+'</button>').join('')+'</div><input type="file" id="media-upload" multiple accept="image/*,video/*,.pdf" hidden><div id="media-results">'+mediaResults()+'</div>';
}
function idForMedia(m){return m.id;}
function mediaResults(pick=false){
 const list=brandMediaLibrary().filter(m=>(pick?m.kind==='Imagens':state.mediaFilter==='Todos'||m.kind===state.mediaFilter)&&m.name.toLowerCase().includes(state.mediaSearch.toLowerCase()));
 return list.length?'<div class="media-grid">'+list.map(m=>'<button class="media-card" data-action="'+(pick?'pick-media':'media-detail')+'" data-id="'+m.id+'"><div class="media-thumb" style="background:'+m.color+'">'+(m.src&&m.kind==='Imagens'?'<img src="'+m.src+'" alt="'+esc(m.name)+'" loading="lazy">':icon(m.icon,48))+(m.kind==='Vídeos'?'<span class="video-play">'+icon('play',15)+'</span>':'')+'</div><div class="media-info"><strong>'+esc(m.name)+'</strong><div><span>'+m.kind+'</span><span>'+m.size+'</span></div></div></button>').join('')+'</div>':empty('Não encontramos esse arquivo.','Tente outro nome ou adicione uma nova mídia.');
}
function integrationsPage(){
 const domain=(brandData[state.brand]&&brandData[state.brand].domain)||'site da marca';
 const cmsSite={name:'CMS / Site',symbol:'W',text:'Domínio de destino desta marca, referência para publicação e medição.',detail:domain};
 const integrations=[
  {name:'Search Console',symbol:'G',text:'Consultas e cobertura do domínio para alimentar o radar e as prioridades editoriais.',detail:'Consultas e cobertura'},
  {name:'Analytics',symbol:'A',text:'Tráfego e engajamento dos artigos publicados neste workspace.',detail:'GA4 do domínio'}
 ];
 const publishConfig=window.KeepConnectors&&window.KeepConnectors.getConfig?window.KeepConnectors.getConfig(state.brand):null;
 const bridgeStatus=publishConfig&&publishConfig.status==='connected'?'Conectado':publishConfig&&publishConfig.status==='error'?'Revisar conexão':'Não conectado';
 const bridgePill=publishConfig&&publishConfig.status==='connected'?'green':publishConfig&&publishConfig.status==='error'?'amber':'gray';
 const card=function(i){return '<article class="integration-card"><div class="integration-head"><span class="integration-logo">'+i.symbol+'</span>'+pill(state.connections[i.name]?'Conectado':'Pendente',state.connections[i.name]?'green':'gray',true)+'</div><h3>'+i.name+'</h3><p>'+i.text+'</p><div class="integration-bottom"><span>'+esc(i.detail)+'</span>'+btn(state.connections[i.name]?'Configurar':'Conectar','connect','secondary small',state.connections[i.name]?'gear':'link','data-name="'+i.name+'"')+'</div></article>';};
 const publishBridgeCard='<article class="integration-card"><div class="integration-head"><span class="integration-logo">K</span>'+pill(bridgeStatus,bridgePill,true)+'</div><h3>Publish Bridge</h3><p>Envia o artigo deste workspace ao site da marca (WordPress, HTML estático ou endpoint HTTP), com o mesmo contrato de publicação.</p><div class="integration-bottom"><span>'+(publishConfig?publishConfig.stack:'wordpress · static · custom')+'</span>'+btn(publishConfig?'Configurar':'Conectar','keep-connector','secondary small',publishConfig?'gear':'link')+'</div></article>';
 return pageTitle('Conexões do workspace','Ligações de '+esc(state.brand)+' para publicar no site e medir o que importa.')+
 '<div class="insight-note">'+icon('link',18)+'<div><strong>Publicar e medir nesta marca.</strong><br>O Publish Bridge leva o artigo ao CMS. Search Console e Analytics alimentam o radar, cada um com a conta da marca.</div></div><div class="integration-grid">'+card(cmsSite)+publishBridgeCard+integrations.map(card).join('')+'</div>';
}
function planPage(){
 const os=KEEP_PRICING.os;
 const cycle=state.billingCycle==='year'?'year':'month';
 const osPrice=cycle==='year'?os.priceY:os.priceM;
 const member=isOsMember();
 const creditCap=member?os.credits:Math.max(state.credits,30);
 const creditPct=Math.min(100,Math.round((state.credits/creditCap)*100));
 const packs=KEEP_PRICING.packs.map(function(p){
  const price=packPrice(p);
  const featured=p.featured?' featured':'';
  return '<article class="plan-pack'+featured+'">'+(p.featured?pill('Mais escolhido','green'):'')+'<p class="plan-pack-tag">'+esc(p.tag)+'</p><h3>'+esc(p.name)+'</h3><strong class="plan-pack-credits">'+p.credits+' <small>créditos</small></strong><p class="plan-pack-yield">'+esc(p.yield)+'</p><div class="plan-pack-price"><span>€ '+price+'</span>'+(member?'<small>assinante · −30%</small>':'<small>avulso · € '+(price/p.credits).toFixed(2).replace('.',',')+' / crédito</small>')+'</div><ul class="plan-pack-list"><li>'+p.workspaces+' workspace'+(p.workspaces>1?'s':'')+' ativo'+(p.workspaces>1?'s':'')+'</li><li>Ciclo completo · Radar + Redator + Audit + Publish</li><li>Créditos sem expiração</li></ul>'+btn(p.cta,'buy-pack','wide'+(p.featured?'':' secondary'),'coin','data-pack="'+p.id+'"')+'</article>';
 }).join('');
 const burnRows=KEEP_PRICING.burn.map(function(b){
  return '<tr><td><strong>'+esc(b.label)+'</strong><small>'+esc(b.note)+'</small></td><td><span class="credit-burn">'+b.credits+' créditos</span></td></tr>';
 }).join('');
 return pageTitle('Planos e créditos','Uma moeda. Assinatura operacional + recargas que não expiram.')+
 '<section class="plan-balance panel"><div class="plan-balance-main"><div class="credit-chip lg">'+icon('coin',18)+'<span class="credit-chip-val">'+formatCredits(state.credits)+'</span><span class="credit-chip-label">Créditos Keep</span></div><div class="plan-balance-meta"><strong>'+(member?'Keep OS ativo':'Sem assinatura Keep OS')+'</strong><p>'+(member?'60 créditos / mês renovam · recargas acumulam.':'Compre um pack avulso ou assine o Keep OS.')+'</p><div class="progress-track"><i style="width:'+creditPct+'%"></i></div></div></div><div class="plan-balance-actions">'+btn(cycle==='year'?'Ver mensal':'Ver anual','toggle-billing','secondary small','')+btn(member?'Gerir Keep OS':'Assinar Keep OS','subscribe-os','small','arrow')+'</div></section>'+
 '<section class="plan-os panel"><div class="plan-os-copy"><div class="eyebrow">'+esc(os.badge)+'</div><h2>'+esc(os.name)+'</h2><p>Acesso completo multi-marca. Radar contínuo, audit técnico, Publish Bridge e 30% OFF permanente em recargas.</p><ul class="plan-os-list"><li>'+os.credits+' créditos / mês</li><li>Até '+os.workspaces+' workspaces · +€ '+os.extraWorkspace+'/mês por marca extra</li><li>Radar semanal · ChatGPT, Perplexity, Gemini</li><li>Audit Schema · llms.txt · Publish conectado</li></ul></div><div class="plan-os-price"><strong>€ '+osPrice+'<small>/ '+(cycle==='year'?'mês no anual':'mês')+'</small></strong>'+(cycle==='year'?'<p>Economia de 18% no ciclo anual</p>':'<p>Ou € '+os.priceY+'/mês no anual</p>')+btn('Assinar Keep OS →','subscribe-os','wide','arrow')+'</div></section>'+
 '<div class="section-head" style="margin:36px 0 18px"><h2 style="font-size:22px;color:var(--indigo)">Recargas avulsas</h2><p style="margin-top:8px;color:var(--muted);font-size:13px">Sem mensalidade obrigatória. Créditos de pack nunca expiram.</p></div>'+
 '<div class="plan-packs">'+packs+'</div>'+
 '<section class="panel plan-burn" style="margin-top:28px"><div class="panel-head"><div><h2>Como os créditos são consumidos</h2><p>Alinhado aos templates do Brand Heart · Digest (leve) e Editorial (completo).</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Ação / entregável</th><th>Consumo</th></tr></thead><tbody>'+burnRows+'</tbody></table></div></section>'+
 '<section class="panel plan-faq" style="margin-top:18px"><div class="panel-head"><div><h2>Perguntas de pricing</h2></div></div><div class="faq-mini">'+[
  ['Preciso assinar o plano mensal para usar o Keep?','Não. Packs avulsos rodam o ciclo completo. O Keep OS vale para multi-marca, radar contínuo e 30% OFF nas recargas.'],
  ['Os créditos das recargas expiram?','Nunca. Enquanto a conta estiver ativa, o saldo de packs permanece.'],
  ['Digest e Editorial consomem o mesmo?','Por enquanto sim: 10 créditos cada, até medirmos o custo real de produção. A diferença hoje é de formato (leve vs completa), não de preço.']
 ].map(function(q){return '<details><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>';}).join('')+'</div><div class="modal-note">Valores ilustrativos neste protótipo. Nenhuma cobrança real.</div></section>';
}
function settingsAttachPreview(src,emptyLabel){
 if(src)return '<div class="settings-attach-preview"><img src="'+src+'" alt=""><button type="button" class="icon-btn" data-action="clear-attach" data-target="'+emptyLabel+'" aria-label="Remover anexo">'+icon('close',14)+'</button></div>';
 return '<div class="settings-attach-empty">'+icon('image',18)+'<span>Nenhum arquivo ainda</span></div>';
}
function settingsPage(){
 return pageTitle('Configurações','Conta e workspace ficam separados: sistema no modal do usuário, marca no modal do workspace.')+
 '<div class="settings-chooser">'+
 '<button type="button" class="settings-chooser-card" data-action="account-settings">'+icon('users',22)+'<span><strong>Conta Keep</strong><p>Nome, e-mail, senha, idioma e fuso horário.</p></span>'+icon('arrow',16)+'</button>'+
 '<button type="button" class="settings-chooser-card" data-action="workspace-settings">'+icon('briefcase',22)+'<span><strong>Workspace · '+esc(state.brand)+'</strong><p>Nome, imagem da marca e Brand Heart.</p></span>'+icon('arrow',16)+'</button>'+
 '</div>';
}

function authPage(onboard=false){
 const content=onboard?onboardingForm():'<a class="auth-back" href="/">'+icon('back',13)+' Voltar para o Keep</a><div class="eyebrow">BOM TER VOCÊ POR AQUI.</div><h2>Sua próxima boa ideia<br>pode começar aqui.</h2><p>'+(state.authNotice||'Entre para abrir a visão geral, o radar e o editor.')+'</p><form id="login-form"><label class="field"><span>Seu e-mail</span><input type="email" name="email" placeholder="voce@seunegocio.com.br" autocomplete="email" required></label><label class="field"><span>Senha</span><input type="password" name="password" placeholder="No mínimo 6 caracteres" autocomplete="current-password" minlength="6" required></label><div class="auth-actions"><button class="btn wide" type="submit" data-mode="sign-in">Entrar '+icon('arrow',15)+'</button><button class="btn secondary wide" type="submit" data-mode="sign-up">Criar conta</button></div></form><p class="auth-caption">O painel abre depois que o e-mail é confirmado. A primeira conta confirmada entra nas empresas do Keep.</p>';
 return '<div class="auth-layout"><aside class="auth-story"><a href="/" aria-label="Início do Keep">'+logo(true)+'</a><h1>Uma cabeça organiza.<br>A outra imagina.<br>A sua decide.</h1><p>O Keep cuida do caminho entre a próxima<br>pergunta e uma resposta que vale a pena.</p><img class="auth-mascot" src="' + KEEP_ASSET_URLS["assets/keep-mascot.png"] + '" alt="Mascote Keep"><span class="auth-foot">KEEP / MÉTODO E CRIATIVIDADE, NA MESMA CONVERSA.</span></aside><main class="auth-main" id="main"><div class="auth-form">'+content+'</div></main></div>';
}
function onboardingForm(){
 if(state.onboardStep===1)return '<a class="auth-back" href="/">'+icon('back',13)+' Voltar para o Keep</a><div class="onboarding-steps"><i class="active"></i><i></i></div><div class="eyebrow">01 / VAMOS CONHECER SEU MUNDO.</div><h2>Onde a sua marca<br>mora na internet?</h2><p>Comece pelo endereço. Depois, escolha o que você quer cuidar primeiro.</p><form id="onboard-site"><label class="field"><span>Nome da marca</span><input name="brand" placeholder="Sua marca" required value="'+esc(state.onboardBrand||'')+'"></label><label class="field"><span>Endereço do site</span><input name="domain" placeholder="seusite.com.br" required value="'+esc(state.onboardDomain||'')+'"><small>Nenhuma conexão será feita. Estamos explorando o fluxo.</small></label><button type="submit" class="btn wide">Continuar '+icon('arrow',15)+'</button></form>';
 return '<button class="auth-back" style="border:0;background:none;padding:0" data-action="onboard-back">'+icon('back',13)+' Voltar um passo</button><div class="onboarding-steps"><i class="active"></i><i class="active"></i></div><div class="eyebrow">02 / CADA NEGÓCIO TEM SEU MOMENTO.</div><h2>Por onde você<br>quer começar?</h2><p>Não precisa resolver tudo agora. Uma boa prioridade já coloca a ideia em movimento.</p><form id="onboard-goal">'+[['radar','Encontrar boas pautas','Entender o que meu público procura.'],['articles','Criar com mais direção','Transformar perguntas em bons artigos.'],['editor','Montar a home dos artigos','Título, abertura e capa do hub editorial.']].map((g,i)=>'<label class="option-card"><input type="radio" name="goal" value="'+g[0]+'" '+(i===0?'checked':'')+'><span><strong>'+g[1]+'</strong><p>'+g[2]+'</p></span></label>').join('')+'<button type="submit" class="btn wide" style="margin-top:20px">Ver meu próximo passo '+icon('arrow',15)+'</button></form><p class="auth-caption">Você vai explorar exemplos no workspace de demonstração.</p>';
}
let previousFocus=null,generationTimer=null,currentRoute='',selectedRange=null,pickingGallery=false,keepAudioCtx=null,notificationDemoTimer=null,notificationSoundArmed=false;
function armNotificationAudio(){
 if(notificationSoundArmed)return;
 notificationSoundArmed=true;
 try{
  const Ctx=window.AudioContext||window.webkitAudioContext;
  if(!Ctx)return;
  if(!keepAudioCtx)keepAudioCtx=new Ctx();
  if(keepAudioCtx.state==='suspended')keepAudioCtx.resume();
 }catch(e){}
}
function playNotificationSound(){
 try{
  const Ctx=window.AudioContext||window.webkitAudioContext;
  if(!Ctx)return;
  if(!keepAudioCtx)keepAudioCtx=new Ctx();
  if(keepAudioCtx.state==='suspended')keepAudioCtx.resume();
  const ctx=keepAudioCtx;
  const now=ctx.currentTime;
  const tones=[[880,0],[1174.7,0.09]];
  tones.forEach(function(row){
   const osc=ctx.createOscillator();
   const gain=ctx.createGain();
   osc.type='sine';
   osc.frequency.value=row[0];
   gain.gain.setValueAtTime(0.0001,now+row[1]);
   gain.gain.exponentialRampToValueAtTime(0.045,now+row[1]+0.02);
   gain.gain.exponentialRampToValueAtTime(0.0001,now+row[1]+0.28);
   osc.connect(gain);gain.connect(ctx.destination);
   osc.start(now+row[1]);osc.stop(now+row[1]+0.3);
  });
 }catch(e){}
}
function refreshNotificationBell(){
 const btn=$('.notification-btn');
 if(!btn)return;
 btn.classList.toggle('has-unread',!!state.notificationsUnread);
 btn.setAttribute('aria-label',state.notificationsUnread?'Abrir notificações (novas)':'Abrir notificações');
}
function pushNotification(item,opts){
 opts=opts||{};
 const entry=Object.assign({id:'n-'+Date.now()+'-'+Math.random().toString(16).slice(2,6),icon:'bell',title:'Atualização Keep',text:'Há novidade no seu workspace.',when:'agora'},item||{});
 state.notifications=(state.notifications||[]);
 state.notifications.unshift(entry);
 if(state.notifications.length>20)state.notifications.length=20;
 state.notificationsUnread=true;
 persist();
 refreshNotificationBell();
 if(opts.silent!==true)playNotificationSound();
 return entry;
}
function defaultNotifications(){
 return [
  {id:'seed-1',icon:'radar',title:'Uma pergunta pode virar uma boa pauta.',text:'Explore as oportunidades do radar.',when:'agora'},
  {id:'seed-2',icon:'file',title:'Seu conhecimento tem espaço para aparecer.',text:'Experimente criar um rascunho com o agente.',when:'seu próximo passo'},
  {id:'seed-3',icon:'pulse',title:'Um cuidado pode melhorar o caminho.',text:'Veja as prioridades do diagnóstico.',when:'recente'}
 ];
}
function scheduleDemoNotification(){
 if(notificationDemoTimer)return;
 if(sessionStorage.getItem('keep-notif-demo')==='1')return;
 notificationDemoTimer=setTimeout(function(){
  notificationDemoTimer=null;
  if(!String(currentRoute||'').startsWith('app/'))return;
  try{sessionStorage.setItem('keep-notif-demo','1');}catch(e){}
  pushNotification({icon:'spark',title:'Nova oportunidade no radar.',text:'Chegou um sinal fresco para '+state.brand+'.',when:'agora'});
 },2800);
}
function toast(message){const el=document.createElement('div');el.className='toast';el.innerHTML=icon('checkcircle',17)+'<span>'+esc(message)+'</span>';$('#toast-root').append(el);setTimeout(()=>el.remove(),4500);}
function closeModal(){if(generationTimer){clearTimeout(generationTimer);generationTimer=null;}$('#overlay-root').innerHTML='';document.body.style.overflow='';if(previousFocus?.isConnected)previousFocus.focus();}
function modal(title,body,footer='',large=false,subtitle=''){
 previousFocus=document.activeElement;
 const modalClass='modal'+(large?' large':'')+(String(body||'').indexOf('user-menu')>=0?' user-menu-modal':'')+(String(body||'').indexOf('settings-shell')>=0||String(body||'').indexOf('settings-modal')>=0?' settings-wide':'');
 $('#overlay-root').innerHTML='<div class="overlay" data-overlay="true"><section class="'+modalClass+'" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><header class="modal-head"><div><h2 id="dialog-title">'+title+'</h2>'+(subtitle?'<p>'+subtitle+'</p>':'')+'</div><button class="icon-btn" data-action="close-modal" aria-label="Fechar janela">'+icon('close',18)+'</button></header><div class="modal-body">'+body+'</div>'+(footer?'<footer class="modal-foot">'+footer+'</footer>':'')+'</section></div>';
 document.body.style.overflow='hidden';
 requestAnimationFrame(()=>{const initial=$('.modal [autofocus]')||$('.modal input:not([type=radio])')||$('.modal button');initial?.focus();});
}
function briefModal(id){const o=opportunities.find(x=>x.id===Number(id));if(!o)return;modal('Uma boa pergunta para começar.',pill(o.pillar)+'<h3 style="font-size:23px;line-height:1.3">'+o.title+'</h3><p>'+o.text+'</p><div class="info-rows"><div class="info-row"><span>Palavra de partida</span><strong>'+o.keyword+'</strong></div><div class="info-row"><span>O momento da conversa</span><strong>'+o.intent+'</strong></div></div><h3>Um caminho possível para o artigo.</h3><ol><li>Explique o problema com uma situação real.</li><li>Organize os critérios que ajudam a decidir.</li><li>Responda às dúvidas mais comuns.</li><li>Conecte a leitura a uma solução que faça sentido.</li></ol><div class="modal-note">'+(currentWorkspace().hermes?'Rascunho no contrato templates/hermes-avalon-insights.md.':'Pauta ilustrativa. Acrescente a experiência da marca e referências antes de publicar.')+'</div>',btn('Voltar ao radar','close-modal','secondary','')+btn('Criar a partir desta pauta','new-from-brief','','spark','data-id="'+id+'"')); }
function newArticleModal(topic='',keyword='',selectedPillar){selectedPillar=selectedPillar||(pillars[0]&&pillars[0].name)||'Aditivos';
 modal('Toda boa resposta começa com uma pergunta.','<p>Diga sobre o que vamos conversar. O agente prepara um ponto de partida para a sua revisão.</p><form id="new-article-form"><label class="field"><span>Qual é a pauta?</span><input name="topic" value="'+esc(topic)+'" placeholder="Ex.: O que faz um fertilizante empedrar?" required autofocus maxlength="180"></label><div class="form-grid"><label class="field"><span>Termo principal</span><input name="keyword" value="'+esc(keyword)+'" placeholder="Uma busca que faz sentido"></label><label class="field"><span>O jeito da conversa</span><select name="tone"><option>Claro e próximo</option><option>Didático e técnico</option><option>Direto ao ponto</option></select></label><label class="field"><span>Assunto</span><select name="pillar">'+pillars.map(p=>'<option'+(p.name===selectedPillar?' selected':'')+'>'+p.name+'</option>').join('')+'</select></label><label class="field"><span>Idioma</span>'+articleLangSelect()+'</label></div><div class="modal-note">A demonstração monta um rascunho de exemplo para você testar o editor. Não há geração por IA ou publicação real.</div><button type="submit" class="btn wide" style="margin-top:20px">Preparar meu rascunho '+icon('spark',15)+'</button></form>');
}
function saveArticle(status='Rascunho',date='Salvo neste navegador'){
 const editor=$('#article-content');if(editor){state.articleHtml=editor.innerHTML;state.articleTitle=$('h1',editor)?.innerText||state.articleTitle||'Meu novo artigo';}
 if(!state.articleTitle)state.articleTitle='Meu novo artigo';
 const old=state.drafts.find(a=>a.title===state.articleTitle&&draftBrand(a)===state.brand);
 const obj={title:state.articleTitle,html:state.articleHtml,status,date,pillar:state.articlePillar||'Conteúdo editorial',icon:'file',type:'v4',brand:state.brand};
 if(old)Object.assign(old,obj);else state.drafts.unshift(obj);
 persist();const save=$('#save-state');if(save)save.innerHTML=icon('checkcircle',12)+' Salvo neste navegador';
}
function resetArticleForBrand(brand){
 const draft=state.drafts.find(a=>draftBrand(a)===brand);
 state.articleTitle=draft?draft.title:'';
 state.articleHtml=draft?draft.html:'';
}
const tourSlides=[
 {eyebrow:'01 / O PONTO DE PARTIDA',h:'Seu cliente não procura um post. Procura uma resposta.',p:'A busca começa com uma dúvida. Se a sua experiência não aparece, a conversa pode continuar sem a sua marca.'},
 {eyebrow:'02 / O RADAR',h:'Primeiro a pergunta. Depois a pauta.',p:'O Keep reúne assuntos, buscas e o que seu site já tem. Uma visão para escolher o que vale dizer, e por quê.'},
 {eyebrow:'03 / A CRIAÇÃO',h:'A máquina ajuda a escrever. A sua marca tem o que dizer.',p:'O agente prepara uma estrutura. Você acrescenta experiência, revisa as informações e faz o conteúdo ter a sua voz.'},
 {eyebrow:'04 / O PRÓXIMO PASSO',h:'Uma boa presença não fica pronta. Fica em movimento.',p:'Atualize o site, cuide do conteúdo e acompanhe o que merece atenção. Método e criatividade, no mesmo lugar.'}
];
function tourModal(){const s=tourSlides[state.tour];modal('Uma boa resposta muda tudo.','<div class="tour-slide"><div class="eyebrow">'+s.eyebrow+'</div><h3>'+s.h+'</h3><p>'+s.p+'</p><div class="tour-dots">'+tourSlides.map((x,i)=>'<span class="'+(i===state.tour?'active':'')+'"></span>').join('')+'</div></div><p class="fine-print">Apresentação interativa do conceito. Este espaço também pode receber a VSL da campanha.</p>',(state.tour?btn('Voltar','tour-back','secondary','back'):'')+(state.tour<3?btn('Continuar','tour-next','','arrow'):routeLink('Explorar a plataforma','app/overview')),false,'Um passeio pela ideia, no seu ritmo.');}
function issueModal(index){
 const issue=issues()[index];let description=issue.detail,code=issue.code;
 if(state.brand==='Heliora'&&index===0){description='O handoff da Heliora identifica dois títulos e duas tags canonical, vindos do tema e do plugin. O cuidado é definir uma única fonte para cada tag.';code='<title>Título único da página | Heliora</title>\n<link rel="canonical" href="https://heliora.eu/artigos/seu-artigo/" />';}
 if(state.brand==='Heliora'&&index===1){description='O handoff identifica a entidade publicadora como Person. Uma empresa deve ser identificada de forma coerente como Organization.';code='{ "@context": "https://schema.org", "@type": "Organization", "name": "Heliora" }';}
 if(state.brand==='Heliora'&&index===4){description='O handoff registra quatro artigos herdados que ainda citam a Nordwerk. Cada conteúdo precisa ser revisado para refletir a marca e evitar duplicação desnecessária.';code='Revisar: título · URL · conteúdo · autoria · redirecionamentos';}
 modal('Vamos entender esse cuidado.',pill(issue.priority,index<2?'red':'amber')+'<h3>'+issue.technical+'</h3><p>'+description+'</p><h3>Uma referência para o ajuste</h3><pre>'+esc(code)+'</pre><div class="modal-note">A implementação precisa considerar o tema e os plugins do site. Nenhuma correção será aplicada por esta demonstração.</div>',btn('Fechar','close-modal','secondary','')+btn('Adicionar ao plano de ação','add-task','','plus','data-id="'+index+'"'));
}
function mediaModal(id){
 const m=brandMediaLibrary().find(x=>x.id===id);if(!m)return;
 const display=m.src&&m.kind==='Imagens'?'<img src="'+m.src+'" alt="'+esc(m.name)+'">':m.src&&m.kind==='Vídeos'?'<video src="'+m.src+'" controls></video>':icon(m.icon,80);
 const canDownload=!!m.src&&(m.kind==='Imagens'||m.kind==='Vídeos'||m.kind==='Documentos');
 const foot=btn('Fechar','close-modal','secondary','')+(canDownload?btn('Download','download-media','secondary','download','data-id="'+esc(id)+'"'):'')+(m.src?btn('Usar na página','use-media','','image','data-id="'+esc(id)+'"'):'');
 modal(esc(m.name),'<div class="media-preview" style="background:'+m.color+'">'+display+'</div><div class="info-rows"><div class="info-row"><span>Tipo</span><strong>'+m.kind+'</strong></div><div class="info-row"><span>Arquivo</span><strong>'+m.size+'</strong></div><div class="info-row"><span>Adicionado</span><strong>'+m.date+'</strong></div></div>'+(m.src?'':'<p class="fine-print">Este item é uma representação visual da biblioteca. Para testar com um arquivo real, use “Adicionar arquivos”.</p>'),foot,true);
}
function downloadMediaAsset(id){
 const m=brandMediaLibrary().find(x=>x.id===id);
 if(!m||!m.src){toast('Este ativo ainda não tem arquivo para baixar.');return;}
 const filename=String(m.name||'keep-media').replace(/[\\/:*?"<>|]+/g,'_');
 const a=document.createElement('a');
 a.href=m.src;
 a.download=filename;
 a.rel='noopener';
 a.target='_blank';
 document.body.appendChild(a);
 a.click();
 a.remove();
 toast('Download iniciado: '+filename);
}
function plansModal(){closeModal();go('/app/plan');}
function connectModal(name){
 const domain=(brandData[state.brand]&&brandData[state.brand].domain)||'';
 const isSite=name==='CMS / Site'||name==='WordPress';
 const savedMeta=(state.connectionMeta&&state.connectionMeta[name])||'';
 const seed=savedMeta||(isSite?domain:'');
 const ph=isSite?'seusite.com':(name==='Search Console'?'sc-domain:seusite.com':'G-XXXXXXXX');
 const hint=isSite?'Domínio público onde os artigos desta marca vão viver.':(name==='Search Console'?'Propriedade do Search Console desta marca (URL ou sc-domain:…).':'ID da propriedade GA4 desta marca.');
 modal(name+' · '+esc(state.brand),'<p>Ligue '+esc(name)+' a este workspace para o fluxo editorial de '+esc(state.brand)+'.</p><form id="connect-form" data-name="'+esc(name)+'"><label class="field"><span>'+(isSite?'Endereço do site':'Propriedade / ID')+'</span><input name="domain" placeholder="'+ph+'" value="'+esc(seed)+'" required><small>'+hint+'</small></label><button type="submit" class="btn wide" style="margin-top:20px">'+(state.connections[name]?'Salvar conexão':'Conectar')+' '+icon('link',15)+'</button></form>'+(state.connections[name]?'<button class="btn ghost small wide" style="margin-top:12px" data-action="disconnect" data-name="'+esc(name)+'">Desconectar</button>':''));
}
function commandModal(){modal('','<div class="command-input">'+icon('search',20)+'<input id="command-search" placeholder="O que você quer encontrar?" aria-label="Buscar telas" autofocus><kbd style="font-size:9px;color:#aab0c4">ESC</kbd></div><div class="command-results" id="command-results">'+commandResults('')+'</div>');$('.modal-head').style.display='none';$('.modal-body').style.padding='0';}
function commandResults(q){const routes=[...navItems,['settings','gear','Configurações'],['home','external','Site do Keep']].filter(n=>n[2].toLowerCase().includes(q.toLowerCase()));return routes.length?routes.map(n=>'<a class="command-result" href="'+(n[0]==='home'?'/':'/app/'+n[0])+'">'+icon(n[1],17)+n[2]+icon('arrow',13)+'</a>').join(''):empty('Nada com esse nome.','Tente “artigos”, “radar” ou “editor”.');}
function compareTone(metric,value){
 const raw=String(value||'').trim();
 if(metric==='Idiomas'){
  const parts=raw.split(/[·,\/|]/).map(s=>s.trim()).filter(Boolean);
  return parts.length>=2?'good':'bad';
 }
 const n=Number(String(raw).replace(/[^\d.]/g,''));
 if(!Number.isFinite(n))return '';
 if(metric==='TTFB')return n<=200?'good':(n<=250?'':'bad');
 if(metric==='GEO /100'||metric==='Autoridade')return n>=70?'good':(n>=45?'':'bad');
 if(metric==='Artigos PT'||metric==='Total URLs')return n<=0?'bad':(n>=30?'good':'');
 return '';
}
function compareModal(){
 const showAvalon=canSeeAvalon();
 const heads=showAvalon?['O que observar','Nordwerk','Heliora','Avalon']:['O que observar','Nordwerk','Heliora'];
 const rows=showAvalon
  ?[['Artigos PT','40','18','0'],['Total URLs','114','18','0'],['GEO /100','35','48','42'],['Autoridade','84','76','28'],['Idiomas','PT · EN · ES','PT-BR','PT-BR'],['TTFB','168 ms','269 ms','178 ms']]
  :[['Artigos PT','40','18'],['Total URLs','114','18'],['GEO /100','35','48'],['Autoridade','84','76'],['Idiomas','PT · EN · ES','PT-BR'],['TTFB','168 ms','269 ms']];
 const cols=showAvalon?'cols-4':'cols-3';
 const now=new Date();
 const updated=String(now.getDate()).padStart(2,'0')+'/'+String(now.getMonth()+1).padStart(2,'0')+'/'+now.getFullYear();
 const cells=rows.map(r=>{
  const metric=r[0];
  return r.map((v,i)=>{
   if(i===0)return '<div class="label">'+v+'</div>';
   const tone=compareTone(metric,v);
   return '<div'+(tone?' class="'+tone+'"':'')+'>'+v+'</div>';
  }).join('');
 }).join('');
 const body='<div class="compare-grid '+cols+'">'+heads.map(h=>'<div class="head">'+h+'</div>').join('')+cells+'</div><p class="fine-print">Última atualização '+updated+'</p>';
 modal(showAvalon?'Três marcas. Um olhar mais claro.':'Duas marcas. Um olhar mais claro.',body,btn('Voltar ao painel','close-modal','',''),true);
}
function go(path){
 if(location.pathname===path){route();return;}
 window.dispatchEvent(new CustomEvent('keep:navigate',{detail:path}));
 history.pushState({},'',path);
 route();
}
let routePaintKey='';
function route(){
 syncWorkspace();
 const path=(location.pathname.replace(/\/+$/,'')||'/');
 const hash=location.hash;
 const root=appRoot();
 if(!root)return;
 if(path==='/' && hash.startsWith('#') && hash.length>1 && !hash.startsWith('#/')){
  if(currentRoute!=='home'){currentRoute='home';root.innerHTML=landing();routePaintKey='home';bindLandingMotion();}
  requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView({behavior:'smooth'}));return;
 }
 closeModal();state.mobileMenu=false;state.appSidebar=false;state.helpOpen=false;
 const parts=path==='/'?[]:path.slice(1).split('/');const first=parts[0]||'';
 const session=window.KeepAuth&&window.KeepAuth.session;
 const preview=window.KeepAuth&&window.KeepAuth.preview;
 const allowed=preview||(window.KeepAuth&&window.KeepAuth.hasAccess);
 if(first==='login'&&session&&session.user.email_confirmed_at&&allowed){go('/app/overview');return;}
 if(first==='app'){
  if(!preview&&(!session||!session.user.email_confirmed_at||!allowed)){
   state.authNotice=(window.KeepAuth&&window.KeepAuth.notice)||(session?'Confirme o e-mail para abrir o painel.':'');
   if(path!=='/login')go('/login');
   else if(routePaintKey!=='login-auth'){root.innerHTML=authPage(false);routePaintKey='login-auth';}
   return;
  }
  if(session&&session.user.email)state.profile=session.user.email;
  const page=parts[1]||'overview';
  const paintKey='app/'+page+'|'+state.brand+'|'+(canSeeAvalon()?'full':'agro');
  if(routePaintKey===paintKey && root.querySelector('.app-layout')){currentRoute='app/'+page;scheduleDemoNotification();return;}
  const screens={overview,radar,prompts:promptPage,audit:auditPage,articles:articlesPage,writer:writerPage,editor:editorPage,media:mediaPage,integrations:integrationsPage,plan:planPage,settings:settingsPage};
  currentRoute='app/'+page;routePaintKey=paintKey;document.title='Keep · '+(navItems.find(n=>n[0]===page)?.[2]||(page==='writer'?'Editor de artigo':'Configurações'));
  root.innerHTML=appShell(page,(screens[page]||overview)());
  scheduleDemoNotification();
 }else if(first==='login'||first==='onboarding'){
  const paintKey=first+(state.authNotice||'');
  if(routePaintKey===paintKey)return;
  currentRoute=first;routePaintKey=paintKey;document.title='Keep · Seu próximo passo';root.innerHTML=authPage(first==='onboarding');
 }
 else{
  if(routePaintKey==='home'){currentRoute='home';return;}
  currentRoute='home';routePaintKey='home';root.innerHTML=landing();applyLandingSeo();bindLandingMotion();
 }
 if(currentRoute==='app/editor'){const gallery=$('#cms-gallery');if(gallery)gallery.firstElementChild.innerHTML=hubCoverMarkup();const site=$('#cms-site');if(site&&state.page&&state.page.accentColor)site.style.setProperty('--hub-accent',state.page.accentColor);}
 updateResponsiveNavigation();
 window.scrollTo({top:0,behavior:'instant'});
}
function bindLandingMotion(){
 const root=$('.marketing');
 if(!root)return;
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 root.classList.add('motion-on');
 const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});
 },{threshold:0.16,rootMargin:'0px 0px -6% 0px'});
 $$('.reveal',root).forEach(el=>io.observe(el));
 requestAnimationFrame(()=>$$('.hero-copy .reveal',root).forEach(el=>el.classList.add('is-in')));
}
function updateResponsiveNavigation(){const side=$('.sidebar');if(side)side.inert=window.innerWidth<=760&&!state.appSidebar;}
window.addEventListener('resize',updateResponsiveNavigation);
['pointerdown','keydown','touchstart'].forEach(function(evt){
 document.addEventListener(evt,armNotificationAudio,{passive:true,once:false});
});
function rerender(){routePaintKey='';const y=window.scrollY;route();window.scrollTo({top:y,behavior:'instant'});}
function refreshResults(id,fn){const el=$(id);if(el)el.innerHTML=fn();}

function connectorConfigFromForm(form,status='pending'){
 const data=new FormData(form);
 return {stack:String(data.get('stack')||''),endpoint:String(data.get('endpoint')||'').trim(),siteKey:String(data.get('siteKey')||'').trim(),mode:String(data.get('mode')||'draft'),status};
}
function publishSlug(value){
 return String(value||'artigo').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'artigo';
}
function primaryLanguage(langs){
 const first=String(langs||'pt-BR').split(/[·,|/]/)[0].trim();
 if(/^(en-GB|en_gb)$/i.test(first)||/^en[-_]?gb$/i.test(first))return 'en-GB';
 if(/^(en-US|en_us|EN-US)$/i.test(first)||/^en[-_]?us$/i.test(first)||/^en$/i.test(first))return 'en-US';
 if(/^de/i.test(first))return 'de-DE';
 if(/^nl/i.test(first))return 'nl-NL';
 if(/^fr/i.test(first))return 'fr-FR';
 if(/^es/i.test(first))return 'es-ES';
 if(/^it/i.test(first))return 'it-IT';
 if(/^(pt-BR|pt_br|PT-BR)$/i.test(first)||/^pt[-_]?br$/i.test(first)||/^br$/i.test(first))return 'pt-BR';
 if(/^(pt-PT|pt_pt|PT-PT)$/i.test(first)||/^pt[-_]?pt$/i.test(first))return 'pt-PT';
 if(/^pt/i.test(first))return 'pt-BR';
 return first||'pt-BR';
}
function articleLanguageOptions(){
 // Keep senior writer core locales + PT-PT (Europe UI) + EN-US (catálogos dogfood)
 return [
  ['pt-BR','Português (Brasil)'],
  ['pt-PT','Português (Portugal)'],
  ['en-GB','English (UK)'],
  ['en-US','English (US)'],
  ['de-DE','Deutsch'],
  ['nl-NL','Nederlands'],
  ['fr-FR','Français'],
  ['es-ES','Español'],
  ['it-IT','Italiano']
 ];
}
function articleLangSelect(selected){
 const cur=selected||primaryLanguage((currentWorkspace().brandData&&currentWorkspace().brandData.langs)||'pt-BR');
 const known=articleLanguageOptions().some(function(row){return row[0]===cur;});
 const value=known?cur:'pt-BR';
 return '<select name="lang">'+articleLanguageOptions().map(function(row){return '<option value="'+esc(row[0])+'"'+(row[0]===value?' selected':'')+'>'+esc(row[1])+'</option>';}).join('')+'</select>';
}
function buildKeepPublishPayload(){
 const editor=$('#article-content');
 const content=editor?editor.innerHTML:state.articleHtml;
 const title=editor?.querySelector('h1')?.innerText||state.articleTitle||'Meu novo artigo';
 const copy=document.createElement('div');copy.innerHTML=content;
 const excerpt=(copy.querySelector('p')?.innerText||copy.innerText||'').trim().slice(0,240);
 const config=window.KeepConnectors&&window.KeepConnectors.getConfig?window.KeepConnectors.getConfig(state.brand):{mode:'draft'};
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 const trimmed=String(content||'').trim();
 const html=/^<article[\s>]/i.test(trimmed)?trimmed:('<article>'+trimmed+'</article>');
 const langs=(currentWorkspace().brandData&&currentWorkspace().brandData.langs)||'pt-BR';
 return {v:1,workspace:state.brand,slug:publishSlug(title),title,excerpt:excerpt||title,html,templateId:(function(){const raw=heart&&heart.templateId?heart.templateId:(currentWorkspace().hermes?'digest':'editorial');return raw==='ebookgpt'?'digest':raw;})(),language:primaryLanguage(langs),mode:config&&config.mode||'draft',idempotencyKey:(crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(16).slice(2))};
}

const actions={
 'close-modal':closeModal,
 'mobile-nav':()=>{state.mobileMenu=!state.mobileMenu;const root=appRoot();if(root){root.innerHTML=landing();bindLandingMotion();}},
 'open-lang-modal':()=>langModal(),
 'ui-lang':el=>{const next=window.KeepLandingI18n&&window.KeepLandingI18n.normalize?window.KeepLandingI18n.normalize(el.dataset.lang):el.dataset.lang;if(!next)return;if(next===state.uiLang){closeModal();return;}state.uiLang=next;state.mobileMenu=false;persist();closeModal();rerender();if(currentRoute==='home')applyLandingSeo();},
 'cookie-settings':()=>{if(window.KeepConsent&&window.KeepConsent.open)window.KeepConsent.open();},
 'toggle-sidebar':()=>{
  if(window.innerWidth<=760){
   state.appSidebar=!state.appSidebar;
   $('.sidebar')?.classList.toggle('open',state.appSidebar);
   updateResponsiveNavigation();
   return;
  }
  state.sidebarCollapsed=!state.sidebarCollapsed;
  persist();
  const layout=$('.app-layout');
  const toggle=$('.sidebar-toggle');
  if(layout)layout.classList.toggle('sidebar-collapsed',state.sidebarCollapsed);
  if(toggle){
   const label=state.sidebarCollapsed?'Mostrar menu':'Esconder menu';
   toggle.setAttribute('aria-label',label);
   toggle.setAttribute('title',label);
   toggle.setAttribute('aria-expanded',String(!state.sidebarCollapsed));
   toggle.innerHTML=icon(state.sidebarCollapsed?'menu':'panel',20);
  }
 },
 'close-sidebar':()=>{state.appSidebar=false;$('.sidebar')?.classList.remove('open');updateResponsiveNavigation();},
 'landing-tab':el=>{$$('.preview-tabs button').forEach(b=>{b.classList.toggle('active',b===el);b.setAttribute('aria-selected',b===el?'true':'false');});$('#landing-preview').innerHTML=landingPreview(el.dataset.tab);},
 'chart-period':el=>{state.chartPeriod=el.dataset.value;rerender();},
 'tour':()=>{state.tour=0;tourModal();},'tour-next':()=>{state.tour=Math.min(3,state.tour+1);tourModal();},'tour-back':()=>{state.tour=Math.max(0,state.tour-1);tourModal();},
 'compare':compareModal,
 'workspace':()=>workspacePickerModal(),
 'switch-brand':el=>{const next=clampBrand(el.dataset.value);if(el.dataset.value!==next){toast('Este workspace não está disponível na sua conta.');return;}if(next===state.brand){closeModal();return;}stashWorkspace(state.brand);state.brand=next;applyWorkspaceBag(next);if(!state.articleTitle&&!state.articleHtml)resetArticleForBrand(next);syncWorkspace();persist();closeModal();rerender();toast('Você está no workspace '+state.brand+'.');},
 'delete-workspace':el=>{const name=el.dataset.value;if(!isCustomWorkspace(name)){toast('Marcas de demonstração não podem ser excluídas.');return;}if(!window.confirm('Excluir a conta "'+name+'" deste navegador?'))return;if(!deleteCustomWorkspace(name))return;closeModal();rerender();toast('Conta '+name+' excluída.');actions.workspace();},
 'help':()=>setHelpOpen(!state.helpOpen),
 'help-close':()=>setHelpOpen(false),
 'radar-help':()=>modal('A pauta começa na pergunta.','<p>O radar previsto no produto cruza sugestões de busca, perguntas em ferramentas de IA e o catálogo do site. Nesta UI, você explora exemplos organizados em seis assuntos.</p><h3>Uma forma simples de começar</h3><ol><li>Escolha um assunto ou faça uma busca.</li><li>Abra uma pergunta e entenda a intenção.</li><li>Leve a pauta para o agente editorial.</li></ol>',btn('Entendi. Vamos explorar.','close-modal','','')),
 'radar-tab':el=>{state.radarTab=el.dataset.tab;rerender();},
 'pillar':el=>{state.radarPillar=el.dataset.value;rerender();},
 'brief':el=>briefModal(el.dataset.id),
 'new-from-brief':el=>{const o=opportunities.find(o=>o.id===Number(el.dataset.id));newArticleModal(o.title,o.keyword,o.pillar);},
 'new-article':()=>newArticleModal(),
 'prompt-tab':el=>{state.promptTab=el.dataset.tab;rerender();},
 'prompt-engine':el=>{state.promptEngine=el.dataset.value;rerender();},
 'prompt-help':()=>modal('Uma pergunta também pode abrir uma porta.','<p>O Keep propõe observar como as marcas aparecem em respostas de IA e em buscas. A ideia é transformar lacunas em conteúdo útil.</p><h3>O que os status significam?</h3><ul><li><strong>Citada:</strong> a marca faz parte da resposta.</li><li><strong>Parcial:</strong> o assunto aparece, mas falta uma ligação clara.</li><li><strong>Invisível:</strong> a marca não aparece no exemplo analisado.</li></ul><div class="modal-note">Os status desta demonstração são simulados e não são resultados atuais dos buscadores.</div>',btn('Continuar explorando','close-modal','','')),
 'prompt-detail':el=>{const p=prompts[Number(el.dataset.id)];modal('Uma resposta pode começar por aqui.',pill(p.engine)+'<h3 style="font-size:21px;line-height:1.4">'+p.q+'</h3>'+pill(p.status,p.status==='Citada'?'green':'amber')+'<h3>Onde sua marca pode acrescentar.</h3><p>'+p.gap+'</p><div class="modal-note">Exemplo de análise. A demonstração não consulta a ferramenta de IA.</div>',btn('Voltar','close-modal','secondary','')+btn('Transformar em pauta','new-prompt-article','','spark','data-id="'+el.dataset.id+'"'));},
 'new-prompt-article':el=>newArticleModal(prompts[Number(el.dataset.id)].q,'',prompts[Number(el.dataset.id)].pillar),
 'run-audit':el=>{el.disabled=true;el.innerHTML=icon('refresh',14)+' Organizando o diagnóstico…';setTimeout(()=>{if(el.isConnected){el.disabled=false;el.innerHTML='Verificar novamente '+icon('refresh',14);}toast('Diagnóstico demonstrativo atualizado. Nenhum site real foi consultado.');},1600);},
 'issue':el=>issueModal(Number(el.dataset.id)),
 'add-task':el=>{closeModal();toast('Cuidado adicionado ao plano de ação demonstrativo.');},
 'open-catalog':el=>{const a=catalog[Number(el.dataset.index)];modal('Um olhar sobre este artigo.',pill(a.pillar)+'<h3 style="font-size:22px;line-height:1.35">'+a.title+'</h3><div class="info-rows">'+[['Palavras',a.words],['Idioma',a.lang],['Leitura editorial',a.score+'/100'],['Ligações úteis',a.links],['Referência de publicação',a.date]].map(r=>'<div class="info-row"><span>'+r[0]+'</span><strong>'+r[1]+'</strong></div>').join('')+'</div><div class="modal-note">Artigo de exemplo para explorar o catálogo. O texto no editor será demonstrativo.</div>',btn('Fechar','close-modal','secondary','')+btn('Abrir no editor','edit-article','','pen','data-title="'+esc(a.title)+'"'));},
 'article-filter':el=>{state.articleFilter=el.dataset.value;rerender();},
 'edit-article':el=>{const title=el.dataset.title;const draft=state.drafts.find(d=>d.title===title&&draftBrand(d)===state.brand);if(title!==state.articleTitle||!state.articleHtml){state.articleTitle=title;state.articleHtml=draft?.html||defaultArticle(title);}closeModal();go('/app/writer');if(currentRoute==='app/writer')rerender();},
 'save-article':()=>{saveArticle();toast('Seu rascunho foi salvo neste navegador.');},
 'article-preview':()=>{const content=$('#article-content')?.innerHTML||state.articleHtml;modal('Seu artigo, com espaço para respirar.','<div class="editor-content" style="padding:10px 5px;min-height:0">'+content+'</div>',btn('Voltar à edição','close-modal','',''),true,'Prévia do rascunho · conteúdo de demonstração');},
 'format':el=>{const fmt=el.dataset.format;$('#article-content')?.focus();if(fmt==='h2'||fmt==='h3')document.execCommand('formatBlock',false,fmt);else document.execCommand(fmt,false,null);state.articleHtml=$('#article-content')?.innerHTML||state.articleHtml;},
 'writer-link':()=>{const s=window.getSelection();if(s.rangeCount)selectedRange=s.getRangeAt(0).cloneRange();modal('Um caminho para continuar.','<form id="insert-link-form"><label class="field"><span>Texto do link</span><input name="text" value="'+esc(s.toString())+'" placeholder="Conheça uma solução relacionada" required></label><label class="field"><span>Endereço</span><input name="url" type="url" placeholder="https://seusite.com.br/solucoes" required></label><button class="btn wide" type="submit">Inserir link '+icon('link',14)+'</button></form>');},
 'writer-media':()=>{pickingGallery=false;modal('Uma imagem também ajuda a explicar.',mediaResults(true),'',true,'Escolha um dos arquivos de demonstração.');$$('.modal .media-card').forEach(el=>el.dataset.action='insert-writer-media');},
 'insert-writer-media':el=>{const m=brandMediaLibrary().find(x=>x.id===el.dataset.id);closeModal();const ed=$('#article-content');if(ed){const block=document.createElement('div');block.contentEditable='false';block.style.cssText='margin:20px 0;padding:20px;border-radius:8px;background:'+m.color+';text-align:center';if(m.src){const im=document.createElement('img');im.src=m.src;im.alt=m.name;im.style.cssText='max-height:220px;max-width:100%;margin:auto';block.append(im);}else block.innerHTML=icon(m.icon,60);ed.append(block);state.articleHtml=ed.innerHTML;toast('Imagem adicionada ao rascunho.');}},
 'schedule':()=>modal('Uma boa ideia também tem hora.','<form id="schedule-form"><div class="form-grid"><label class="field"><span>Dia de publicação</span><input name="date" type="date" min="2026-11-11" value="2026-11-11" required></label><label class="field"><span>Horário de Brasília</span><input name="time" type="time" value="09:00" required></label></div><div class="modal-note">Agendamento demonstrativo. Nenhuma publicação será enviada ao WordPress.</div><button type="submit" class="btn wide" style="margin-top:20px">Salvar agendamento '+icon('calendar',14)+'</button></form>'),
 'publish-article':()=>modal('A última palavra é sua.','<p>Revise o conteúdo, os links e as fontes antes de enviar ao site da marca via Publish Bridge.</p>'+['As informações foram conferidas.','O texto tem a voz da marca.','As imagens e referências fazem sentido.'].map(t=>'<div class="check-item">'+icon('checkcircle',14)+t+'</div>').join('')+'<div class="modal-note">O envio usa o endpoint e a chave configurados em Conexões · Publish Bridge.</div>',btn('Continuar revisando','close-modal','secondary','')+btn('Enviar ao site','confirm-publish','','check')),
 'confirm-publish':async el=>{const config=window.KeepConnectors&&window.KeepConnectors.getConfig?window.KeepConnectors.getConfig(state.brand):null;if(!config||config.status!=='connected'){closeModal();go('/app/integrations');toast('Conecte o Publish Bridge e teste a conexão antes de enviar.');return;}if(el){el.disabled=true;el.textContent='Enviando...';}const result=await window.KeepConnectors.publish(state.brand,buildKeepPublishPayload());if(!result.ok){if(el){el.disabled=false;el.textContent='Tentar novamente';}toast(result.error||'Não foi possível publicar no site.');return;}const published=config.mode==='publish';saveArticle(published?'Publicado':'Rascunho enviado',published?(result.url||'Publicado no site'):'Rascunho enviado ao site');closeModal();go('/app/articles');toast(published?(result.url?'Publicado: '+result.url:'Publicação concluída.'):'Rascunho enviado ao site.');},
 'upload-cover':()=>{const input=$('#hub-cover-upload');if(!input){toast('Abra a Home Blog para enviar a capa.');return;}input.click();},
 'ai-cover':()=>{const accent=(state.page&&state.page.accentColor)||hubDefaultAccent();const title=esc((state.page&&state.page.title)||state.brand);const svg='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="'+accent+'"/><stop offset="100%" stop-color="#221C7A"/></linearGradient></defs><rect width="1600" height="900" fill="url(#g)"/><circle cx="1280" cy="180" r="220" fill="#ffffff22"/><text x="120" y="420" fill="#fff" font-family="Arial,sans-serif" font-size="64" font-weight="700">'+title+'</text><text x="120" y="500" fill="#ffffffcc" font-family="Arial,sans-serif" font-size="28">Capa do hub · '+esc(state.brand)+'</text></svg>');state.page.coverSrc=svg;state.page.imageId=null;const gallery=$('#cms-gallery');if(gallery)gallery.firstElementChild.innerHTML=hubCoverMarkup();const preview=$('#hub-cover-preview');if(preview)preview.innerHTML=hubCoverMarkup();persist();toast('Capa gerada para '+state.brand+'. Você pode trocar depois.');},
 'hub-accent':el=>{const value=el.dataset.value;state.page.accentColor=value;const input=$('#cms-accent');if(input)input.value=value;const site=$('#cms-site');if(site)site.style.setProperty('--hub-accent',value);$$('.hub-swatch').forEach(s=>s.classList.toggle('is-active',(s.dataset.value||'').toUpperCase()===String(value).toUpperCase()));persist();},
 'hub-category':el=>{state.page.hubCategory=el.dataset.value;$$('.hub-cat').forEach(c=>c.classList.toggle('is-active',c.dataset.value===el.dataset.value));const cards=$('#hub-cards');if(cards)cards.innerHTML=articlesHomeCards();},
 'save-page':()=>{state.page=Object.assign({},state.page,{_workspace:state.brand,_kind:'articles-home'});persist();toast('Home dos artigos de '+state.brand+' salva neste navegador.');},
 'cms-device':el=>{state.cmsDevice=el.dataset.value;$('#cms-site').classList.toggle('mobile',state.cmsDevice==='mobile');$$('[data-action="cms-device"]').forEach(b=>b.classList.toggle('active',b===el));},
 'choose-gallery':()=>{pickingGallery=true;modal('Escolha a capa do hub.',mediaResults(true)+'<div class="cover-size-note modal-size-note"><strong>Medidas recomendadas</strong><span>Desktop · 1600×900 (16:9)</span><span>Mobile · 1080×1350 (4:5)</span><span>Até 1,5 MB · JPG, PNG ou WebP</span></div>','',true,'Envie na biblioteca ou escolha um arquivo. Prefira 1600×900 no desktop e 1080×1350 no mobile.');},
 'pick-media':el=>{const m=brandMediaLibrary().find(x=>x.id===el.dataset.id);closeModal();if(!m)return;state.page.imageId=idForMedia(m);state.page.coverSrc=m.src||'';const gallery=$('#cms-gallery');if(gallery)gallery.firstElementChild.innerHTML=hubCoverMarkup();const preview=$('#hub-cover-preview');if(preview)preview.innerHTML=hubCoverMarkup();persist();toast('Capa atualizada. Preferência: 1600×900 no desktop e 1080×1350 no mobile.');},
 'media-filter':el=>{state.mediaFilter=el.dataset.value;rerender();},
 'upload-media':()=>$('#media-upload').click(),
 'media-detail':el=>mediaModal(el.dataset.id),
 'download-media':el=>downloadMediaAsset(el.dataset.id),
 'use-media':el=>{const id=el.dataset.id;closeModal();go('/app/editor');setTimeout(()=>actions['pick-media']({dataset:{id}}),50);},
 'new-workspace':()=>{closeModal();if(window.KeepOnboarding&&window.KeepOnboarding.openWizard)window.KeepOnboarding.openWizard();else toast('Módulo de onboarding não carregou.');},
 'keep-connector':()=>modal('Publish Bridge','<p class="keep-bridge-intro">Três passos: escolha a stack, prepare o receptor no site, depois conecte com endpoint e chave.</p>'+(window.KeepConnectors&&window.KeepConnectors.renderSetup?window.KeepConnectors.renderSetup(state.brand):'<p>Módulo de conexão não carregou.</p>'),'',true,'Do Keep ao site da marca, com o mesmo contrato.'),
 'connect':el=>connectModal(el.dataset.name),
 'disconnect':el=>{state.connections[el.dataset.name]=false;persist();closeModal();rerender();toast(el.dataset.name+' desconectado deste workspace.');},
 'plans':plansModal,
 'toggle-notify':el=>{state.notify[el.dataset.id]=!state.notify[el.dataset.id];el.classList.toggle('on',state.notify[el.dataset.id]);el.setAttribute('aria-checked',String(state.notify[el.dataset.id]));},
 'save-settings':()=>{state.profile=$('#settings-name').value.trim()||'Matheus';setWorkspaceSiteName(state.brand,$('#settings-workspace').value.trim()||state.brand);persist();rerender();toast('Preferências de '+state.brand+' salvas neste navegador.');},
 'pick-template':el=>{const id=el.dataset.id;const input=$('#settings-template-id');if(input)input.value=id;$$('.template-pick').forEach(function(card){const on=card.dataset.id===id;card.classList.toggle('is-active',on);card.setAttribute('aria-selected',on?'true':'false');const badge=card.querySelector('.template-pick-badge');if(on&&!badge){const media=card.querySelector('.template-pick-media');if(media){const span=document.createElement('span');span.className='template-pick-badge';span.innerHTML=icon('check',12)+' Ativo';media.appendChild(span);}}if(!on&&badge)badge.remove();});},
 'preview-template':el=>previewTemplateModal(el.dataset.id),
 'back-brand-heart':()=>workspaceSettingsModal(),
 'use-template':el=>{const id=el.dataset.id;if(window.KeepBrand&&window.KeepBrand.saveHeart){const current=window.KeepBrand.getHeart(state.brand);window.KeepBrand.saveHeart(state.brand,Object.assign({},current,{templateId:id}));}workspaceSettingsModal();toast('Template '+id+' selecionado. Salve o Brand Heart se mudar mais campos.');},
 'pick-author-photo':()=>$('#settings-author-file')?.click(),
 'pick-style-ref':()=>$('#settings-style-file')?.click(),
 'clear-attach':el=>{const target=el.dataset.target;if(target==='authorPhoto'){const input=$('#settings-author-photo');if(input)input.value='';}if(target==='styleRef'){const input=$('#settings-style-ref');if(input)input.value='';}if(target==='brandImage'){const input=$('#settings-brand-image');if(input)input.value='';setWorkspaceBrandImage(state.brand,'');persist();}if(window.KeepBrand&&window.KeepBrand.saveHeart&&(target==='authorPhoto'||target==='styleRef')){const current=window.KeepBrand.getHeart(state.brand);const next=Object.assign({},current,{voice:Object.assign({},current.voice),imagery:Object.assign({},current.imagery)});if(target==='authorPhoto')next.voice.authorPhoto='';if(target==='styleRef')next.imagery.styleRef='';window.KeepBrand.saveHeart(state.brand,next);}if(document.getElementById('workspace-settings-form'))workspaceSettingsModal();else rerender();toast('Anexo removido.');},
 'ai-author':()=>{const presets={Avalon:{name:'Ana Avalon',tone:'clara, operador, sem hype'},Nordwerk:{name:'Equipe Técnica Nordwerk',tone:'direto, técnico'},Heliora:{name:'Time Heliora',tone:'próximo do campo'}};const pick=presets[state.brand]||{name:'Autor '+state.brand,tone:'claro e útil'};if(window.KeepBrand&&window.KeepBrand.saveHeart){const current=window.KeepBrand.getHeart(state.brand);const initials=String(pick.name).replace(/[^A-Za-zÀ-ÿ]/g,' ').trim().split(/\s+/).slice(0,2).map(p=>p[0]||'').join('').toUpperCase()||'KE';const svg='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><rect width="240" height="240" fill="#221C7A"/><text x="120" y="132" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="64" font-weight="700">'+initials+'</text></svg>');window.KeepBrand.saveHeart(state.brand,{voice:Object.assign({},current.voice,{authorName:pick.name,authorPhoto:svg,tone:current.voice.tone||pick.tone}),imagery:current.imagery,templateId:current.templateId});}rerender();toast('Autor de demonstração criado para '+state.brand+'. Revise nome e foto.');},
 'search':commandModal,
 'notifications':()=>{
  const list=(state.notifications&&state.notifications.length)?state.notifications:defaultNotifications();
  if(!state.notifications||!state.notifications.length){state.notifications=list.slice();persist();}
  const body=list.map(function(n){return '<div class="notification-item">'+icon(n.icon||'bell',18)+'<div><h3>'+esc(n.title||'')+'</h3><p>'+esc(n.text||'')+'</p><small>'+esc(n.when||'agora')+'</small></div></div>';}).join('');
  modal('Tem coisa boa para acompanhar.',body||'<p>Nenhuma notificação por enquanto.</p>',btn('Tudo visto. Vamos em frente.','read-notifications','','check'));
 },
 'read-notifications':()=>{closeModal();state.notificationsUnread=false;persist();refreshNotificationBell();toast('Você está em dia com as notificações.');},
 'onboard-back':()=>{state.onboardStep=1;rerender();},
 'user-menu':()=>userMenuModal(),
 'go-plan':()=>{closeModal();go('/app/plan');},
 'toggle-billing':()=>{state.billingCycle=state.billingCycle==='year'?'month':'year';persist();rerender();},
 'subscribe-os':()=>{state.plan='os';if(state.credits<KEEP_PRICING.os.credits)state.credits=KEEP_PRICING.os.credits;persist();rerender();toast('Keep OS ativado neste protótipo. Nenhuma cobrança real.');},
 'buy-pack':el=>{const pack=KEEP_PRICING.packs.find(p=>p.id===el.dataset.pack);if(!pack)return;state.credits=(Number(state.credits)||0)+pack.credits;persist();rerender();toast('+'+pack.credits+' créditos · '+pack.name+' (simulado · € '+packPrice(pack)+').');},
 'go-integrations':()=>{closeModal();go('/app/integrations');},
 'refer-earn':()=>referEarnModal(),
 'copy-refer':()=>{const input=$('.modal input[readonly]');const text=(input&&input.value)||'https://keep.so/r/demo';if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(()=>toast('Link copiado.')).catch(()=>toast('Link: '+text));}else{if(input)input.select();toast('Link: '+text);}},
 'account-settings':()=>accountSettingsModal(),
 'workspace-settings':()=>workspaceSettingsModal(),
 'pick-brand-image':()=>$('#settings-brand-file')?.click(),
 'sign-out':()=>{closeModal();window.KeepAuth.signOut();}
};
document.addEventListener('click',async e=>{
 armNotificationAudio();
 const bridgeNext=e.target.closest('[data-keep-bridge-next]');
 if(bridgeNext){
  e.preventDefault();
  const form=bridgeNext.closest('[data-keep-connector-form]');
  if(!form||!window.KeepConnectors)return;
  const step=Number(form.getAttribute('data-bridge-step')||'1');
  if(step===1)window.KeepConnectors.syncGuide(form);
  window.KeepConnectors.setWizardStep(form,step+1);
  return;
 }
 const bridgeBack=e.target.closest('[data-keep-bridge-back]');
 if(bridgeBack){
  e.preventDefault();
  const form=bridgeBack.closest('[data-keep-connector-form]');
  if(!form||!window.KeepConnectors)return;
  const step=Number(form.getAttribute('data-bridge-step')||'1');
  window.KeepConnectors.setWizardStep(form,step-1);
  return;
 }
 const connectorTest=e.target.closest('[data-keep-connector-test]');
 if(connectorTest){
  e.preventDefault();
  const form=connectorTest.closest('[data-keep-connector-form]');
  const status=form&&form.querySelector('[data-keep-connector-status]');
  if(!form||!window.KeepConnectors)return;
  connectorTest.disabled=true;
  if(status)status.textContent='Testando conexão com o site…';
  try{
   window.KeepConnectors.saveConfig(state.brand,connectorConfigFromForm(form,'pending'));
   const result=await window.KeepConnectors.testConnection(state.brand);
   const saved=window.KeepConnectors.getConfig(state.brand);
   if(form.elements.status)form.elements.status.value=saved?saved.status:'error';
   if(status)status.textContent=result.message;
   if(result.ok)toast('Conexão confirmada.');
  }catch(error){if(status)status.textContent=error.message;}
  finally{connectorTest.disabled=false;}
  return;
 }
 const el=e.target.closest('[data-action]');
 if(el){e.preventDefault();const action=actions[el.dataset.action];if(action)action(el);return;}
 if(state.helpOpen&&!e.target.closest('#keep-help-dock'))setHelpOpen(false);
 if(e.target.classList.contains('overlay'))closeModal();
 const anchor=e.target.closest('a[href]');
 if(anchor){if(anchor.classList.contains('skip-link')){e.preventDefault();const main=$('#main');main?.setAttribute('tabindex','-1');main?.focus();return;}const href=anchor.getAttribute('href');if(href.startsWith('/')&&!href.startsWith('//')){e.preventDefault();closeModal();go(href);}else if(href.startsWith('#')){$('.mobile-menu')?.remove();state.mobileMenu=false;}}
});
document.addEventListener('mousedown',e=>{if(e.target.closest('.editor-toolbar button'))e.preventDefault();});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='radar-search'){state.radarSearch=el.value;refreshResults('#radar-results',radarResults);}
 if(el.id==='prompt-search'){state.promptSearch=el.value;refreshResults('#prompt-results',promptResults);}
 if(el.id==='article-search'){state.articleSearch=el.value;refreshResults('#articles-results',articleResults);}
 if(el.id==='media-search'){state.mediaSearch=el.value;refreshResults('#media-results',mediaResults);}
 if(el.id==='command-search')refreshResults('#command-results',()=>commandResults(el.value));
 if(el.id==='cms-title'){state.page.title=el.value;$('#cms-live-title').textContent=el.value;}
 if(el.id==='hub-search'){state.page.hubSearch=el.value;const cards=$('#hub-cards');if(cards)cards.innerHTML=articlesHomeCards();}
 if(el.id==='cms-description'){state.page.description=el.value;$('#cms-live-description').textContent=el.value;}
 if(el.id==='cms-live-title'){state.page.title=el.innerText;$('#cms-title').value=el.innerText;}
 if(el.id==='cms-live-description'){state.page.description=el.innerText;$('#cms-description').value=el.innerText;}
 if(el.closest('#article-content')){state.articleHtml=$('#article-content').innerHTML;state.articleTitle=$('#article-content h1')?.innerText||state.articleTitle;$('#save-state').innerHTML=icon('clock',12)+' Modificações por salvar';const words=$('#article-content').innerText.trim().split(/\s+/).filter(Boolean).length;$('#word-count').textContent=words+' palavras';}
});
document.addEventListener('change',e=>{
 if(e.target.matches&&e.target.matches('[data-keep-bridge-stack]')){const form=e.target.closest('[data-keep-connector-form]');if(form&&window.KeepConnectors&&window.KeepConnectors.syncGuide)window.KeepConnectors.syncGuide(form);}

 
 if(e.target.id==='cms-accent'){state.page.accentColor=e.target.value;const site=$('#cms-site');if(site)site.style.setProperty('--hub-accent',e.target.value);$$('.hub-swatch').forEach(s=>s.classList.toggle('is-active',(s.dataset.value||'').toLowerCase()===String(e.target.value).toLowerCase()));persist();}
 if(e.target.id==='hub-cover-upload'&&e.target.files&&e.target.files[0]){
  const file=e.target.files[0];
  if(!file.type.startsWith('image/')){toast('Envie uma imagem (JPG, PNG ou WebP).');return;}
  if(file.size>1800000){toast('Use uma imagem de até 1,5 MB.');return;}
  const reader=new FileReader();
  reader.onload=()=>{const dataUrl=String(reader.result||'');const item={id:'cover-'+Date.now(),name:file.name,kind:'Imagens',size:file.size>1048576?(file.size/1048576).toFixed(1)+' MB':Math.round(file.size/1024)+' KB',date:'Capa do hub',src:dataUrl,color:'#f0f2fc',icon:'image'};state.media.unshift(item);state.page.coverSrc=dataUrl;state.page.imageId=item.id;const gallery=$('#cms-gallery');if(gallery)gallery.firstElementChild.innerHTML=hubCoverMarkup();const preview=$('#hub-cover-preview');if(preview)preview.innerHTML=hubCoverMarkup();persist();toast('Capa enviada. Preferência: 1600×900 no desktop e 1080×1350 no mobile.');};
  reader.onerror=()=>toast('Não foi possível ler a imagem.');
  reader.readAsDataURL(file);
  e.target.value='';
  return;
 }
 if(e.target.id==='radar-lang')refreshResults('#radar-results',radarResults);
 if(e.target.id==='media-upload'){
  Array.from(e.target.files).forEach((f,i)=>{if(!/^(image\/|video\/|application\/pdf)/.test(f.type)){toast('Este tipo de arquivo não faz parte da biblioteca demonstrativa.');return;}state.media.push({id:'local-'+Date.now()+'-'+i,name:f.name,kind:f.type.startsWith('image')?'Imagens':f.type.startsWith('video')?'Vídeos':'Documentos',size:f.size>1048576?(f.size/1048576).toFixed(1)+' MB':Math.round(f.size/1024)+' KB',date:'Adicionado nesta sessão',src:URL.createObjectURL(f),color:'#f0f2fc',icon:f.type.startsWith('image')?'image':f.type.startsWith('video')?'video':'file'});});state.mediaFilter='Todos';refreshResults('#media-results',mediaResults);toast('Arquivos adicionados à demonstração desta sessão.');
 }
});
document.addEventListener('submit',e=>{
 const form=e.target;e.preventDefault();const data=new FormData(form);
 if(form.matches('[data-keep-connector-form]')){
  try{
   const next=connectorConfigFromForm(form,'pending');
   window.KeepConnectors.saveConfig(state.brand,next);
   const saveBtn=form.querySelector('[data-keep-bridge-save]')||form.querySelector('[type=submit]');
   const status=form.querySelector('[data-keep-connector-status]');
   if(saveBtn)saveBtn.disabled=true;
   if(status)status.textContent='Testando e conectando…';
   window.KeepConnectors.testConnection(state.brand).then(function(result){
    if(saveBtn)saveBtn.disabled=false;
    const saved=window.KeepConnectors.getConfig(state.brand);
    if(form.elements.status)form.elements.status.value=saved?saved.status:'error';
    if(status)status.textContent=result.message;
    if(!result.ok){toast(result.message||'Não foi possível conectar.');return;}
    closeModal();rerender();toast('Publish Bridge conectado.');
   }).catch(function(error){
    if(saveBtn)saveBtn.disabled=false;
    toast(error.message||'Não foi possível conectar.');
   });
  }catch(error){toast(error.message);}
  return;
 }
 if(form.id==='account-settings-form'){
  const profile=String(data.get('profile')||'').trim();
  const uiLang=String(data.get('uiLang')||'en');
  const timezone=String(data.get('timezone')||'Europe/Lisbon');
  const currentPassword=String(data.get('currentPassword')||'');
  const newPassword=String(data.get('newPassword')||'');
  const confirmPassword=String(data.get('confirmPassword')||'');
  if(!profile){toast('Informe o nome do usuário.');return;}
  const applyAccount=function(){
   state.profile=profile;state.uiLang=['en','de','nl','fr','es','it','pt'].includes(uiLang)?uiLang:'en';state.timezone=timezone;persist();
   const pack=typeof landingCopy==='function'?landingCopy():null;if(pack&&pack.htmlLang)document.documentElement.lang=pack.htmlLang;else document.documentElement.lang=state.uiLang;
   closeModal();rerender();toast('Conta Keep atualizada.');
  };
  if(newPassword||confirmPassword||currentPassword){
   if(newPassword.length<6){toast('A nova senha precisa ter ao menos 6 caracteres.');return;}
   if(newPassword!==confirmPassword){toast('A confirmação da senha não confere.');return;}
   const button=form.querySelector('[type=submit]')||document.querySelector('button[form=account-settings-form]');
   if(button)button.disabled=true;
   const run=window.KeepAuth&&window.KeepAuth.updatePassword?window.KeepAuth.updatePassword({currentPassword,newPassword}):Promise.resolve({error:'Troca de senha indisponível neste ambiente.'});
   run.then(function(result){if(button)button.disabled=false;if(result&&result.error){toast(result.error);return;}applyAccount();}).catch(function(){if(button)button.disabled=false;toast('Não foi possível trocar a senha agora.');});
   return;
  }
  applyAccount();
  return;
 }
 if(form.id==='workspace-settings-form'){
  const name=String(data.get('workspaceName')||'').trim()||state.brand;
  const brandImage=String(data.get('brandImage')||'');
  setWorkspaceSiteName(state.brand,name);
  setWorkspaceBrandImage(state.brand,brandImage);
  persist();closeModal();rerender();toast('Workspace '+state.brand+' atualizado.');
  return;
 }
 if(form.id==='brand-heart-form'){
  if(window.KeepBrand&&window.KeepBrand.saveHeart){
   const current=window.KeepBrand.getHeart(state.brand);
   window.KeepBrand.saveHeart(state.brand,{voice:Object.assign({},current.voice,{tone:String(data.get('tone')||''),person:String(data.get('person')||'você'),authorName:String(data.get('authorName')||''),authorPhoto:String(data.get('authorPhoto')||current.voice.authorPhoto||'')}),imagery:Object.assign({},current.imagery,{style:String(data.get('imageStyle')||''),styleRef:String(data.get('styleRef')||current.imagery.styleRef||'')}),templateId:String(data.get('templateId')||current.templateId)});
   toast('Brand Heart salvo para '+state.brand+'.');
   const stay=!!document.getElementById('workspace-settings-form');
   if(stay){workspaceSettingsModal();}else{rerender();}
  }
  return;
 }
 if(form.id==='login-form'){const mode=e.submitter&&e.submitter.dataset.mode||'sign-in';const button=e.submitter;if(button)button.disabled=true;window.KeepAuth.sign(mode,{email:String(data.get('email')||'').trim(),password:String(data.get('password')||'')}).then(result=>{if(button)button.disabled=false;if(!result)return;if(result.error){toast(result.error);return;}if(result.confirm){state.authNotice=result.confirm;rerender();return;}go('/app/overview');});return;}
 if(form.id==='lead-form'){const button=form.querySelector('button');if(button)button.disabled=true;window.KeepAuth.saveLead({name:String(data.get('name')||'').trim(),email:String(data.get('email')||'').trim(),site:String(data.get('site')||'').trim()}).then(result=>{if(button)button.disabled=false;if(result&&result.error){toast(result.error);return;}form.reset();toast('Recebemos seu contato. Em breve a gente fala com você.');});return;}
 if(form.id==='onboard-site'){state.onboardBrand=String(data.get('brand')).trim();state.onboardDomain=String(data.get('domain')).trim();state.onboardStep=2;rerender();}
 if(form.id==='onboard-goal'){go('/app/'+data.get('goal'));toast('Vamos começar por aqui. Os exemplos estão no workspace '+state.brand+'.');}
 if(form.id==='new-article-form'){
  const title=String(data.get('topic')).trim();if(!title)return;
  state.articleLang=primaryLanguage(String(data.get('lang')||''))||primaryLanguage((currentWorkspace().brandData&&currentWorkspace().brandData.langs)||'pt-BR');
  state.articleTitle=title;state.articleHtml=state.drafts.find(d=>d.title===title&&draftBrand(d)===state.brand)?.html||defaultArticle(title);
  modal('Uma boa ideia está tomando forma.','<div class="generation-state"><img src="' + KEEP_ASSET_URLS["assets/keep-mascot.png"] + '" alt=""><h3>Organizando o ponto de partida.</h3><p>Pergunta, estrutura e um caminho para a sua revisão.</p><div class="progress-track"><i></i></div><p class="fine-print">Preparando um rascunho demonstrativo.</p></div>');
  generationTimer=setTimeout(()=>{generationTimer=null;closeModal();go('/app/writer');if(currentRoute==='app/writer')rerender();toast('Seu exemplo está pronto. Agora ele ganha o seu olhar.');},2400);
 }
 if(form.id==='insert-link-form'){
  const text=String(data.get('text')),url=String(data.get('url'));if(!/^https?:\/\//i.test(url)){toast('Use um endereço iniciado por https://.');return;}
  closeModal();const editor=$('#article-content');editor.focus();if(selectedRange&&editor.contains(selectedRange.commonAncestorContainer)){const selection=window.getSelection();selection.removeAllRanges();selection.addRange(selectedRange);document.execCommand('insertHTML',false,'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(text)+'</a>');}else{const p=document.createElement('p');const a=document.createElement('a');a.href=url;a.textContent=text;a.target='_blank';a.rel='noopener noreferrer';p.append(a);editor.append(p);}state.articleHtml=editor.innerHTML;
 }
 if(form.id==='schedule-form'){saveArticle('Agendado',String(data.get('date')).split('-').reverse().join('/')+' às '+data.get('time'));closeModal();go('/app/articles');toast('Agendamento salvo na demonstração. Nenhuma tarefa real foi criada.');}
 if(form.id==='connect-form'){
  const name=form.dataset.name;
  const value=String(data.get('domain')||'').trim();
  if(!value){toast('Informe a propriedade ou o endereço.');return;}
  state.connections[name]=true;
  state.connectionMeta=Object.assign({},state.connectionMeta||{},{[name]:value});
  if(name==='CMS / Site'||name==='WordPress'){
   const brand=state.brand;
   state.workspaceBags=state.workspaceBags||{};
   const bag=state.workspaceBags[brand]||{};
   if(bag.brandData)bag.brandData.domain=value.replace(/^https?:\/\//,'').replace(/\/$/,'');
  }
  persist();closeModal();rerender();toast(name+' conectado a '+state.brand+'.');
 }
 if(form.id==='plan-form'){state.plan=String(data.get('plan')||'Growth');persist();closeModal();rerender();toast('Você está explorando o plano '+state.plan+'. Nenhuma cobrança foi feita.');}
});
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();commandModal();}
 if(e.key==='Escape'){closeModal();if(state.helpOpen)setHelpOpen(false);if(state.appSidebar){state.appSidebar=false;$('.sidebar')?.classList.remove('open');}}
 if(e.key==='Tab'&&$('.overlay')){
  const controls=$$('button,a[href],input,select,textarea,[tabindex="0"]',$('.modal')).filter(el=>!el.disabled&&el.offsetParent!==null);const first=controls[0],last=controls.at(-1);
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}
 }
});
document.addEventListener('paste',e=>{if(e.target.closest('[contenteditable="true"]')){e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'));}});
window.addEventListener('hashchange',route);
window.addEventListener('popstate',route);
window.addEventListener('keep:workspace-created',event=>{
 const prev=state.brand;
 const next=event.detail.workspace.name;
 stashWorkspace(prev);
 state.brand=next;
 ensureWorkspaceBag(next);
 applyWorkspaceBag(next);
 setWorkspaceSiteName(next,next);
 state.radarPillar='Todos';
 resetArticleForBrand(next);
 syncWorkspace();
 persist();
 rerender();
 toast('Workspace '+state.brand+' criado neste navegador.');
});
function readSettingsImage(file,onDone){
 if(!file||!file.type.startsWith('image/')){toast('Envie uma imagem (JPG, PNG ou WebP).');return;}
 if(file.size>1800000){toast('Use uma imagem de até 1,5 MB nesta demonstração.');return;}
 const reader=new FileReader();
 reader.onload=()=>onDone(String(reader.result||''));
 reader.onerror=()=>toast('Não foi possível ler o arquivo.');
 reader.readAsDataURL(file);
}
document.addEventListener('change',e=>{
 const brandFile=e.target.closest('#settings-brand-file');
 if(brandFile&&brandFile.files&&brandFile.files[0]){
  readSettingsImage(brandFile.files[0],dataUrl=>{
   const hidden=$('#settings-brand-image');if(hidden)hidden.value=dataUrl;
   const row=hidden&&hidden.closest('.field')&&hidden.closest('.field').querySelector('.settings-attach-row');
   if(row){const empty=row.querySelector('.settings-attach-empty,.settings-attach-preview');if(empty)empty.outerHTML=settingsAttachPreview(dataUrl,'brandImage');}
   toast('Imagem da marca pronta. Salve o workspace.');
  });
  return;
 }
 const authorFile=e.target.closest('#settings-author-file');
 if(authorFile&&authorFile.files&&authorFile.files[0]){
  readSettingsImage(authorFile.files[0],dataUrl=>{
   const hidden=$('#settings-author-photo');if(hidden)hidden.value=dataUrl;
   if(window.KeepBrand&&window.KeepBrand.saveHeart){const current=window.KeepBrand.getHeart(state.brand);window.KeepBrand.saveHeart(state.brand,{voice:Object.assign({},current.voice,{authorPhoto:dataUrl}),imagery:current.imagery,templateId:current.templateId});}
   authorFile.value='';rerender();toast('Foto do autor anexada em '+state.brand+'.');
  });
  return;
 }
 const styleFile=e.target.closest('#settings-style-file');
 if(styleFile&&styleFile.files&&styleFile.files[0]){
  readSettingsImage(styleFile.files[0],dataUrl=>{
   const hidden=$('#settings-style-ref');if(hidden)hidden.value=dataUrl;
   if(window.KeepBrand&&window.KeepBrand.saveHeart){const current=window.KeepBrand.getHeart(state.brand);window.KeepBrand.saveHeart(state.brand,{voice:current.voice,imagery:Object.assign({},current.imagery,{styleRef:dataUrl}),templateId:current.templateId});}
   styleFile.value='';rerender();toast('Referência visual anexada em '+state.brand+'.');
  });
 }
});
window.KeepPricing=KEEP_PRICING;
window.KeepUI={route,go};
if(window.KeepConsent&&typeof window.KeepConsent.init==='function'){
  try{window.KeepConsent.init();}catch(e){}
}
