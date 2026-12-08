'use strict';
const KEEP_ASSET_URLS={"assets/keep-logo-white.png":"/assets/keep-logo-white.png","assets/keep-mascot.png":"/assets/keep-mascot.png","assets/keep-icon.png":"/assets/keep-icon.png"};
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
 play:'m8 4 13 8-13 8z',pause:'M7 5h4v14H7zM13 5h4v14h-4z',more:'M5 12h.01M12 12h.01M19 12h.01',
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
 coin:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 3v14M8 7.5c1.2-1 2.5-1.5 4-1.5s2.8.5 4 1.5M8 16.5c1.2 1 2.5 1.5 4 1.5s2.8-.5 4-1.5',
 copy:'M8 5h11v14H8zM5 8H4v14h11v-1'
};
function icon(name,size=18,extra=''){return '<svg '+extra+' width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[name]||paths.spark)+'"/></svg>';}
function coinIcon(size=20){
 const star=Math.round(size*0.52);
 return '<span class="credit-coin" style="width:'+size+'px;height:'+size+'px" aria-hidden="true">'+
  '<svg width="'+star+'" height="'+star+'" viewBox="0 0 24 24" focusable="false">'+
   '<path fill="#fff" d="m12 3.2 2.55 7.35H22l-6 4.45 2.3 7.2L12 17.7 5.7 22.2l2.3-7.2-6-4.45h7.45z"/>'+
  '</svg>'+
  '</span>';
}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function logo(light=false,tiny=false){return '<span class="brand '+(light?'light ':'')+(tiny?'tiny':'')+'"><img class="brand-base" src="' + KEEP_ASSET_URLS["assets/keep-logo-white.png"] + '" alt="Keep"><img class="brand-blue" src="' + KEEP_ASSET_URLS["assets/keep-logo-white.png"] + '" alt="" aria-hidden="true"><img class="brand-mark" src="' + KEEP_ASSET_URLS["assets/keep-icon.png"] + '" alt="" aria-hidden="true"></span>';}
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
function draftBrand(a){return a&&a.brand?migrateBrandName(a.brand):'Adfert';}
function customWorkspaceRecords(){return savedRead().customWorkspaces||{};}
function isCustomWorkspace(name){return Object.prototype.hasOwnProperty.call(customWorkspaceRecords(),name);}

function migrateBrandName(name){
 if(!name)return name;
 const aliases=(window.KeepHandoff&&window.KeepHandoff.aliases)||{Adfert:'Adfert',nordwerk:'Adfert',Intrivia:'Intrivia',heliora:'Intrivia'};
 if(aliases[name])return aliases[name];
 return name;
}
function migrateWorkspaceMap(map){
 const out={};
 Object.keys(map||{}).forEach(function(k){
  const nk=migrateBrandName(k);
  const row=Object.assign({},out[nk]||{},map[k]||{});
  if(row.siteName)row.siteName=migrateBrandName(row.siteName);
  out[nk]=row;
 });
 return out;
}
function allWorkspaceNames(){const builtIns=canSeeAvalon()?['Adfert','Intrivia','Avalon']:['Adfert','Intrivia'];return [...builtIns,...Object.keys(customWorkspaceRecords())];}
function disabledWorkspaceNames(){const list=savedRead().disabledWorkspaces;return Array.isArray(list)?list.map(migrateBrandName).filter(Boolean):[];}
function isWorkspaceActive(name){name=migrateBrandName(name);return !disabledWorkspaceNames().includes(name);}
function visibleWorkspaceNames(){return allWorkspaceNames().filter(isWorkspaceActive);}
function clampBrand(name){name=migrateBrandName(name);const allowed=visibleWorkspaceNames(); return allowed.includes(name)?name:(allowed[0]||allWorkspaceNames()[0]||'Adfert');}
function setWorkspaceActive(name,active){
 name=migrateBrandName(name);
 if(!allWorkspaceNames().includes(name)){toast('Workspace não encontrado.');return false;}
 const ui=savedRead();
 let disabled=disabledWorkspaceNames().filter(n=>n!==name);
 if(!active){
  const remaining=allWorkspaceNames().filter(n=>n!==name&&!disabled.includes(n));
  if(!remaining.length){toast('Mantenha pelo menos um workspace ativo.');return false;}
  disabled.push(name);
 }
 try{
  localStorage.setItem('keep-ui-v1',JSON.stringify(Object.assign({},ui,{disabledWorkspaces:disabled})));
 }catch{toast('O navegador não permitiu atualizar este workspace.');return false;}
 if(!active&&state.brand===name){
  const next=clampBrand(visibleWorkspaceNames()[0]);
  if(next!==state.brand){stashWorkspace(state.brand);state.brand=next;applyWorkspaceBag(next);resetArticleForBrand(next);syncWorkspace();}
 }
 persist();
 return true;
}
const bootBrand=(()=>{let q=null;try{q=new URLSearchParams(location.search).get('brand');}catch(e){} if(q&&visibleWorkspaceNames().includes(q)) return clampBrand(q); const savedBrand=migrateBrandName(saved.brand); if(savedBrand&&visibleWorkspaceNames().includes(savedBrand)) return clampBrand(savedBrand); return canSeeAvalon()?'Avalon':'Adfert';})();
const bootWorkspaceSettings=(()=>{const map=migrateWorkspaceMap(Object.assign({},saved.workspaceSettings||{}));
 if(saved.siteName&&!map.Adfert)map.Adfert={siteName:migrateBrandName(saved.siteName)};
 ['Adfert','Intrivia','Avalon'].forEach(n=>{
  if(!map[n]){map[n]={siteName:n};return;}
  const sn=migrateBrandName(map[n].siteName||n);
  // Privacy aliases / default brand labels follow the workspace key.
  map[n].siteName=(['Adfert','Intrivia','Avalon','Nordwerk','Heliora'].includes(sn)?n:sn)||n;
 });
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
const state={brand:bootBrand,plan:saved.plan||'os',profile:saved.profile||'Matheus',drafts:saved.drafts||[],page:null,connections:{},siteName:saved.siteName||(canSeeAvalon()?'Avalon':'Adfert'),workspaceSettings:bootWorkspaceSettings,workspaceBags:bootWorkspaceBags,notify:{opportunities:true,articles:true,summary:false},articleHtml:'',articleTitle:'',media:[],radarPillar:'Todos',radarTab:'opportunities',radarSearch:'',articleSearch:'',articleFilter:'Todos',mediaFilter:'Todos',mediaSearch:'',promptEngine:'Todos',promptSearch:'',promptTab:'ia',chartPeriod:'6m',cmsDevice:'desktop',cmsPage:'Página inicial',mobileMenu:false,appSidebar:false,sidebarCollapsed:!!saved.sidebarCollapsed,helpOpen:false,tour:0,onboardStep:1,uiLang:(function(){const fromQ=window.KeepLandingI18n&&window.KeepLandingI18n.fromQuery?window.KeepLandingI18n.fromQuery():null;if(fromQ)return fromQ;if(['en','de','nl','fr','es','it','pt'].includes(saved.uiLang))return saved.uiLang;return (window.KeepLandingI18n&&window.KeepLandingI18n.detect?window.KeepLandingI18n.detect():'en');})(),timezone:saved.timezone||'Europe/Lisbon',connectionMeta:saved.connectionMeta&&typeof saved.connectionMeta==='object'?saved.connectionMeta:{},notifications:Array.isArray(saved.notifications)?saved.notifications:[],notificationsUnread:!!saved.notificationsUnread,credits:Number.isFinite(saved.credits)?saved.credits:48,billingCycle:saved.billingCycle==='year'?'year':'month'};
function workspaceSiteName(brand=state.brand){const row=state.workspaceSettings&&state.workspaceSettings[brand];return (row&&row.siteName)||brand;}
function setWorkspaceSiteName(brand,name){state.workspaceSettings=Object.assign({},state.workspaceSettings,{[brand]:Object.assign({},state.workspaceSettings[brand]||{},{siteName:name||brand})});state.siteName=workspaceSiteName(state.brand);}
function emptyWorkspaceBag(){return {connections:{},media:[],notify:{opportunities:true,articles:true,summary:false},articleHtml:'',articleTitle:'',page:null,radarPillar:'Todos',radarTab:'opportunities',radarSearch:'',articleSearch:'',articleFilter:'Todos',mediaFilter:'Todos',mediaSearch:'',promptEngine:'Todos',promptSearch:'',promptTab:'ia',chartPeriod:'6m',cmsDevice:'desktop',customPillars:[],customOpportunities:[],keepLigado:false,articleQueue:[],keepCatalog:[]};}
function ensureWorkspaceBag(brand){if(!state.workspaceBags)state.workspaceBags={};if(!state.workspaceBags[brand])state.workspaceBags[brand]=emptyWorkspaceBag();const bag=state.workspaceBags[brand];if(!Array.isArray(bag.customPillars))bag.customPillars=[];if(!Array.isArray(bag.customOpportunities))bag.customOpportunities=[];if(!Array.isArray(bag.articleQueue))bag.articleQueue=[];if(!Array.isArray(bag.keepCatalog))bag.keepCatalog=[];if(typeof bag.keepLigado!=='boolean')bag.keepLigado=false;return bag;}
function stashWorkspace(brand){brand=brand||state.brand;const bag=ensureWorkspaceBag(brand);Object.assign(bag,{connections:Object.assign({},state.connections||{}),media:(state.media||[]).slice(),notify:Object.assign({},state.notify||{}),articleHtml:state.articleHtml||'',articleTitle:state.articleTitle||'',page:state.page?Object.assign({},state.page):null,radarPillar:state.radarPillar||'Todos',radarTab:state.radarTab||'opportunities',radarSearch:state.radarSearch||'',articleSearch:state.articleSearch||'',articleFilter:state.articleFilter||'Todos',mediaFilter:state.mediaFilter||'Todos',mediaSearch:state.mediaSearch||'',promptEngine:state.promptEngine||'Todos',promptSearch:state.promptSearch||'',promptTab:state.promptTab||'ia',chartPeriod:state.chartPeriod||'6m',cmsDevice:state.cmsDevice||'desktop',customPillars:(bag.customPillars||[]).slice(),customOpportunities:(bag.customOpportunities||[]).slice(),keepLigado:!!bag.keepLigado,articleQueue:(bag.articleQueue||[]).slice(),keepCatalog:(bag.keepCatalog||[]).slice()});}
function applyWorkspaceBag(brand){const bag=ensureWorkspaceBag(brand);state.connections=Object.assign({},bag.connections);state.media=(bag.media||[]).slice();state.notify=Object.assign({opportunities:true,articles:true,summary:false},bag.notify||{});state.articleHtml=bag.articleHtml||'';state.articleTitle=bag.articleTitle||'';state.page=bag.page?Object.assign({},bag.page):null;state.radarPillar=bag.radarPillar||'Todos';state.radarTab=bag.radarTab||'opportunities';state.radarSearch=bag.radarSearch||'';state.articleSearch=bag.articleSearch||'';state.articleFilter=normalizeArticleFilter(bag.articleFilter||'Todos');state.mediaFilter=bag.mediaFilter||'Todos';state.mediaSearch=bag.mediaSearch||'';state.promptEngine=bag.promptEngine||'Todos';state.promptSearch=bag.promptSearch||'';state.promptTab=bag.promptTab||'ia';state.chartPeriod=bag.chartPeriod||'6m';state.cmsDevice=bag.cmsDevice||'desktop';}
function customPillarsFor(brand){return (ensureWorkspaceBag(brand||state.brand).customPillars||[]).map(p=>({name:p.name,icon:p.icon||'spark',count:Number(p.count)||0,_custom:true}));}
function customOpportunitiesFor(brand){return (ensureWorkspaceBag(brand||state.brand).customOpportunities||[]).slice();}
function pillarThemeSeeds(pillarName,brand){
 const b=brand||state.brand;
 const p=String(pillarName||'').trim();
 if(!p)return [];
 const slug=p.toLowerCase().replace(/\s+/g,'-').slice(0,36);
 return [
  {id:'custom-'+slug+'-1',title:'Como '+b+' responde às dúvidas sobre '+p+'?',pillar:p,intent:'Pergunta de mercado · assunto seu',text:'Assunto acrescentado por você. O Radar recomenda abrir um artigo citável com a voz de '+b+', FAQ e próximo passo comercial.',keyword:p.toLowerCase(),type:'Meio',icon:'spark',_custom:true},
  {id:'custom-'+slug+'-2',title:p+': o que o comprador precisa saber antes de decidir',pillar:p,intent:'Decisão de compra',text:'Tema sugerido para acompanhar “'+p+'”. Compare critérios, prove o diferencial de '+b+' e feche com um caminho claro.',keyword:(p+' decisão').toLowerCase(),type:'Fundo',icon:'pulse',_custom:true},
  {id:'custom-'+slug+'-3',title:'Onde '+b+' falta nas respostas de IA sobre '+p,pillar:p,intent:'Gap de citação',text:'O Radar acompanha este assunto. Priorize uma peça evergreen que a IA possa citar com prova, produto e Brand Heart.',keyword:(p+' ia geo').toLowerCase(),type:'Meio',icon:'radar',_custom:true}
 ];
}
function mergeRadarOpportunities(base,brand){
 const auto=(base||[]).slice();
 const seen=new Set(auto.map(o=>String(o.id)));
 customOpportunitiesFor(brand).forEach(o=>{
  if(seen.has(String(o.id)))return;
  seen.add(String(o.id));
  auto.push(o);
 });
 return auto;
}
function mergeRadarPillars(base,brand,opps){
 const pool=opps||opportunities||[];
 const auto=(base||[]).map(p=>({name:p.name,icon:p.icon||'spark',count:Number(p.count)||0}));
 const seen=new Set(auto.map(p=>String(p.name||'').toLowerCase()));
 customPillarsFor(brand).forEach(p=>{
  const key=String(p.name||'').toLowerCase();
  if(!key||seen.has(key))return;
  seen.add(key);
  const live=pool.filter(o=>String(o.pillar||'').toLowerCase()===key).length;
  auto.push({name:p.name,icon:p.icon||'spark',count:live||Number(p.count)||0,_custom:true});
 });
 return auto;
}
function refreshRadarLists(){
 const w=currentWorkspace();
 opportunities=mergeRadarOpportunities(w.opportunities,state.brand);
 pillars=mergeRadarPillars(w.pillars,state.brand,opportunities);
 catalog=w.catalog;
 prompts=w.prompts;
}
function addRadarPillar(name,icon){
 const label=String(name||'').trim().replace(/\s+/g,' ');
 if(label.length<2){toast('Dê um nome ao assunto.');return false;}
 if(label.length>48){toast('Use até 48 caracteres.');return false;}
 const key=label.toLowerCase();
 if((pillars||[]).some(p=>String(p.name||'').toLowerCase()===key)){toast('Esse assunto já existe.');return false;}
 const icons=['spark','radar','leaf','flask','pulse','box','image','globe'];
 const pick=icon||icons[(customPillarsFor(state.brand).length)%icons.length];
 const seeds=pillarThemeSeeds(label,state.brand);
 const bag=ensureWorkspaceBag(state.brand);
 bag.customPillars=(bag.customPillars||[]).concat([{name:label,icon:pick,count:seeds.length}]);
 bag.customOpportunities=(bag.customOpportunities||[]).concat(seeds);
 refreshRadarLists();
 const record=customWorkspaceRecords()[state.brand];
 if(record&&record.radar){
  record.radar.pillars=mergeRadarPillars(record.radar.pillars||[],state.brand,opportunities);
  try{
   const ui=savedRead();
   ui.customWorkspaces=ui.customWorkspaces||{};
   ui.customWorkspaces[state.brand]=record;
   localStorage.setItem('keep-ui-v1',JSON.stringify(Object.assign({},ui,{workspaceBags:state.workspaceBags})));
  }catch(e){}
 }
 state.radarPillar=label;
 persist();
 return true;
}
function brandDraftCount(brand){return (state.drafts||[]).filter(a=>draftBrand(a)===(brand||state.brand)).length;}
function normalizeArticleStatus(status){
 const s=String(status||'');
 if(s==='Rascunho'||s==='Rascunho enviado'||s==='Rascunho local')return 'Aguardando Revisão';
 if(s==='Criando'||s==='Aguardando Revisão'||s==='Agendado'||s==='Publicado')return s;
 return s||'Aguardando Revisão';
}
function normalizeArticleFilter(filter){
 const f=String(filter||'Todos');
 if(f==='Rascunho')return 'Aguardando Revisão';
 return f;
}
function demoArticlesForBrand(brand){if(brand!=='Adfert')return [];return [{title:'Como reduzir perdas de nitrogênio no campo',status:'Aguardando Revisão',date:'Para revisar',pillar:'Fertilizantes',icon:'leaf',type:'v2',brand:'Adfert'},{title:'Controle de pó: qualidade que acompanha o fertilizante',status:'Publicado',date:'22 out. 2026',pillar:'Aditivos',icon:'flask',type:'',brand:'Adfert'},{title:'O que faz um fertilizante empedrar?',status:'Agendado',date:'Exemplo de agendamento',pillar:'Aditivos',icon:'box',type:'v3',brand:'Adfert'},{title:'Keep está montando: fluidez do granulado na mistura',status:'Criando',date:'Keep Ligado',pillar:'Aditivos',icon:'spark',type:'v4',brand:'Adfert',source:'Radar'}];}
function persist(){try{stashWorkspace(state.brand);const existing=savedRead();localStorage.setItem('keep-ui-v1',JSON.stringify(Object.assign({},existing,{brand:state.brand,plan:state.plan,profile:state.profile,drafts:state.drafts,page:state.page,connections:state.connections,siteName:workspaceSiteName(),workspaceSettings:state.workspaceSettings,workspaceBags:state.workspaceBags,notify:state.notify,articleHtml:state.articleHtml,articleTitle:state.articleTitle,uiLang:state.uiLang,timezone:state.timezone,connectionMeta:state.connectionMeta||{},sidebarCollapsed:!!state.sidebarCollapsed,notifications:(state.notifications||[]).slice(0,20),notificationsUnread:!!state.notificationsUnread,credits:state.credits,billingCycle:state.billingCycle})));}catch{toast('O navegador não permitiu salvar as alterações nesta sessão.');}}
function isOsMember(){return state.plan==='os'||state.plan==='Keep OS'||state.plan==='Growth'||state.plan==='Scale';}
function formatCredits(n){return String(Math.max(0,Math.round(Number(n)||0)));}
function packPrice(pack){return isOsMember()?pack.memberPrice:pack.price;}
function headerCreditCoins(){
 return '<button type="button" class="credit-chip" data-action="go-plan" title="Créditos Keep" aria-label="'+formatCredits(state.credits)+' créditos Keep">'+coinIcon(20)+'<span class="credit-chip-val">'+formatCredits(state.credits)+'</span></button>';
}
function workspaceAvatar(name){
 const key=name||state.brand;
 const label=String((typeof workspaceSiteName==='function'?workspaceSiteName(key):key)||key||'KE').trim();
 const known={Adfert:'AD',Intrivia:'IN',Avalon:'AV',Adfert:'AD',Intrivia:'IN'};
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
function connectionsForBrand(brand){
 brand=brand||state.brand;
 if(brand===state.brand)return Object.assign({},state.connections||{});
 const bag=state.workspaceBags&&state.workspaceBags[brand];
 return Object.assign({},(bag&&bag.connections)||{});
}
function connectionChecklist(brand){
 brand=brand||state.brand;
 const conn=connectionsForBrand(brand);
 const cms=!!(conn['CMS / Site']||conn.WordPress);
 const bridge=window.KeepConnectors&&window.KeepConnectors.getConfig?window.KeepConnectors.getConfig(brand):null;
 const bridgeOn=!!(bridge&&bridge.status==='connected');
 const gsc=!!conn['Search Console'];
 const ga=!!conn.Analytics;
 return [
  {id:'cms',label:'CMS / Site',on:cms},
  {id:'bridge',label:'Publish Bridge',on:bridgeOn},
  {id:'gsc',label:'Search Console',on:gsc},
  {id:'ga',label:'Analytics',on:ga}
 ];
}
function workspaceConnectionScore(brand){
 const list=connectionChecklist(brand);
 const done=list.filter(function(x){return x.on;}).length;
 return {done:done,total:list.length,pct:Math.round((done/Math.max(list.length,1))*100),all:done===list.length,none:done===0,list:list};
}
function workspaceIsOnline(brand){return workspaceConnectionScore(brand).all;}
function workspaceConnTone(brand){
 const score=workspaceConnectionScore(brand);
 if(score.all)return 'green';
 if(score.none)return 'red';
 return 'amber';
}
function workspaceConnLabel(brand){
 const score=workspaceConnectionScore(brand);
 if(score.all)return 'Ligado · 4 de 4';
 if(score.none)return 'Desligado · 0 de 4';
 return 'Em progresso · '+score.done+' de '+score.total;
}
function headerConnectionPill(){
 const score=workspaceConnectionScore();
 if(score.all){
  return '<button type="button" class="header-status-pill header-status-pill--on" data-action="go-integrations" aria-label="Workspace ligado · 4 de 4 conexões" title="Todas as conexões ativas">'+pill('Ligado','green',true)+'</button>';
 }
 if(score.done===0){
  return '<button type="button" class="header-status-pill" data-action="go-integrations" aria-label="Workspace desligado" title="Nenhuma conexão ativa ainda">'+pill('Desligado','red',true)+'</button>';
 }
 return '<button type="button" class="header-status-pill header-status-progress" data-action="go-integrations" aria-label="Conexões '+score.done+' de '+score.total+'" title="'+score.done+' de '+score.total+' conexões ativas">'+
  '<span class="header-conn-meta"><strong>'+score.done+'/'+score.total+'</strong></span>'+
  '<span class="header-conn-track" aria-hidden="true"><i style="width:'+score.pct+'%"></i></span>'+
  '</button>';
}
function customWorkspace(name){
 const record=customWorkspaceRecords()[name];
 if(!record)return null;
 if(record.radar&&record.radar.opportunities){
  const pack=cloneWorkspacePack(record.radar);
  pack.hermes=record.templateId==='digest'||record.templateId==='ebookgpt'||!!pack.hermes;
  if(pack.brandData){pack.brandData.domain=pack.brandData.domain||record.domain||'';pack.brandData.langs=pack.brandData.langs||record.langs||'PT-BR';}
  return pack;
 }
 return bootstrapCustomRadar(record);
}
function workspaceOf(name){
 name=migrateBrandName(name);
 const built=workspaces[name]||(window.KeepHandoff&&window.KeepHandoff.workspaces&&window.KeepHandoff.workspaces[name]);
 if(built)return built;
 const custom=customWorkspace(name);
 if(custom)return custom;
 return workspaces.Adfert||Object.values(workspaces)[0]||bootstrapCustomRadar({name:name,domain:''});
}
function brandQuery(){try{return new URLSearchParams(location.search).get('brand');}catch(e){return null;}}
const WORKSPACE_NAMES=['Adfert','Intrivia','Avalon'];
function handoffWorkspaces(){
 const pack=window.KeepHandoff&&window.KeepHandoff.workspaces;
 return pack&&typeof pack==='object'?pack:{};
}
function cloneWorkspacePack(w){
 if(!w)return null;
 return JSON.parse(JSON.stringify(w));
}
function bootstrapCustomRadar(record){
 const name=record.name||'Marca';
 const domain=record.domain||'';
 const heart=(window.KeepBrand&&window.KeepBrand.getHeart)?window.KeepBrand.getHeart(name):null;
 const tone=(heart&&heart.voice&&heart.voice.tone)||'';
 const style=(heart&&heart.imagery&&heart.imagery.style)||'';
 const pillarName='Presença da marca';
 const pillars=[{name:pillarName,icon:'radar',count:0},{name:'Produto e oferta',icon:'spark',count:0},{name:'Decisão de compra',icon:'pulse',count:0}];
 const seedQueries=[
  'Como escolher '+name+'?',
  'O que é '+name+' e para quem serve?',
  name+' vale a pena?',
  'Alternativas a '+name,
  'Como '+name+' aparece nas respostas de IA?'
 ];
 if(domain)seedQueries.push('site:'+domain+' autoridade editorial');
 const opportunities=seedQueries.map(function(q,i){
  return {id:i+1,title:q,pillar:i%2?pillarName:'Produto e oferta',intent:'Pergunta que o Radar precisa responder com a voz da marca',text:'Semente do onboarding Keep · domínio '+domain+'. Aprofunda com Brand Heart'+(tone?(' · tom: '+tone.slice(0,80)):'')+'.',keyword:q.toLowerCase(),type:i<2?'Meio':'Fundo',icon:i%2?'radar':'spark',_seed:true};
 });
 const prompts=seedQueries.slice(0,5).map(function(q,i){
  return {q:q,engine:['ChatGPT','Perplexity','Gemini','Claude','Copilot'][i%5],status:'Invisível',pillar:pillarName,gap:'Workspace novo · handoff ao vivo ainda não rodou no backend. Use o Radar para priorizar a primeira pauta.'};
 });
 if(style){
  opportunities.push({id:opportunities.length+1,title:'Como manter a identidade visual de '+name+' em cada artigo?',pillar:'Presença da marca',intent:'Consistência de imagem',text:style.slice(0,220),keyword:'estilo de imagem '+name.toLowerCase(),type:'Meio',icon:'image',_seed:true});
 }
 return {
  brandData:{pt:0,total:0,intents:prompts.length,links:0,orphans:0,ttfb:0,geo:0,articles:0,langs:record.langs||'PT-BR',domain:domain,structure:0,coverage:0,langScore:0},
  pillars:pillars,
  opportunities:opportunities,
  catalog:[],
  prompts:prompts,
  monthlyBriefs:[],
  pageDefault:{title:name+'.',description:'Workspace criado no Keep · aguardando a leitura do site.'},
  hermes:(record.templateId==='digest'||record.templateId==='ebookgpt'),
  source:'onboarding-seed'
 };
}
const workspaces=handoffWorkspaces();
let brandData={}, pillars=[], opportunities=[], catalog=[], prompts=[];
function currentWorkspace(){return workspaceOf(state.brand);}
function syncWorkspace(){
 state.brand=clampBrand(state.brand);
 const w=currentWorkspace();
 brandData=Object.fromEntries(visibleWorkspaceNames().map(n=>[n,workspaceOf(n).brandData]));
 refreshRadarLists();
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
 if(state.brand==='Intrivia')return '#1F4D3A';
 return '#4B6BFB';
}
function hubPageExtras(){
 return {_workspace:state.brand,_kind:'articles-home',accentColor:hubDefaultAccent(),coverSrc:'',coverDesktopSrc:'',coverMobileSrc:'',imageId:null,imageIdMobile:null,hubSearch:'',hubCategory:'Todas'};
}
applyWorkspaceBag(bootBrand);
syncWorkspace();
stashWorkspace(bootBrand);
const navItems=[['overview','grid','Visão geral'],['radar','radar','Radar'],['prompts','spark','Buscas'],['audit','pulse','Saúde'],['editor','monitor','Home Blog'],['articles','file','Artigos'],['media','image','Mídia'],['integrations','link','Conexões']];
function normalizeChartPeriod(value){
 const allowed=['30d','60d','90d','6m','12m'];
 return allowed.includes(value)?value:'6m';
}
function chartPeriodLabels(period){
 period=normalizeChartPeriod(period);
 if(period==='30d')return ['D1','D7','D14','D21','D28','D30'];
 if(period==='60d')return ['D1','D12','D24','D36','D48','D60'];
 if(period==='90d')return ['D1','D18','D36','D54','D72','D90'];
 if(period==='12m')return ['Jan','Mar','Mai','Jul','Set','Nov'];
 return ['Jun','Jul','Ago','Set','Out','Nov'];
}
function brandAuthorityScore(d){
 d=d||{};
 const vals=[Number(d.structure)||0,Number(d.geo)||0,Number(d.coverage)||0,Number(d.langScore)||0];
 return Math.round(vals.reduce(function(a,b){return a+b;},0)/4);
}
function authorityChartPath(score,alternate){
 const end=Math.round(190-Math.max(12,Math.min(100,Number(score)||0))*1.52);
 const lift=alternate?52:46;
 if(alternate)return 'M35 '+(end+lift)+'C90 '+(end+lift-6)+' 110 '+(end+lift-14)+' 150 '+(end+34)+'S225 '+(end+26)+' 270 '+(end+20)+'S355 '+(end+14)+' 390 '+(end+10)+'S460 '+(end+6)+' 510 '+(end+3)+'S590 '+(end+1)+' 635 '+end;
 return 'M35 '+(end+lift)+'C90 '+(end+lift-4)+' 110 '+(end+38)+' 150 '+(end+32)+'S225 '+(end+26)+' 270 '+(end+20)+'S340 '+(end+16)+' 390 '+(end+12)+'S460 '+(end+8)+' 510 '+(end+5)+'S580 '+(end+2)+' 635 '+end;
}
function graph(compact=false,period='6m',authority){
 period=normalizeChartPeriod(period);
 const alternate=period==='12m'||period==='90d';
 const blue=alternate?'M35 157C90 157 100 129 150 132S225 100 270 111S355 72 390 79S460 25 510 42S590 20 635 14':'M35 154C85 154 100 164 150 136S225 150 270 112S340 112 390 80S460 100 510 55S580 75 635 27';
 const authScore=authority==null?brandAuthorityScore(brandData[state.brand]):Number(authority)||0;
 const green=authorityChartPath(authScore,alternate);
 const labels=chartPeriodLabels(period);
 const uid=compact?'c':('p-'+period);
 const yAxis=!compact?('<div class="chart-y-labels" aria-hidden="true">'+[20,15,10,5,0].map(function(n){return '<span>'+n+'</span>';}).join('')+'</div>'):'';
 const xAxis='<div class="chart-x-labels" aria-hidden="true">'+labels.map(function(m){return '<span>'+esc(m)+'</span>';}).join('')+'</div>';
 const svg='<svg class="'+(compact?'chart-svg chart-svg--compact':'chart-svg')+'" viewBox="0 0 670 200" preserveAspectRatio="none" role="img" aria-label="Evolução de artigos, intenções e autoridade da marca"><defs><linearGradient id="chart-fill-'+uid+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4b6bfb" stop-opacity=".13"/><stop offset="100%" stop-color="#4b6bfb" stop-opacity="0"/></linearGradient></defs>'+
  [30,70,110,150,190].map(function(y){return '<path d="M35 '+y+'H640" stroke="#eceef5"/>';}).join('')+
  '<path d="'+blue+'L635 190H35Z" fill="url(#chart-fill-'+uid+')"/><path d="M35 170C110 170 110 180 150 165S220 175 270 155S340 170 390 128S470 149 510 119S580 132 635 95" stroke="#bbb8df" fill="none" stroke-width="2" stroke-dasharray="4 5"/><path d="'+blue+'" stroke="#4b6bfb" fill="none" stroke-width="2.5"/><path d="'+green+'" stroke="#7dcea0" fill="none" stroke-width="2.5"/>'+
  '</svg>';
 return '<div class="chart-frame'+(compact?' chart-frame--compact':'')+'">'+yAxis+'<div class="chart-plot">'+svg+xAxis+'</div></div>';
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
function sideLink(item,active){return '<a class="side-link '+(item[0]===active||(active==='writer'&&item[0]==='articles')?'active':'')+'" href="/app/'+item[0]+'" title="'+esc(item[2])+'" aria-label="'+esc(item[2])+'">'+icon(item[1],16)+'<span class="side-link-label">'+item[2]+'</span>'+(item[0]==='articles'?'<span class="side-count">'+brandDraftCount()+'</span>':'')+'</a>';}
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
function templatePickerMarkup(selected){
 const templates=(window.KeepBrand&&window.KeepBrand.listTemplates)?window.KeepBrand.listTemplates():[{id:'digest',name:'Digest',blurb:'Leitura leve'},{id:'editorial',name:'Editorial',blurb:'Leitura completa'}];
 selected=selected||'digest';
 return '<div class="field template-field"><span>Template de artigo</span><p class="settings-help">Escolha o molde desta marca. Abra o template completo se quiser ver a estrutura.</p><input type="hidden" name="templateId" id="settings-template-id" value="'+esc(selected)+'"><div class="template-picker template-picker--list" role="listbox" aria-label="Templates de artigo">'+templates.map(function(t){
  const active=t.id===selected;
  return '<article class="template-pick template-pick--plain'+(active?' is-active':'')+'" role="option" aria-selected="'+(active?'true':'false')+'" data-action="pick-template" data-id="'+esc(t.id)+'"><div class="template-pick-body"><strong>'+esc(t.name)+(active?' <em class="template-pick-inline">Ativo</em>':'')+'</strong><p>'+esc(t.blurb||'')+'</p><button type="button" class="btn ghost small" data-action="preview-template" data-id="'+esc(t.id)+'">Ver template completo '+icon('external',13)+'</button></div></article>';
 }).join('')+'</div></div>';
}
function previewTemplateModal(id,from){
 state.templatePreviewFrom=from||state.templatePreviewFrom||'brand-heart';
 const templates=window.KeepBrand&&window.KeepBrand.listTemplates?window.KeepBrand.listTemplates():[];
 const meta=templates.find(function(t){return t.id===id;})||{id:id,name:id==='editorial'?'Editorial · Leitura completa':'Digest · Leitura leve',blurb:''};
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 let html='';
 try{
  html=window.KeepBrand&&window.KeepBrand.renderTemplate?window.KeepBrand.renderTemplate(id,{title:'Prévia · '+meta.name,topic:'a pergunta que o comprador já está fazendo',brand:state.brand,heart:heart}):'';
 }catch(e){html='<p>Não foi possível montar a prévia deste template.</p>';}
 const backAction=state.templatePreviewFrom==='articles'?'articles-templates':'back-brand-heart';
 const backLabel=state.templatePreviewFrom==='articles'?'Voltar aos templates':'Voltar ao Brand Heart';
 modal(meta.name,'<p class="template-preview-lede">'+esc(meta.blurb||'Estrutura completa usada nos novos artigos desta marca.')+'</p><div class="template-full-preview">'+html+'</div>',btn('Usar este template','use-template','','check','data-id="'+esc(id)+'"')+btn(backLabel,backAction,'secondary',''),true,'Template completo · '+esc(state.brand));
}
function brandImageStyleReady(brand){
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(brand||state.brand):null;
 const style=String((heart&&heart.imagery&&heart.imagery.style)||'').trim();
 const ref=String((heart&&heart.imagery&&heart.imagery.styleRef)||'').trim();
 return !!(style||ref);
}
function articlesTemplatesModal(){
 state.templatePreviewFrom='articles';
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 const selected=heart&&heart.templateId==='ebookgpt'?'digest':((heart&&heart.templateId)||'digest');
 const templates=(window.KeepBrand&&window.KeepBrand.listTemplates)?window.KeepBrand.listTemplates():[{id:'digest',name:'Digest',blurb:'Leitura leve'},{id:'editorial',name:'Editorial',blurb:'Leitura completa'}];
 const cards=templates.map(function(t){
  const active=t.id===selected;
  return '<article class="template-pick'+(active?' is-active':'')+'" role="option" aria-selected="'+(active?'true':'false')+'" data-action="pick-articles-template" data-id="'+esc(t.id)+'">'+
   '<div class="template-pick-media">'+(active?'<span class="template-pick-badge">Ativo</span>':'')+templateThumb(t.id)+'</div>'+
   '<div class="template-pick-body"><strong>'+esc(t.name)+'</strong><p>'+esc(t.blurb||'')+'</p>'+
   '<button type="button" class="btn ghost small" data-action="preview-template" data-id="'+esc(t.id)+'" data-from="articles">Ver prévia '+icon('external',13)+'</button></div></article>';
 }).join('');
 modal('Templates de artigo','<p class="template-preview-lede">Escolha o molde desta marca. A miniatura mostra o ritmo da peça; a prévia abre a estrutura completa.</p><div class="template-picker" role="listbox" aria-label="Templates de artigo">'+cards+'</div>',btn('Fechar','close-modal','secondary',''),true,'Estilo editorial · '+esc(state.brand));
}
function brandLanguagesSelected(heart){
 if(heart&&Array.isArray(heart.languages)&&heart.languages.length){
  return heart.languages.map(function(code){return primaryLanguage(code);}).filter(Boolean);
 }
 const raw=(brandData[state.brand]&&brandData[state.brand].langs)||(currentWorkspace().brandData&&currentWorkspace().brandData.langs)||'pt-BR';
 const parsed=String(raw).split(/[·,|/]/).map(function(part){return primaryLanguage(part.trim());}).filter(Boolean);
 return parsed.length?parsed:['pt-BR'];
}
function brandHeartLangMultiSelect(selected){
 const chosen=Array.isArray(selected)&&selected.length?selected:['pt-BR'];
 const set={};
 chosen.forEach(function(code){set[code]=true;});
 return '<div class="field brand-lang-field"><span>Idiomas do artigo</span>'+
  '<div class="brand-lang-chips" role="group" aria-label="Idiomas do artigo desta marca">'+
   articleLanguageOptions().map(function(row){
    const on=!!set[row[0]];
    return '<label class="brand-lang-chip'+(on?' is-on':'')+'"><input type="checkbox" name="languages" value="'+esc(row[0])+'"'+(on?' checked':'')+'>'+esc(row[1])+'</label>';
   }).join('')+
  '</div><small>Pode marcar mais de um. O Keep usa esses idiomas nos artigos desta marca.</small></div>';
}
function syncBrandLanguages(list){
 const langs=(Array.isArray(list)&&list.length?list:['pt-BR']).map(function(code){return primaryLanguage(code);}).filter(Boolean);
 const label=langs.join(' · ');
 if(brandData[state.brand])brandData[state.brand].langs=label;
 const pack=workspaceOf(state.brand);
 if(pack&&pack.brandData)pack.brandData.langs=label;
 const records=customWorkspaceRecords();
 if(records[state.brand]){
  records[state.brand].langs=label;
  if(records[state.brand].radar&&records[state.brand].radar.brandData)records[state.brand].radar.brandData.langs=label;
  try{
   const ui=savedRead();
   ui.customWorkspaces=ui.customWorkspaces||{};
   ui.customWorkspaces[state.brand]=records[state.brand];
   localStorage.setItem('keep-ui-v1',JSON.stringify(ui));
  }catch(e){}
 }
 return langs;
}
function brandHeartFormMarkup(){
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):{voice:{tone:'',person:'você',authorName:'',authorPhoto:'',forbidden:[],cta:''},imagery:{style:'',styleRef:'',ratio:'16:9',palette:['#221C7A','#4B6BFB','#F6F7FB']},templateId:'digest',languages:['pt-BR']};
 const authorPhoto=heart.voice&&heart.voice.authorPhoto||'';
 const styleRef=heart.imagery&&heart.imagery.styleRef||'';
 const selectedTpl=heart.templateId==='ebookgpt'?'digest':(heart.templateId||'digest');
 return '<form id="brand-heart-form" class="settings-block brand-heart-block">'+
  '<div class="settings-block-head"><h3>Brand Heart</h3><p>Voz, autor, idiomas e visual desta marca.</p></div>'+
  '<div class="brand-heart-grid">'+
   '<label class="field"><span>Tom de voz</span><input name="tone" value="'+esc(heart.voice&&heart.voice.tone||'')+'" placeholder="Direto, técnico, sem jargão vazio"></label>'+
   '<div class="field settings-author-block"><span>Autor da marca</span><p class="settings-help">Quem assina os artigos. Foto real ou autor de demonstração com IA.</p><input name="authorName" value="'+esc(heart.voice&&heart.voice.authorName||'')+'" placeholder="Ex.: Ana Ribeiro, editora Avalon"><div class="settings-attach-row">'+settingsAttachPreview(authorPhoto,'authorPhoto')+'<div class="settings-attach-actions"><button type="button" class="btn secondary small" data-action="pick-author-photo">Anexar foto '+icon('image',14)+'</button><button type="button" class="btn ghost small" data-action="ai-author">Criar com IA '+icon('spark',14)+'</button><input type="hidden" name="authorPhoto" id="settings-author-photo" value="'+esc(authorPhoto)+'"><input type="file" id="settings-author-file" accept="image/*" hidden></div></div></div>'+
   '<label class="field"><span>Pessoa gramatical</span><input name="person" value="'+esc(heart.voice&&heart.voice.person||'você')+'" placeholder="você / nós"><small>Como o texto se dirige ao leitor.</small></label>'+
   brandHeartLangMultiSelect(brandLanguagesSelected(heart))+
   '<div class="field image-prompt-field"><span>Prompt de imagem</span><p class="settings-help">Design system visual desta marca: luz, assunto, paleta e regras da série de capas. Em inglês para o gerador; a referência anexa ancora o look.</p><textarea name="imageStyle" id="settings-image-prompt" rows="8" maxlength="2400" placeholder="Article cover system for this brand, 16:9… light… subject world… palette… lens rules… no text…">'+esc(heart.imagery&&heart.imagery.style||'')+'</textarea><div class="image-prompt-toolbar"><small>Só desta marca · 16:9 · sem texto na arte · série consistente entre artigos</small></div><div class="settings-attach-row">'+settingsAttachPreview(styleRef,'styleRef')+'<div class="settings-attach-actions"><button type="button" class="btn secondary small" data-action="pick-style-ref">Anexar referência visual '+icon('image',14)+'</button><input type="hidden" name="styleRef" id="settings-style-ref" value="'+esc(styleRef)+'"><input type="file" id="settings-style-file" accept="image/*" hidden></div></div></div>'+
   templatePickerMarkup(selectedTpl)+
  '</div>'+
 '</form>';
}
function saveBrandHeartFromForm(form){
 if(!form||!window.KeepBrand||!window.KeepBrand.saveHeart)return false;
 const data=new FormData(form);
 const current=window.KeepBrand.getHeart(state.brand);
 const languages=syncBrandLanguages(data.getAll('languages').map(function(v){return String(v||'');}));
 window.KeepBrand.saveHeart(state.brand,{
  voice:Object.assign({},current.voice,{
   tone:String(data.get('tone')||''),
   person:String(data.get('person')||'você'),
   authorName:String(data.get('authorName')||''),
   authorPhoto:String(data.get('authorPhoto')||current.voice.authorPhoto||'')
  }),
  imagery:Object.assign({},current.imagery,{
   style:String(data.get('imageStyle')||''),
   styleRef:String(data.get('styleRef')||current.imagery.styleRef||'')
  }),
  templateId:String(data.get('templateId')||current.templateId),
  languages:languages
 });
 return true;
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
function brandHeartModal(opts){
 opts=opts||{};
 const fromArticle=!!(opts.fromArticle||state.returnToNewArticle);
 state.returnToNewArticle=fromArticle;
 const note=fromArticle
  ?'<p class="modal-lede-note">Configure o prompt de imagem e a referência visual desta marca. Depois volte a criar o artigo.</p>'
  :'';
 const back=fromArticle
  ?('<button type="button" class="btn secondary" data-action="resume-new-article">Voltar</button>')
  :('<button type="button" class="btn secondary" data-action="close-modal">Voltar</button>');
 const foot=back+'<button type="submit" form="brand-heart-form" class="btn">Salvar '+icon('check',14)+'</button>';
 modal('Brand Heart',note+'<div class="settings-shell">'+brandHeartFormMarkup()+'</div>',foot,true,'Voz, autor e imagens · '+esc(state.brand));
 if(fromArticle){
  setTimeout(function(){
   const field=document.querySelector('.image-prompt-field');
   if(field)field.scrollIntoView({behavior:'smooth',block:'center'});
  },40);
 }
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
 const foot='<button type="button" class="btn secondary" data-action="workspace">Voltar</button><button type="submit" form="workspace-settings-form" class="btn">Salvar '+icon('check',14)+'</button>';
 modal('Workspace · '+esc(state.brand),body,foot,true,'Configurações da marca · Brand Heart incluso');
}
function workspacePickerModal(){
 const rows=allWorkspaceNames().map(function(b){
  const w=workspaceOf(b);
  const active=isWorkspaceActive(b);
  const current=state.brand===b&&active;
  const tone=workspaceConnTone(b);
  const statusTitle=workspaceConnLabel(b);
  return '<div class="option-card workspace-row'+(active?'':' is-inactive')+(current?' is-current':'')+'">'
   +'<button type="button" class="workspace-row-main" data-action="switch-brand" data-value="'+esc(b)+'" '+(active?'':'disabled')+'>'
   +'<span class="workspace-row-avatar">'+workspaceAvatarMarkup(b)+'<i class="workspace-conn-dot '+tone+'" title="'+esc(statusTitle)+'" aria-label="'+esc(statusTitle)+'"></i></span>'
   +'<span class="workspace-row-copy"><strong>'+esc(b)+'</strong><p>'+esc(w.brandData.domain||'')+(active?'':' · desativado')+'</p></span>'
   +(current?'<span class="workspace-row-check" aria-hidden="true">'+icon('check',17)+'</span>':'')
   +'</button>'
   +'<button type="button" class="icon-btn" data-action="workspace-settings" data-value="'+esc(b)+'" aria-label="Configurar '+esc(b)+'" title="Configurar workspace">'+icon('gear',16)+'</button>'
   +'<button type="button" class="icon-btn'+(active?'':' is-activate')+'" data-action="toggle-workspace" data-value="'+esc(b)+'" data-active="'+(active?'1':'0')+'" aria-label="'+(active?'Desativar ':'Ativar ')+esc(b)+'" title="'+(active?'Desativar workspace':'Ativar workspace')+'">'+icon(active?'trash':'refresh',16)+'</button>'
   +'</div>';
 }).join('');
 modal('Workspaces','<p style="margin-bottom:15px">Escolha a marca. Verde ligado, laranja em progresso, vermelho desligado. Engrenagem abre a configuração; lixeira desativa sem apagar dados.</p>'
  +rows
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
 return '<div class="app-layout'+(sideHidden?' sidebar-collapsed':'')+'"><aside class="sidebar '+(state.appSidebar?'open':'')+'"><a href="/" aria-label="Voltar ao site do Keep">'+logo()+'</a><button class="workspace-select" data-action="workspace">'+workspaceAvatarMarkup(state.brand)+'<span><strong>'+state.brand+'</strong><small>Workspace da marca</small></span>'+icon('down',13)+'</button><div class="side-label">Entenda o cenário</div>'+navItems.slice(0,4).map(n=>sideLink(n,active)).join('')+'<div class="side-label">Coloque em movimento</div>'+navItems.slice(4,7).map(n=>sideLink(n,active)).join('')+'<div class="side-label">Seu espaço</div>'+navItems.slice(7).map(n=>sideLink(n,active)).join('')+'<div class="side-bottom"><button type="button" class="sidebar-profile" data-action="user-menu" aria-haspopup="dialog" aria-label="Conta"><span class="profile-avatar">'+accountInitials()+'</span><span><strong>'+esc(accountLabel())+'</strong><small>Conta confirmada</small></span>'+icon('down',12)+'</button></div></aside><div class="sidebar-scrim" data-action="close-sidebar"></div><div class="app-right"><header class="app-header"><div style="display:flex;align-items:center;gap:8px"><button class="icon-btn sidebar-toggle" data-action="toggle-sidebar" aria-label="'+sideToggleLabel+'" title="'+sideToggleLabel+'" aria-expanded="'+(!sideHidden)+'">'+icon(sideHidden?'menu':'panel',20)+'</button><div class="breadcrumb"><span>Workspace</span>'+icon('chevron',10)+'<strong>'+state.brand+'</strong>'+icon('chevron',10)+'<span>'+(navItems.find(n=>n[0]===active)?.[2]||(active==='writer'?'Editor de artigo':'Configurações'))+'</span></div></div><div class="header-actions">'+headerConnectionPill()+'<button class="search-trigger" data-action="search" aria-label="Buscar no Keep">'+icon('search',14)+'<span>Encontre no Keep</span><kbd>⌘ K</kbd></button>'+headerCreditCoins()+'<button class="icon-btn notification-btn'+(state.notificationsUnread?' has-unread':'')+'" data-action="notifications" aria-label="'+(state.notificationsUnread?'Abrir notificações (novas)':'Abrir notificações')+'">'+icon('bell',18)+'</button>'+headerWorkspaceAvatar()+'</div></header><main class="app-main" id="main">'+body+'</main></div>'+helpDockMarkup()+'</div>';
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
 const authority=brandAuthorityScore(d);
 const fundo=links;
 const meio=Math.max(Math.min(Math.round(pt*0.35), pt-fundo),0);
 const topo=Math.max(pt-meio-fundo,0);
 const authorityTemp=function(n){n=Number(n)||0;if(n>=75)return 'green';if(n>=55)return 'orange';if(n>=35)return 'yellow';return 'red';};
 const scoreColor=function(n){return({green:'#1f9d63',orange:'#d97706',yellow:'#ca8a04',red:'#dc2626'})[authorityTemp(n)];};
 const authTemp=authorityTemp(authority);
 const cards=[['Estrutura & canonical',structure,'Estrutura do site'],['Prontidão GEO',geo,'Citação em IA'],['Autoridade temática',coverage,'Cobertura de temas'],['Arquitetura de idiomas',langScore,'Idiomas do workspace']].map(function(s,i){
  return '<article class="overview-scorecard"><span class="overview-scorecard-num">'+(i+1)+'.</span><div><h3>'+esc(s[0])+'</h3><strong style="color:'+scoreColor(s[1])+'">'+s[1]+'<small>/100</small></strong><p>'+esc(s[2])+'</p></div></article>';
 }).join('');
 return '<div class="overview-summary">'+pageTitle('Visão geral','Resumo de '+esc(state.brand)+(domain?' · '+esc(domain):'')+'.',btn('Comparar','compare','secondary','compare')+btn('Criar Artigo com IA','new-article','','spark'))+
 '<div class="stat-grid"><div class="stat-card blue"><span class="stat-label">Artigos</span>'+icon('file',19,'class="stat-icon"')+'<strong>'+pt+'</strong><small>'+(Number(d.total)||0)+' URLs no catálogo</small></div><div class="stat-card indigo"><span class="stat-label">Intenções</span>'+icon('spark',19,'class="stat-icon"')+'<strong>'+intents+'</strong><small>Buscas + prompts</small></div><div class="stat-card authority authority--'+authTemp+'"><span class="stat-label">Autoridade da Marca</span>'+icon('shield',19,'class="stat-icon"')+'<strong>'+authority+'<span style="font-size:22px">/100</span></strong><small>Média das 4 frentes da Saúde</small></div></div>'+
 '<section class="panel overview-chart-panel"><div class="panel-head"><div><h2>Evolução temporal</h2><p>Cadência editorial e autoridade ao longo do tempo</p></div><div class="segmented overview-chart-periods">'+[['30d','30D'],['60d','60D'],['90d','90D'],['6m','6M'],['12m','12M']].map(function(opt){const on=normalizeChartPeriod(state.chartPeriod)===opt[0];return '<button type="button" class="'+(on?'active':'')+'" data-action="chart-period" data-value="'+opt[0]+'" aria-pressed="'+(on?'true':'false')+'">'+opt[1]+'</button>';}).join('')+'</div></div>'+graph(false,state.chartPeriod,authority)+'<div class="chart-legend"><span><i style="background:var(--blue)"></i>Artigos</span><span><i style="background:#8d83d5"></i>Intenções</span><span><i style="background:#7dcea0"></i>Autoridade da Marca</span></div></section>'+
 '<section class="panel overview-funnel-panel"><div class="panel-head"><div><h2>Funil e scorecard</h2><p>Conversão editorial e as quatro frentes</p></div>'+routeLink('Ver Saúde','app/audit','text-link')+'</div><div class="overview-funnel-grid"><div class="overview-funnel-card"><div class="overview-funnel-kicker">Organic + GEO</div><strong class="overview-funnel-rate">Conversão p/ próximo passo · '+pct+'%</strong><div class="overview-donut" style="--p:'+pct+'"><span><b>'+pt+'</b><small>artigos</small></span></div><p class="overview-funnel-split">Topo: '+topo+' · Meio: '+meio+' · Fundo: '+fundo+'</p><p class="overview-note" style="margin-top:10px">'+(briefs?briefs+' pautas no radar este mês.':(healthCount?healthCount+' achados abertos em Saúde.':'Abra o radar para priorizar a próxima pauta.'))+'</p></div><div class="overview-scorecards">'+cards+'</div></div>'+(typeof overviewHealthFindings==='function'?overviewHealthFindings():'')+'</section></div>';
}

function opportunityCard(o){return '<article class="opportunity-card"><span class="topic-icon">'+icon(o.icon,17)+'</span>'+pill(o.pillar)+'<h3>'+o.title+'</h3><p>'+o.text+'</p><div class="card-bottom"><span>'+o.type+' de conversa</span><button class="icon-btn" data-action="brief" data-id="'+o.id+'" aria-label="Ver pauta: '+o.title+'">'+icon('arrow',16)+'</button></div></article>';}
function catalogRows(list){
 if(!list.length)return '<tr><td colspan="7">'+empty('Nenhum artigo por aqui.','Tente outro assunto ou outra palavra.')+'</td></tr>';
 const domain=((brandData[state.brand]&&brandData[state.brand].domain)||(state.brand.toLowerCase()+'.com'));
 return list.map((a,i)=>'<tr><td class="title-cell">'+esc(a.title)+'<small>'+(a._keep?'Keep · ':'')+esc(domain)+'/artigos/</small></td><td>'+pill(a.pillar||'Assunto')+'</td><td>'+esc(a.lang||'PT-BR')+'</td><td>'+esc(String(a.words||0))+'</td><td>'+(a.links?'<span style="color:var(--green)">'+a.links+'</span>':pill('Sem ligação','amber'))+'</td><td><span class="score">'+esc(String(a.score||0))+'</span></td><td><button class="icon-btn" data-action="open-catalog" data-index="'+i+'" aria-label="Abrir '+esc(a.title)+'">'+icon('external',14)+'</button></td></tr>').join('');
}
function radar(){
 if(state.radarTab==='catalog')state.radarTab='opportunities';
 const selected=state.radarPillar;
 const pillarCards=pillars.map(p=>{
  const n=Number(p.count)||0;
  const countLabel=p._custom?(n?n+' conteúdos':'Assunto criado por você'):(n+' conteúdos');
  return '<button class="pillar-card '+(selected===p.name?'active':'')+'" data-action="pillar" data-value="'+esc(p.name)+'" aria-pressed="'+(selected===p.name)+'">'+icon(p.icon||'spark',20)+'<strong>'+esc(p.name)+'</strong><span>'+countLabel+'</span></button>';
 }).join('');
 const addCard='<button type="button" class="pillar-card pillar-card--add" data-action="add-pillar" aria-label="Acrescentar assunto">'+icon('plus',20)+'<strong>Novo assunto</strong><span>Acrescentar categoria</span></button>';
 return pageTitle('Uma pergunta. Muitas possibilidades.','Assuntos vêm da leitura do site — e você pode acrescentar os seus.',btn('Atualizar','run-harvest','secondary','refresh')+btn('Como funciona','radar-help','secondary','help'))+
 '<div class="pillar-grid">'+pillarCards+addCard+'</div>'+
 '<div class="filters"><label class="input-wrap">'+icon('search',15)+'<input id="radar-search" type="search" placeholder="Busque uma pergunta ou assunto" value="'+esc(state.radarSearch)+'" aria-label="Buscar no radar"></label><button class="filter-chip '+(selected==='Todos'?'active':'')+'" data-action="pillar" data-value="Todos">Todos os assuntos</button></div>'+
 '<div id="radar-results">'+radarResults()+'</div>';
}
function addPillarModal(){
 modal('Novo assunto no Radar.',
  '<p>Os assuntos principais nascem da leitura do site. Aqui você acrescenta uma categoria que a marca precisa acompanhar.</p>'+
  '<form id="add-pillar-form">'+
   '<label class="field"><span>Nome do assunto</span><input name="name" maxlength="48" required autofocus placeholder="Ex.: Nutrição foliar, Pós-venda, ESG…"><small>Aparece no Radar, nas Buscas e no brief do artigo.</small></label>'+
   '<button type="submit" class="btn wide" style="margin-top:18px">Acrescentar assunto '+icon('plus',15)+'</button>'+
  '</form>',
  '',false,'Categoria editorial · '+esc(state.brand));
}
function synthesizeRadarOpportunity(query,pillarHint){
 const q=String(query||'').trim();
 if(q.length<2)return null;
 const selected=pillarHint||((state.radarPillar&&state.radarPillar!=='Todos')?state.radarPillar:null);
 const pillar=selected||(pillars[0]&&pillars[0].name)||'Presença da marca';
 const title=q.charAt(0).toUpperCase()+q.slice(1);
 return {
  id:'search-'+q.toLowerCase().replace(/\s+/g,'-').slice(0,48),
  title: title.match(/\?$/) ? title : ('Como '+state.brand+' responde a “'+title+'”?'),
  pillar:pillar,
  intent:'Busca no Radar · lacuna a validar',
  text:'O Radar acompanha “'+pillar+'” para '+state.brand+'. “'+q+'” ainda não tem pauta fechada — artigo com voz da marca, FAQ citável e próximo passo comercial.',
  keyword:q.toLowerCase(),
  type:'Meio',
  icon:'radar',
  _synthetic:true
 };
}
function radarResults(){
 const selected=state.radarPillar,q=state.radarSearch.toLowerCase().trim();
 let list=opportunities.filter(o=>(selected==='Todos'||o.pillar===selected)&&(o.title+' '+o.keyword+' '+(o.text||'')).toLowerCase().includes(q));
 const customSelected=selected!=='Todos'&&(pillars||[]).some(p=>p._custom&&p.name===selected);
 let note=customSelected
  ?('Assunto “'+esc(selected)+'” · criado por você + recomendações do Radar para '+esc(state.brand)+'. O catálogo do site fica em Artigos.')
  :(selected!=='Todos'
   ?('Temas do site em “'+esc(selected)+'” · o Radar recomenda o que ainda falta responder.')
   :('Assuntos do site + os que você acrescenta. O Radar recomenda pautas com motivo. O catálogo fica em Artigos.'));
 if(q&&!list.length){
  const hit=synthesizeRadarOpportunity(state.radarSearch,selected!=='Todos'?selected:null);
  if(hit){list=[hit];note='Nada bateu com “'+esc(state.radarSearch)+'”. O Radar abriu uma pauta nova'+(selected!=='Todos'?' em “'+esc(selected)+'”':'')+'.';}
 }
 if(!list.length&&selected!=='Todos'){
  list=pillarThemeSeeds(selected,state.brand);
  note='Ainda sem cobertura densa em “'+esc(selected)+'”. O Radar recomenda estas primeiras pautas para '+esc(state.brand)+'.';
 }
 return '<div class="insight-note">'+icon('spark',18)+'<div><strong>A melhor pauta é a que tem um motivo.</strong><br>'+note+'</div></div>'+(list.length?'<div class="three-col">'+list.map(opportunityCard).join('')+'</div>':empty('Ainda não há oportunidades neste filtro.','Limpe a busca ou escolha outro assunto.'));
}
function mergedCatalog(){
 const keep=(ensureWorkspaceBag(state.brand).keepCatalog||[]).slice();
 return keep.concat(catalog||[]);
}
function articlesCatalogResults(){
 const q=(state.articleSearch||'').toLowerCase().trim();
 const list=mergedCatalog().filter(a=>{
  const hay=(a.title+' '+(a.pillar||'')+' '+(a.lang||'')).toLowerCase();
  return !q||hay.includes(q);
 });
 const emptyCatalog=q?empty('Nenhum artigo no catálogo com “'+esc(state.articleSearch)+'”.','Tente outro termo ou volte à fila / revisão.'):empty('Catálogo ainda vazio.','Quando o Keep terminar de criar ou ler o site, os artigos aparecem aqui.');
 return '<section class="panel no-pad">'+(state.brand==='Avalon'&&!list.length?'<div class="insight-note" style="margin:16px">'+icon('spark',18)+'<div><strong>Insights ainda não publicados.</strong><br>Ligue o Keep ou use o Radar para abrir o hub.</div></div>':'')+(list.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>Artigo</th><th>Assunto</th><th>Idioma</th><th>Palavras</th><th>Links úteis</th><th>Qualidade</th><th></th></tr></thead><tbody>'+catalogRows(list)+'</tbody></table></div><div class="table-footer"><span>'+list.length+(state.brand==='Avalon'?' matérias no Insights':' artigos')+'</span><span>Catálogo · '+esc(state.brand)+'</span></div>':emptyCatalog)+'</section>';
}
function queueEnergyCell(cur,max,kind){
 const target=Math.max(1,Number(max)||100);
 const val=Math.max(0,Math.min(target,Number(cur)||0));
 const pct=Math.round((val/target)*100);
 const label=kind==='score'?pct+'%':String(val);
 return '<div class="energy-cell" title="'+pct+'%"><div class="energy-bar energy-bar--'+kind+(pct>=100?' is-full':'')+'"><i style="width:'+pct+'%"></i></div><small>'+label+'</small></div>';
}
function articleQueueFor(brand){return (ensureWorkspaceBag(brand||state.brand).articleQueue||[]).slice();}
function keepLigadoOn(brand){return !!ensureWorkspaceBag(brand||state.brand).keepLigado;}
function planQueueCap(){
 if(state.plan==='os'||state.plan==='Keep OS')return 6;
 if(state.plan==='Growth'||state.plan==='growth')return 4;
 return 3;
}
function queueSourcePool(){
 const pool=[];
 (opportunities||[]).slice(0,6).forEach(function(o){pool.push({title:o.title,pillar:o.pillar||((pillars[0]&&pillars[0].name)||'Assunto'),source:'Radar',keyword:o.keyword||''});});
 (prompts||[]).slice(0,5).forEach(function(p){pool.push({title:p.q,pillar:p.pillar||((pillars[0]&&pillars[0].name)||'Assunto'),source:'Buscas de IA',keyword:p.q||''});});
 (opportunities||[]).slice(0,4).forEach(function(o){pool.push({title:o.keyword||o.title,pillar:o.pillar||((pillars[0]&&pillars[0].name)||'Assunto'),source:'Buscas de Google',keyword:o.keyword||''});});
 if(Math.random()>0.55)pool.push({title:'Como '+state.brand+' aparece nas conversas do Muse',pillar:(pillars[0]&&pillars[0].name)||'Assunto',source:'Muse',keyword:'muse '+state.brand.toLowerCase()});
 return pool;
}
function makeQueueItem(seed,phase){
 const wordsTarget=680+Math.floor(Math.random()*420);
 const writing=phase==='writing';
 return {
  id:'q-'+Date.now()+'-'+Math.random().toString(16).slice(2,6),
  title:seed.title,
  pillar:seed.pillar,
  lang:'PT-BR',
  source:seed.source||'Radar',
  keyword:seed.keyword||'',
  phase:writing?'writing':'planned',
  words:writing?Math.floor(wordsTarget*0.08):0,
  wordsTarget:wordsTarget,
  links:0,
  linksTarget:2+Math.floor(Math.random()*3),
  score:writing?12+Math.floor(Math.random()*18):0,
  scoreTarget:100,
  brand:state.brand,
  startedAt:writing?Date.now():null,
  plannedAt:Date.now()
 };
}
function normalizeQueuePhases(bag){
 bag.articleQueue=(bag.articleQueue||[]).map(function(q){
  if(q.phase==='paused'||q.paused){q.phase='paused';q.paused=true;q.words=0;q.links=0;q.score=0;q.startedAt=null;return q;}
  if(q.phase!=='writing'&&q.phase!=='planned')q.phase='planned';
  if(q.phase==='planned'){q.words=0;q.links=0;q.score=0;q.startedAt=null;}
  return q;
 });
 const writing=bag.articleQueue.filter(function(q){return q.phase==='writing';});
 if(writing.length>1){
  writing.slice(1).forEach(function(q){q.phase='planned';q.words=0;q.links=0;q.score=0;q.startedAt=null;});
 }
 if(!writing.length){
  const next=bag.articleQueue.find(function(q){return q.phase==='planned'&&!q.paused;});
  if(next){
   next.phase='writing';
   next.paused=false;
   next.startedAt=Date.now();
   next.words=Math.max(next.words||0,Math.floor((next.wordsTarget||700)*0.08));
   next.score=Math.max(next.score||0,12);
  }
 }
}
function ensureActiveWriter(bag){
 normalizeQueuePhases(bag);
}
function seedKeepQueue(force){
 const bag=ensureWorkspaceBag(state.brand);
 if(!bag.keepLigado&&!force)return;
 const cap=planQueueCap();
 bag.articleQueue=bag.articleQueue||[];
 ensureActiveWriter(bag);
 if(bag.articleQueue.length>cap){bag.articleQueue=bag.articleQueue.slice(0,cap);ensureActiveWriter(bag);}
 if(bag.articleQueue.length>=cap){persist();return;}
 const pool=queueSourcePool();
 const used=new Set((bag.keepCatalog||[]).concat(bag.articleQueue).map(function(x){return String(x.title||'').toLowerCase();}));
 let tries=0;
 while(bag.articleQueue.length<cap&&tries<18){
  tries++;
  const seed=pool[Math.floor(Math.random()*Math.max(pool.length,1))]||{title:'Pauta Keep para '+state.brand,pillar:(pillars[0]&&pillars[0].name)||'Assunto',source:'Radar'};
  if(used.has(String(seed.title).toLowerCase()))continue;
  used.add(String(seed.title).toLowerCase());
  const hasWriter=bag.articleQueue.some(function(q){return q.phase==='writing';});
  bag.articleQueue.push(makeQueueItem(seed,hasWriter?'planned':'writing'));
 }
 ensureActiveWriter(bag);
 persist();
}
function themeGifDirection(item){
 const pillar=String((item&&item.pillar)||'').toLowerCase();
 const title=String((item&&item.title)||'').toLowerCase();
 const brand=String(state.brand||'').toLowerCase();
 const hay=pillar+' '+title+' '+brand;
 if(/clima|el niñ|elnino|safrinha|chuva|seca|bioma/.test(hay))return {query:'farm weather crop field rain',caption:'clima e janela de plantio — tensão e alívio na lavoura'};
 if(/aditiv|pó|dust|caking|empedr|fluidez|granulado/.test(hay))return {query:'fertilizer granules factory quality',caption:'granulado em fluxo — qualidade da fábrica ao campo'};
 if(/fósforo|fosforo|map|dap|nitrog|ureia|nbpt|fertiliz/.test(hay))return {query:'soil fertilizer agriculture science',caption:'nutriente no solo — eficiência que o comprador pergunta à IA'};
 if(/muse|ia|chatgpt|perplexity|gemini|citação|busca/.test(hay))return {query:'conversation search answer lightbulb',caption:'pergunta do comprador encontrando resposta citável'};
 if(/avalon|dragão|dragao|criativ|marketing|agência|agencia|operação|operacao/.test(hay))return {query:'creative team workflow studio',caption:'operação criativa em fluxo contínuo'};
 if(/vendas|lead|funil|yara|comercial/.test(hay))return {query:'sales funnel handshake growth',caption:'próximo passo comercial sem fricção'};
 return {query:(pillar||brand||'brand insight')+' insight explainer',caption:'tema “'+(item.pillar||'Assunto')+'” — visual leve alinhado ao Brand Heart'};
}
function themeGifMarkup(item){
 const g=themeGifDirection(item);
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 const style=heart&&heart.imagery&&heart.imagery.style?window.KeepBrand.shortImageDirection(heart.imagery.style):'série visual da marca';
 return '<figure class="keep-brand-media keep-gif-slot" data-keep-gif="1" data-giphy-query="'+esc(g.query)+'">'+
  '<div role="img" aria-label="GIF temático">GIF Giphy · '+esc(item.pillar||'Assunto')+'</div>'+
  '<figcaption>Legenda: '+esc(g.caption)+'. Direção: '+esc(style)+'. Escolher no publish.</figcaption>'+
  '</figure>';
}
function injectThemeGif(html,item){
 const slot=themeGifMarkup(item);
 if(!html)return slot;
 if(/data-keep-gif="1"/.test(html))return html;
 if(/keep-brand-media--placeholder/.test(html)){
  return html.replace(/<figure class="keep-brand-media keep-brand-media--placeholder">[\s\S]*?<\/figure>/,function(m){return m+slot;});
 }
 if(/<\/h1>/.test(html))return html.replace(/<\/h1>/,'</h1>'+slot);
 return slot+html;
}
function keepSeniorWriterDraft(item){
 const title=item.title||('Artigo Keep · '+state.brand);
 const topic=item.keyword||item.title||title;
 let html='';
 if(window.KeepBrand&&window.KeepBrand.renderTemplate){
  const heart=window.KeepBrand.getHeart(state.brand);
  html=window.KeepBrand.renderTemplate(heart.templateId,{title:title,topic:topic,brand:state.brand,heart:heart});
 }else if(currentWorkspace().hermes){
  html=hermesAvalonArticle(title);
 }else{
  html=defaultArticle(title);
 }
 html=injectThemeGif(html,item);
 const meta='<div class="editor-meta">KEEP SENIOR WRITER · '+esc(item.source||'Radar')+' · '+esc(item.pillar||'Assunto')+' · '+esc(item.lang||'PT-BR')+'</div>';
 if(!/editor-meta|keep-brand-kicker/.test(html))html=meta+html;
 else if(/keep-brand-kicker/.test(html))html=html.replace(/(<p class="keep-brand-kicker">)([^<]*)(<\/p>)/,'$1'+esc(state.brand)+' · Senior Writer · '+esc(item.source||'Radar')+'$3');
 return html;
}
function keepSeniorWriterBrief(item){
 const title=item.title||'';
 const keywords=item.keyword||title;
 return {
  title:title,
  keywords:keywords,
  prompt:articleBriefPromptSeed(title,keywords,{pillar:item.pillar,source:item.source}),
  forbidden:articleBriefForbiddenDefault(),
  tone:'Claro e próximo',
  pillar:item.pillar||'Conteúdo editorial',
  lang:item.lang||'PT-BR',
  brand:state.brand,
  fromRadar:true,
  fromKeepLigado:true,
  source:item.source||'Radar',
  updatedAt:Date.now()
 };
}
function completeQueueItem(item){
 const bag=ensureWorkspaceBag(state.brand);
 bag.articleQueue=(bag.articleQueue||[]).filter(function(q){return q.id!==item.id;});
 ensureActiveWriter(bag);
 let html=keepSeniorWriterDraft(item);
 const mediaPack=registerArticleGeneratedMedia({title:item.title,pillar:item.pillar,source:item.source||'Keep Ligado'});
 html=injectArticleCover(html,mediaPack.cover,item.title);
 const brief=keepSeniorWriterBrief(item);
 const catalogEntry={title:item.title,pillar:item.pillar,words:item.wordsTarget||item.words||0,score:Math.max(72,Math.min(98,item.score||88)),links:item.linksTarget||item.links||0,lang:item.lang||'PT-BR',date:new Date().toISOString().slice(0,10),status:'Aguardando Revisão',_keep:true,source:item.source};
 bag.keepCatalog=(bag.keepCatalog||[]);
 bag.keepCatalog.unshift(catalogEntry);
 const draft={title:item.title,html:html,status:'Aguardando Revisão',date:'Keep Ligado · agora',pillar:item.pillar,icon:'spark',type:'v4',brand:state.brand,source:item.source,brief:brief,mediaIds:[mediaPack.cover&&mediaPack.cover.id,mediaPack.visual&&mediaPack.visual.id].filter(Boolean)};
 const existing=state.drafts.findIndex(function(d){return d.title===item.title&&draftBrand(d)===state.brand;});
 if(existing>=0)state.drafts[existing]=Object.assign({},state.drafts[existing],draft);
 else state.drafts.unshift(draft);
 state.articleTitle=item.title;
 state.articleHtml=html;
 state.articlePillar=item.pillar||state.articlePillar;
 state.articleBrief=brief;
 persist();
 pushNotification({type:'keep',icon:'spark',title:'Artigo pronto para revisão.',text:item.title,when:'agora',context:{kind:'keep',title:item.title,pillar:item.pillar,source:item.source,brand:state.brand}});
 if(bag.keepLigado)seedKeepQueue();
}
let keepQueueTimer=null;
function tickKeepQueue(){
 const bag=ensureWorkspaceBag(state.brand);
 if(!bag.keepLigado){if(keepQueueTimer){clearInterval(keepQueueTimer);keepQueueTimer=null;}return;}
 ensureActiveWriter(bag);
 const queue=bag.articleQueue||[];
 if(!queue.length){seedKeepQueue();return;}
 const item=queue.find(function(q){return q.phase==='writing';})||null;
 if(!item){seedKeepQueue();return;}
 const wStep=Math.max(18,Math.round((item.wordsTarget||700)*0.07));
 const lStep=Math.random()>0.55?1:0;
 const sStep=4+Math.floor(Math.random()*7);
 item.words=Math.min(item.wordsTarget||700,(item.words||0)+wStep);
 item.links=Math.min(item.linksTarget||2,(item.links||0)+lStep);
 item.score=Math.min(100,(item.score||0)+sStep);
 const changed=true;
 const done=item.words>=(item.wordsTarget||700)&&item.links>=(item.linksTarget||2)&&item.score>=92?[item]:[];
 done.forEach(completeQueueItem);
 if(changed)persist();
 if(String(currentRoute||'')==='app/articles'&&(state.articleFilter==='Na fila'||state.articleFilter==='Criando'||state.articleFilter==='Todos'||state.articleFilter==='Catálogo'||state.articleFilter==='Aguardando Revisão')){
  refreshResults('#articles-results',articleResults);
 }
}
function ensureKeepQueueLoop(){
 if(!keepLigadoOn()){if(keepQueueTimer){clearInterval(keepQueueTimer);keepQueueTimer=null;}return;}
 seedKeepQueue();
 if(keepQueueTimer)return;
 keepQueueTimer=setInterval(tickKeepQueue,1600);
}
function articlesQueueResults(){
 const q=(state.articleSearch||'').toLowerCase().trim();
 const list=articleQueueFor(state.brand).filter(function(a){
  const hay=(a.title+' '+(a.pillar||'')+' '+(a.source||'')+' '+(a.lang||'')).toLowerCase();
  return !q||hay.includes(q);
 });
 const emptyQueue=keepLigadoOn()
  ?empty('Fila aquecendo.','O Keep está escolhendo a próxima pauta a partir do Radar e das Buscas.')
  :empty('Keep desligado.','Ligue o Keep para ele criar sozinho a partir do Radar, Buscas de IA e Google.');
 const rows=list.map(function(a){
  const writing=a.phase==='writing';
  const paused=a.phase==='paused'||a.paused;
  const status=writing?'Senior Writer · escrevendo agora':(paused?'Pausado · aguardando retomada':'Planejado · aguardando vez');
  return '<tr class="'+(writing?'queue-row--writing':(paused?'queue-row--paused':'queue-row--planned'))+'"><td class="title-cell">'+esc(a.title)+'<small>'+esc(a.source||'Radar')+' · '+status+'</small></td><td>'+pill(a.pillar||'Assunto')+'</td><td>'+esc(a.lang||'PT-BR')+'</td><td>'+(writing?queueEnergyCell(a.words,a.wordsTarget,'words'):'<span class="queue-planned-dash">—</span>')+'</td><td>'+(writing?queueEnergyCell(a.links,a.linksTarget,'links'):'<span class="queue-planned-dash">—</span>')+'</td><td>'+(writing?queueEnergyCell(a.score,100,'score'):'<span class="queue-planned-dash">—</span>')+'</td><td><button class="icon-btn" data-action="open-queue" data-id="'+esc(a.id)+'" aria-label="Abrir '+esc(a.title)+'">'+icon('external',14)+'</button></td></tr>';
 }).join('');
 const writingCount=list.filter(function(a){return a.phase==='writing';}).length;
 const pausedCount=list.filter(function(a){return a.phase==='paused'||a.paused;}).length;
 const plannedCount=list.length-writingCount-pausedCount;
 return '<section class="panel no-pad">'+(list.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>Artigo</th><th>Assunto</th><th>Idioma</th><th>Palavras</th><th>Links úteis</th><th>Qualidade</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div><div class="table-footer"><span>'+list.length+' na fila'+(writingCount?' · '+writingCount+' escrevendo':'')+(plannedCount?' · '+plannedCount+' planejado'+(plannedCount>1?'s':''):'')+(pausedCount?' · '+pausedCount+' pausado'+(pausedCount>1?'s':''):'')+'</span><span>Keep Ligado · '+esc(state.brand)+'</span></div>':emptyQueue)+'</section>';
}
function empty(title,desc){return '<div class="empty">'+icon('search',30)+'<h3>'+title+'</h3><p>'+desc+'</p></div>';}
function promptPage(){
 return pageTitle('Quem responde quando perguntam por você?','Veja onde a sua experiência pode entrar nas conversas de busca e de IA.',btn('Entender as respostas','prompt-help','secondary','help'))+
 '<div class="tabs"><button data-action="prompt-tab" data-tab="ia" class="'+(state.promptTab==='ia'?'active':'')+'">Perguntas para a IA</button><button data-action="prompt-tab" data-tab="google" class="'+(state.promptTab==='google'?'active':'')+'">Buscas no Google</button></div>'+
 '<div class="insight-note">'+icon('spark',19)+'<div><strong>Uma resposta pode apresentar sua marca. Ou deixar ela de fora.</strong><br>Use as lacunas como ponto de partida para conteúdos que esclarecem, sustentam e conectam.</div></div>'+
 '<div class="filters"><label class="input-wrap">'+icon('search',15)+'<input id="prompt-search" type="search" value="'+esc(state.promptSearch)+'" placeholder="Busque uma dúvida ou um assunto" aria-label="Buscar perguntas"></label>'+(state.promptTab==='ia'?['Todos','ChatGPT','Perplexity','Gemini','Claude','Copilot'].map(e=>'<button class="filter-chip '+(state.promptEngine===e?'active':'')+'" data-action="prompt-engine" data-value="'+e+'">'+e+'</button>').join(''):'')+'</div><div id="prompt-results">'+promptResults()+'</div>';
}
function promptResults(){
 const q=state.promptSearch.toLowerCase().trim();
 if(state.promptTab==='google'){
 let rows=opportunities.filter(o=>(o.keyword+o.title+(o.text||'')).toLowerCase().includes(q));
 if(q&&!rows.length){
  const hit=synthesizeRadarOpportunity(state.promptSearch);
  if(hit)rows=[hit];
 }
 return '<section class="panel no-pad"><div class="table-wrap"><table class="data-table"><thead><tr><th>Uma busca pode começar assim</th><th>Assunto</th><th>O que fazer com ela</th><th></th></tr></thead><tbody>'+rows.map(o=>'<tr><td class="title-cell">'+esc(o.keyword)+'<small>'+(o._synthetic?'Sugestão do Radar · ':'Handoff · ')+'Brasil · português</small></td><td>'+pill(o.pillar)+'</td><td>'+(o._synthetic?'Abrir pauta a partir da busca':'Explorar uma resposta útil')+'</td><td>'+btn('Transformar em Pauta','new-from-brief','small secondary','spark','data-id="'+esc(String(o.id))+'"')+'</td></tr>').join('')+'</tbody></table></div>'+(rows.length?'':empty('Nenhuma busca encontrada.','Tente uma palavra diferente.'))+'</section>';
 }
 let list=prompts.filter(p=>(state.promptEngine==='Todos'||p.engine===state.promptEngine)&&p.q.toLowerCase().includes(q));
 if(q&&!list.length){
  list=[{q:state.promptSearch,engine:state.promptEngine==='Todos'?'ChatGPT':state.promptEngine,status:'Invisível',pillar:(pillars[0]&&pillars[0].name)||'Presença da marca',gap:'Busca sem cobertura no handoff de '+state.brand+'. Priorize um artigo citável com Brand Heart.',_synthetic:true}];
 }
 return '<section class="panel no-pad"><div class="table-wrap"><table class="data-table"><thead><tr><th>O que as pessoas podem perguntar</th><th>Ferramenta</th><th>Sua marca na resposta</th><th></th></tr></thead><tbody>'+list.map((p,i)=>'<tr><td class="title-cell">'+esc(p.q)+'<small>'+esc(p.pillar||'')+(p._synthetic?' · sugestão do Radar':'')+'</small></td><td><span class="engine-tag">'+esc(p.engine)+'</span></td><td>'+pill(p.status,p.status==='Citada'?'green':p.status==='Parcial'?'amber':'gray',true)+'</td><td>'+btn('Transformar em Pauta',p._synthetic?'new-prompt-search':'new-prompt-article','small secondary','spark',p._synthetic?'data-q="'+esc(p.q)+'" data-engine="'+esc(p.engine)+'" data-pillar="'+esc(p.pillar||'')+'" data-gap="'+esc(p.gap||'')+'"':'data-id="'+prompts.indexOf(p)+'"')+'</td></tr>').join('')+'</tbody></table></div>'+(list.length?'':empty('Nenhuma pergunta com esse termo.','Tente outra busca.'))+'<div class="table-footer"><span>'+list.length+' perguntas do handoff</span><span>'+esc(state.brand)+' · Radar Keep</span></div></section>';
}
const issuesAgro=[
 {title:'Cada artigo precisa do seu próprio endereço de referência.',desc:'A referência principal está apontando para a página inicial.',priority:'Prioridade alta',technical:'Canonical global fixo',detail:'O handoff identifica uma canonical para a home no cabeçalho global. Cada artigo deve apontar para sua própria URL, sem tags duplicadas.',code:'<link rel="canonical" href="https://adfert.com.br/artigos/seu-artigo/" />',task:'Revisar a canonical no tema e no plugin de SEO.'},
 {title:'Ajude as IAs a entender quem publica e o que é o artigo.',desc:'Falta uma identificação estruturada para organização e conteúdo.',priority:'Prioridade alta',technical:'Dados estruturados ausentes',detail:'A Adfert está sem marcações Article, Organization e FAQPage no diagnóstico de referência. A estrutura deve refletir o conteúdo de cada página.',code:'{ "@context": "https://schema.org", "@type": "Article", "headline": "Título real do artigo", "publisher": { "@type": "Organization", "name": "Adfert" } }',task:'Definir e implementar os dados estruturados de cada tipo de página.'},
 {title:'O título principal precisa aparecer no lugar certo.',desc:'No diagnóstico, o rodapé usa o nível de título que falta ao artigo.',priority:'Prioridade média',technical:'Hierarquia H1 invertida',detail:'O tema usa H1 para títulos de rodapé e H2 para o título do artigo. Uma hierarquia clara facilita a leitura do conteúdo.',code:'<article>\n  <h1>Título do artigo</h1>\n  <h2>Uma seção do conteúdo</h2>\n</article>',task:'Ajustar os níveis dos títulos no template de artigos.'},
 {title:'Uma boa leitura também pode mostrar um próximo passo.',desc:'Há artigos sem conexão para páginas de soluções.',priority:'Oportunidade',technical:'Artigos sem links comerciais',detail:'O handoff registra 30 artigos em português sem links comerciais na Adfert e 14 na Intrivia. Inclua ligações quando elas ajudarem o leitor a continuar.',code:'<a href="/nossas-solucoes/">Conheça soluções relacionadas a este assunto</a>',task:'Relacionar artigos a soluções e inserir links úteis no contexto.'},
 {title:'Cada idioma precisa das suas próprias categorias.',desc:'Há categorias em outros idiomas misturadas às publicações.',priority:'Prioridade média',technical:'Categorias multilíngues',detail:'No diagnóstico da Adfert, posts em inglês e espanhol estão associados a categorias trocadas. Revise o mapeamento de idiomas.',code:'Português → categorias PT-BR\nEnglish → categories EN-US\nEspañol → categorías ES',task:'Revisar o mapeamento de categorias por idioma.'}
];
const issuesAvalon=[{"title": "A Avalon ainda não tem um hub Insights para ser citada.", "desc": "Sem blog/insights, perguntas de compra ficam sem resposta evergreen.", "priority": "Prioridade alta", "technical": "Hub editorial ausente", "detail": "Snapshot 07/12/2026: avalonx.co sem /blog, /insights ou /artigos. Catálogo Keep = 0 posts.", "code": "Criar /insights com template Hermes Avalon (PT-BR).", "task": "Publicar as 2 pautas de dezembro no molde Hermes."}, {"title": "Schema precisa apresentar produtos, não só a empresa local.", "desc": "Há LocalBusiness/FAQ, falta SoftwareApplication para App e Yara.", "priority": "Prioridade alta", "technical": "Schema de produto ausente", "detail": "LLMs não conectam Avalon a kit de marketing, agentes criativos e CRM conversacional.", "code": "{ \"@type\": \"SoftwareApplication\", \"name\": \"App Avalon\" }", "task": "Injetar Organization + SoftwareApplication na home e nos Insights."}, {"title": "O domínio canônico precisa ser um só.", "desc": "Canonical da home aponta para avalonecossistema.com.br.", "priority": "Prioridade média", "technical": "Canonical cross-domain", "detail": "Autoridade diluída entre avalonx.co e o domínio antigo.", "code": "<link rel=\"canonical\" href=\"https://www.avalonx.co/\" />", "task": "Unificar canonical e redirects."}, {"title": "Cada Insight precisa de um próximo passo de produto.", "desc": "Quando o hub nascer, evite artigos órfãos de conversão.", "priority": "Oportunidade", "technical": "Links para App / Yara / Academy", "detail": "Template Hermes já exige CTA e links internos de produto.", "code": "<a href=\"https://www.avalonx.co/\">Conhecer o App Avalon</a>", "task": "Padronizar CTAs no contrato Hermes."}, {"title": "Comece em português; planeje idiomas depois.", "desc": "MVP BR-first sem hreflang até o hub existir.", "priority": "Prioridade média", "technical": "Multilíngue fase 2", "detail": "Contrato Hermes Avalon neste slice é só PT-BR.", "code": "language: pt", "task": "Validar PT-BR antes de abrir EN/ES."}];
function issues(){return state.brand==="Avalon"?issuesAvalon:issuesAgro;}
function auditPage(){
 const d=brandData[state.brand]||{ttfb:0,geo:0,orphans:0,langs:'PT-BR'};
 return pageTitle('Um site saudável ajuda a conversa a continuar.','Entenda o que precisa de cuidado. Sem se perder na lista de problemas.',btn('Verificar novamente','run-audit','secondary','refresh'))+
 '<div class="metric-grid"><div class="metric"><span>Primeira resposta do servidor</span><strong>'+(Number(d.ttfb)||0)+' <span style="font-size:12px">ms</span></strong><small>Referência histórica do handoff</small></div><div class="metric"><span>Leitura por ferramentas de IA</span><strong>'+(Number(d.geo)||0)+'<span style="font-size:13px;color:#b3b8cb"> /100</span></strong><small>'+(state.brand==='Adfert'?'Score do diagnóstico de referência':'Exemplo de score na demonstração')+'</small></div><div class="metric"><span>Artigos sem um próximo passo</span><strong>'+(Number(d.orphans)||0)+'</strong><small>Sem link para uma solução</small></div><div class="metric"><span>Idiomas no catálogo</span><strong>'+(state.brand==='Adfert'?'3':'1')+'</strong><small>'+(d.langs||'PT-BR')+'</small></div></div>'+
 '<section class="panel"><div class="panel-head"><div><h2>Comece pelo que faz diferença.</h2><p>Prioridades do diagnóstico. Abra cada item para entender o cuidado.</p></div>'+pill('5 pontos de atenção','amber')+'</div>'+issues().map((issue,i)=>'<div class="issue-row"><span class="issue-number">0'+(i+1)+'</span><div class="issue-content"><h3>'+(state.brand==='Intrivia'&&i===0?'Um endereço não precisa de duas referências.':state.brand==='Intrivia'&&i===1?'Sua empresa precisa ser reconhecida como empresa.':state.brand==='Intrivia'&&i===4?'O conteúdo de outra marca está no seu site?':issue.title)+'</h3><p>'+(state.brand==='Intrivia'&&i===0?'O handoff registra tags de título e canonical duplicadas.':state.brand==='Intrivia'&&i===1?'A entidade publicadora aparece como Person em vez de Organization.':state.brand==='Intrivia'&&i===4?'Quatro publicações herdadas citam a Adfert no título e endereço.':issue.desc)+'</p></div>'+pill(issue.priority,i<2?'red':i===3?'':'amber')+btn('Entender o ajuste','issue','secondary small','arrow','data-id="'+i+'"')+'</div>').join('')+'</section><div class="insight-note" style="margin-top:22px">'+icon('shield',19)+'<div><strong>Primeiro entender. Depois ajustar.</strong><br>Cada item explica o impacto e o caminho. O Keep aponta o que merece atenção. Quem mantém o site aplica a correção.</div></div>';
}
function articlesEmptyBoard(){
 const filtered=state.articleFilter&&state.articleFilter!=='Todos'&&state.articleFilter!=='Catálogo'&&state.articleFilter!=='Na fila';
 const title=filtered?'Nenhum artigo neste filtro.':'Ainda sem artigos neste workspace.';
 const desc=filtered?'Troque o filtro ou ligue o Keep.':'Ligue o Keep para criar sozinho, ou prepare uma pauta no Radar.';
 return '<div class="articles-empty-board">'+
  '<div class="articles-empty-copy">'+icon('file',22)+'<div><strong>'+title+'</strong><p>'+desc+'</p><div class="articles-empty-actions">'+btn('Criar Artigo com IA','new-article','','spark')+btn('Templates','articles-templates','secondary','file')+'<button type="button" class="btn keep-ligado-btn'+(keepLigadoOn()?' is-on':'')+'" data-action="toggle-keep-ligado" aria-pressed="'+(keepLigadoOn()?'true':'false')+'">'+(keepLigadoOn()?'Keep ligado':'Ligar Keep')+' '+icon('spark',15)+'</button>'+(filtered?'':'')+'</div></div></div>'+
  '<div class="articles-skel-grid" aria-hidden="true">'+
   '<article class="article-skel"><i></i><b></b><em></em><span></span></article>'+
   '<article class="article-skel"><i></i><b></b><em></em><span></span></article>'+
   '<article class="article-skel"><i></i><b></b><em></em><span></span></article>'+
  '</div></div>';
}
function articleStatusTone(status){
 const s=normalizeArticleStatus(status);
 if(s==='Publicado')return 'green';
 if(s==='Agendado')return '';
 if(s==='Criando')return 'amber';
 if(s==='Aguardando Revisão')return 'gray';
 return 'gray';
}
function articleCardAction(a){
 const st=normalizeArticleStatus(a.status);
 if(st==='Criando'){
  const paused=!!a._paused;
  return '<button class="icon-btn'+(paused?' is-paused':'')+'" data-action="pause-creating" '+(a._queueId?'data-id="'+esc(a._queueId)+'"':'data-title="'+esc(a.title)+'"')+(paused?' data-paused="1"':'')+' aria-label="'+(paused?'Retomar':'Pausar')+' '+esc(a.title)+'" title="'+(paused?'Retomar':'Pausar')+'">'+icon('pause',14)+'</button>';
 }
 if(st==='Agendado'){
  return '<button class="icon-btn" data-action="schedule" data-title="'+esc(a.title)+'" aria-label="Alterar agendamento de '+esc(a.title)+'" title="Alterar agendamento">'+icon('clock',14)+'</button>';
 }
 if(st==='Aguardando Revisão'||st==='Publicado'){
  return '<button class="icon-btn" data-action="edit-article" data-title="'+esc(a.title)+'" aria-label="Editar '+esc(a.title)+'" title="Editar">'+icon('pen',14)+'</button>';
 }
 return '<button class="icon-btn" data-action="edit-article" data-title="'+esc(a.title)+'" aria-label="Abrir '+esc(a.title)+'">'+icon('pen',14)+'</button>';
}
function articlesPage(){
 ensureKeepQueueLoop();
 state.articleFilter=normalizeArticleFilter(state.articleFilter||'Todos');
 const filters=['Catálogo','Na fila','Todos','Criando','Aguardando Revisão','Agendado','Publicado'];
 const filter=state.articleFilter;
 const on=keepLigadoOn();
 const keepBtn='<button type="button" class="btn keep-ligado-btn'+(on?' is-on':'')+'" data-action="toggle-keep-ligado" aria-pressed="'+(on?'true':'false')+'">'+(on?'Keep ligado':'Ligar Keep')+' '+icon('spark',15)+'</button>';
 return pageTitle('Artigos','O Keep cria. Você revisa. Radar e Buscas alimentam a fila quando ele está ligado.',btn('Criar Artigo com IA','new-article','','spark')+btn('Templates','articles-templates','secondary','file')+keepBtn)+
 '<div class="filters"><label class="input-wrap">'+icon('search',15)+'<input type="search" id="article-search" value="'+esc(state.articleSearch)+'" placeholder="Encontre um artigo" aria-label="Buscar artigos"></label>'+filters.map(f=>'<button class="filter-chip '+(filter===f?'active':'')+'" data-action="article-filter" data-value="'+f+'">'+(f==='Catálogo'?'Catálogo de artigos':f)+'</button>').join('')+'</div><div id="articles-results">'+articleResults()+'</div>';
}
function articleResults(){
 const filter=normalizeArticleFilter(state.articleFilter||'Todos');
 if(filter==='Catálogo')return articlesCatalogResults();
 if(filter==='Na fila')return articlesQueueResults();
 const brandDrafts=state.drafts.filter(a=>draftBrand(a)===state.brand).map(function(a){
  const st=normalizeArticleStatus(a.status);
  return Object.assign({},a,{status:st,_paused:!!a.paused&&st==='Criando'});
 });
 const creatingFromQueue=articleQueueFor(state.brand).filter(function(q){return q.phase==='writing'||q.phase==='paused'||q.paused;}).map(function(q){return {title:q.title,status:'Criando',date:q.source||'Keep Ligado',pillar:q.pillar,icon:'spark',type:'v4',brand:state.brand,source:q.source,_queueId:q.id,_paused:q.phase==='paused'||!!q.paused};});
 const list=brandDrafts.concat(demoArticlesForBrand(state.brand)).concat(filter==='Criando'||filter==='Todos'?creatingFromQueue:[]).filter(a=>{
  const st=normalizeArticleStatus(a.status);
  const matchFilter=filter==='Todos'||st===filter;
  return matchFilter&&a.title.toLowerCase().includes((state.articleSearch||'').toLowerCase());
 });
 // de-dupe by title for Todos when queue + demo overlap
 const seen=new Set();
 const uniq=list.filter(function(a){const k=String(a.title||'').toLowerCase();if(seen.has(k))return false;seen.add(k);return true;});
 const statusOrder={'Criando':0,'Aguardando Revisão':1,'Agendado':2,'Publicado':3};
 const ordered=uniq.slice().sort(function(a,b){
  const sa=statusOrder[normalizeArticleStatus(a.status)];
  const sb=statusOrder[normalizeArticleStatus(b.status)];
  const ia=sa==null?99:sa;
  const ib=sb==null?99:sb;
  if(ia!==ib)return ia-ib;
  return String(a.title||'').localeCompare(String(b.title||''),'pt');
 });
 return ordered.length?'<div class="articles-grid">'+ordered.map(function(a){return '<article class="article-card"><div class="article-art '+(a.type||'v4')+'"><span class="art-ring"></span>'+icon(a.icon||'file',50)+'</div><div class="article-card-body">'+pill(normalizeArticleStatus(a.status),articleStatusTone(a.status),true)+'<h3>'+esc(a.title)+'</h3><p>'+esc(a.pillar||'Assunto')+(a.source?' · '+esc(a.source):'')+'</p><div class="article-card-foot"><span>'+esc(a.date||'Salvo neste navegador')+'</span>'+articleCardAction(a)+'</div></div></article>';}).join('')+'</div>':articlesEmptyBoard();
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
function articleDomainHost(){
 const raw=articlesHomeDomain();
 return String(raw||'').toLowerCase().replace(/^www\./,'');
}
function isInternalArticleHref(href){
 if(!href)return false;
 const h=String(href).trim();
 if(!h||h==='#'||h.indexOf('javascript:')===0)return false;
 if(h.charAt(0)==='/'||h.charAt(0)==='#')return true;
 try{
  const u=new URL(h,window.location.origin);
  const host=u.hostname.toLowerCase().replace(/^www\./,'');
  const own=articleDomainHost();
  return !host||host===own||host.indexOf(own)>=0||host.indexOf('localhost')>=0||host.indexOf('127.0.0.1')>=0;
 }catch(e){return h.charAt(0)==='/';}
}
function analyzeArticleHtml(html){
 const wrap=document.createElement('div');
 wrap.innerHTML=String(html||'');
 const text=(wrap.innerText||'').replace(/\s+/g,' ').trim();
 const words=text?text.split(/\s+/).filter(Boolean).length:0;
 const images=[].slice.call(wrap.querySelectorAll('img')).filter(function(img){
  const src=String(img.getAttribute('src')||'');
  return !/\.gif($|\?)/i.test(src);
 }).length;
 const gifs=[].slice.call(wrap.querySelectorAll('img')).filter(function(img){return /\.gif($|\?)/i.test(String(img.getAttribute('src')||''));}).length
  +wrap.querySelectorAll('[data-keep-gif],.keep-gif-slot').length;
 const anchors=[].slice.call(wrap.querySelectorAll('a[href]'));
 let internalLinks=0,externalLinks=0;
 anchors.forEach(function(a){
  const href=a.getAttribute('href')||'';
  if(isInternalArticleHref(href))internalLinks++;
  else if(href&&href!=='#')externalLinks++;
 });
 const tables=wrap.querySelectorAll('table').length;
 const titleEl=wrap.querySelector('h1');
 const title=(titleEl&&titleEl.textContent||state.articleTitle||'').trim();
 const h2=wrap.querySelectorAll('h2').length;
 const h3=wrap.querySelectorAll('h3').length;
 const hasFaq=!!(wrap.querySelector('details')||/perguntas frequentes|faq/i.test(text));
 const hasCover=!!wrap.querySelector('.keep-brand-media,.editor-cover,img,[data-keep-cover]');
 const hasCallout=!!wrap.querySelector('blockquote,.keep-brand-callout,.keep-brand-insight');
 let seo=28;
 if(title.length>=35&&title.length<=70)seo+=16;else if(title.length>=20)seo+=8;
 if(words>=700)seo+=18;else if(words>=350)seo+=10;else if(words>=150)seo+=5;
 if(h2>=2)seo+=12;else if(h2>=1)seo+=6;
 if(h3>=1)seo+=4;
 if(internalLinks>=2)seo+=10;else if(internalLinks>=1)seo+=5;
 if(images+gifs>=1)seo+=6;
 if(hasCover)seo+=4;
 if(hasFaq)seo+=6;
 seo=Math.max(12,Math.min(98,seo));
 let geo=24;
 if(words>=500)geo+=14;else if(words>=250)geo+=8;
 if(h2>=2)geo+=10;
 if(hasFaq)geo+=12;
 if(externalLinks>=1)geo+=10;else if(internalLinks>=1)geo+=5;
 if(tables>=1)geo+=8;
 if(hasCallout)geo+=8;
 if(images+gifs>=1)geo+=6;
 if(/fonte|referência|segundo|estudo|dados/i.test(text))geo+=8;
 geo=Math.max(10,Math.min(97,geo));
 return {words:words,images:images,gifs:gifs,internalLinks:internalLinks,externalLinks:externalLinks,tables:tables,seo:seo,geo:geo};
}
function writerScoreTone(n){return n>=70?'good':n>=45?'mid':'low';}
function writerStatsPanel(html){
 const s=analyzeArticleHtml(html);
 const rows=[
  ['Palavras',s.words],
  ['Imagens',s.images],
  ['GIFs',s.gifs],
  ['Links internos',s.internalLinks],
  ['Links externos',s.externalLinks],
  ['Tabelas',s.tables]
 ];
 return '<div class="panel writer-score-panel" id="writer-stats-panel">'+
  '<h3>SEO e GEO</h3>'+
  '<div class="writer-score-grid">'+
   '<div class="writer-score-card"><span>SEO</span><strong class="'+writerScoreTone(s.seo)+'">'+s.seo+'<small>/100</small></strong></div>'+
   '<div class="writer-score-card"><span>GEO</span><strong class="'+writerScoreTone(s.geo)+'">'+s.geo+'<small>/100</small></strong></div>'+
  '</div>'+
  '<p class="writer-score-note">Leitura editorial deste rascunho · atualiza enquanto você edita</p>'+
  '<div class="writer-stat-list">'+rows.map(function(r){return '<div class="writer-stat-row"><span>'+r[0]+'</span><strong>'+r[1]+'</strong></div>';}).join('')+'</div>'+
  '<div class="writer-side-actions">'+
   btn('Agendar','schedule','secondary small wide','calendar','data-title="'+esc(state.articleTitle||'')+'"')+
   '<button type="button" class="btn secondary small wide writer-delete-btn" data-action="delete-article">Excluir artigo '+icon('trash',14)+'</button>'+
  '</div></div>';
}
function refreshWriterStats(){
 const panel=$('#writer-stats-panel');
 if(!panel)return;
 const html=$('#article-content')?$('#article-content').innerHTML:(state.articleHtml||'');
 const next=document.createElement('div');
 next.innerHTML=writerStatsPanel(html);
 if(next.firstChild)panel.replaceWith(next.firstChild);
}
function writerArticleHtml(title){
 let html=state.articleHtml||'';
 const looksBrand=/\bkeep-brand-article\b/.test(html)||/\beditor-meta\b/.test(html);
 // Always edit the Keep brand article preview — never a flattened SuperDoc/Word doc.
 if(!html||!looksBrand){
  html=defaultArticle(title);
  state.articleHtml=html;
 }
 return html;
}
function writerPreviewHtml(){
 const title=state.articleTitle||'Como reduzir perdas de nitrogênio no campo';
 const live=$('#article-content')&&!$('#article-content').hidden&&$('#article-content').innerHTML;
 const raw=(live&&live.trim())||state.articleHtml||'';
 if(/\bkeep-brand-article\b/.test(raw)||/\beditor-meta\b/.test(raw))return raw;
 return defaultArticle(title);
}
function toolbarIcon(inner,size){
 const s=size||16;
 return '<svg class="editor-toolbar-icon" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+inner+'</svg>';
}
const WRITER_TOOLBAR_ICONS={
 undo:toolbarIcon('<path d="M3 7v6h6"/><path d="M3 13a9 9 0 1 0 3-7.7L3 7"/>'),
 redo:toolbarIcon('<path d="M21 7v6h-6"/><path d="M21 13a9 9 0 1 1-3-7.7L21 7"/>'),
 bold:toolbarIcon('<path d="M6 4h8a4 4 0 0 1 0 8H6z"/><path d="M6 12h9a4 4 0 0 1 0 8H6z"/>'),
 italic:toolbarIcon('<line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/>'),
 underline:toolbarIcon('<path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" y1="20" x2="20" y2="20"/>'),
 h2:toolbarIcon('<path d="M4 5v14"/><path d="M12 5v14"/><path d="M4 12h8"/><path d="M17 10v8"/><path d="M16 18h2"/><path d="M16 10h2"/>'),
 h3:toolbarIcon('<path d="M4 5v14"/><path d="M12 5v14"/><path d="M4 12h8"/><path d="M17 10h2.5a1.5 1.5 0 0 1 0 3H18"/><path d="M18 13h1.5a1.5 1.5 0 0 1 0 3H17"/>'),
 list:toolbarIcon('<line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><circle cx="5" cy="6" r="1.2" fill="currentColor" stroke="none"/><circle cx="5" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="5" cy="18" r="1.2" fill="currentColor" stroke="none"/>'),
 numbered:toolbarIcon('<line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>'),
 link:toolbarIcon('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
 image:toolbarIcon('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.5-3.5a2 2 0 0 0-3 0L5 21"/>'),
 alignLeft:toolbarIcon('<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="18" y2="18"/>'),
 quote:toolbarIcon('<path d="M3 21c3 0 7-1 7-8V5H4v8h4"/><path d="M14 21c3 0 7-1 7-8V5h-6v8h4"/>')
};
function writerToolbarBtn(action,format,label,iconKey){
 const attrs=format?' data-format="'+format+'"':'';
 return '<button type="button" class="editor-toolbar-btn" data-action="'+action+'"'+attrs+' aria-label="'+label+'" title="'+label+'">'+WRITER_TOOLBAR_ICONS[iconKey]+'</button>';
}
function writerFormatToolbar(){
 return '<div class="editor-toolbar" aria-label="Formatação do artigo">'+
  '<div class="editor-toolbar-group">'+
   writerToolbarBtn('format','undo','Desfazer','undo')+
   writerToolbarBtn('format','redo','Refazer','redo')+
  '</div>'+
  '<div class="editor-toolbar-group">'+
   writerToolbarBtn('format','h2','Título de seção','h2')+
   writerToolbarBtn('format','h3','Subtítulo','h3')+
  '</div>'+
  '<div class="editor-toolbar-group">'+
   writerToolbarBtn('format','bold','Negrito','bold')+
   writerToolbarBtn('format','italic','Itálico','italic')+
   writerToolbarBtn('format','underline','Sublinhado','underline')+
  '</div>'+
  '<div class="editor-toolbar-group">'+
   writerToolbarBtn('format','justifyLeft','Alinhar à esquerda','alignLeft')+
   writerToolbarBtn('format','insertUnorderedList','Lista com marcadores','list')+
   writerToolbarBtn('format','insertOrderedList','Lista numerada','numbered')+
   writerToolbarBtn('format','blockquote','Citação','quote')+
  '</div>'+
  '<div class="editor-toolbar-group">'+
   writerToolbarBtn('writer-link','','Inserir link','link')+
   writerToolbarBtn('writer-media','','Inserir imagem','image')+
  '</div>'+
 '</div>';
}
function writerPage(){
 const title=state.articleTitle||'Como reduzir perdas de nitrogênio no campo';
 const html=writerArticleHtml(title);
 const stats=analyzeArticleHtml(html);
 const branded=/\bkeep-brand-article\b/.test(html);
 const editorBody=writerFormatToolbar()+
  '<div class="editor-content'+(branded?' has-brand-article':'')+'" id="article-content" contenteditable="true" role="textbox" aria-label="Conteúdo do artigo" aria-multiline="true">'+html+'</div>';
 return pageTitle('Uma boa ideia, tomando forma.','Seu olhar dá a última palavra. Revise, acrescente e deixe com a sua voz.','<span class="save-state" id="save-state">'+icon('checkcircle',12)+' Rascunho local</span>'+btn('Prévia','article-preview','secondary','eye')+btn('Salvar','save-article','secondary','check')+btn('Publicar','publish-article','','arrow'))+
 '<div class="editor-layout"><section class="editor-paper">'+editorBody+'<div class="editor-wordcount" id="word-count">'+stats.words+' palavras</div></section><aside class="editor-side">'+writerStatsPanel(html)+'</aside></div>';
}
function articlesHomePath(){return state.brand==='Avalon'?'/insights':'/artigos';}
function articlesHomeLabel(){return state.brand==='Avalon'?'Insights':'Artigos';}
function articlesHomeDomain(){
 const raw=(brandData[state.brand]&&brandData[state.brand].domain)||(state.brand.toLowerCase()+'.com');
 return String(raw||'').replace(/^https?:\/\//i,'').replace(/\/$/,'');
}
function articlesHomePublicUrl(){
 const path=articlesHomePath();
 return 'https://'+articlesHomeDomain()+path+(path.endsWith('/')?'':'/');
}
function hubHomeNavLabel(){
 const lang=String(state.uiLang||primaryLanguage((brandData[state.brand]&&brandData[state.brand].langs)||'pt')||'pt').toLowerCase().slice(0,2);
 const map={pt:'Início',en:'Home',de:'Start',nl:'Start',fr:'Accueil',es:'Inicio',it:'Inizio'};
 return map[lang]||'Início';
}
function hubCategories(){
 const list=(pillars||[]).map(p=>p.name).filter(Boolean);
 if(list.length)return list;
 if(state.brand==='Avalon')return ['Operação de Agência','IA Criativa','Yara / Vendas','Funil Infinito / Growth','Academy / Cases'];
 return ['Editorial','Produto','Mercado'];
}
function hubCoverSlot(){return state.cmsDevice==='mobile'?'mobile':'desktop';}
function hubNormalizeCovers(){
 if(!state.page)return;
 if(!state.page.coverDesktopSrc&&state.page.coverSrc)state.page.coverDesktopSrc=state.page.coverSrc;
 if(!state.page.coverDesktopSrc&&state.page.imageId){
  const chosen=brandMediaLibrary().find(m=>m.id===state.page.imageId);
  if(chosen&&chosen.src)state.page.coverDesktopSrc=chosen.src;
 }
 if(!state.page.coverMobileSrc&&state.page.imageIdMobile){
  const chosen=brandMediaLibrary().find(m=>m.id===state.page.imageIdMobile);
  if(chosen&&chosen.src)state.page.coverMobileSrc=chosen.src;
 }
}
function hubCoverSrc(slot){
 hubNormalizeCovers();
 slot=slot||hubCoverSlot();
 if(slot==='mobile')return (state.page&&state.page.coverMobileSrc)||'';
 return (state.page&&(state.page.coverDesktopSrc||state.page.coverSrc))||'';
}
function hubCoverMarkup(slot){
 const imgSrc=hubCoverSrc(slot);
 if(imgSrc)return '<img src="'+imgSrc+'" alt="Banner '+(slot==='mobile'?'mobile':'desktop')+' do hub">';
 return '';
}
function hubCoverPreviewHtml(slot){
 const src=hubCoverSrc(slot);
 const label=slot==='mobile'?'Banner mobile':'Banner desktop';
 if(src)return '<img src="'+src+'" alt="'+label+'">';
 return '<div class="cover-preview-empty">'+icon('image',18)+'<span>'+label+'</span></div>';
}
function syncHubCoverUi(){
 hubNormalizeCovers();
 const slot=hubCoverSlot();
 const gallery=$('#cms-gallery');
 const site=$('#cms-site');
 const src=hubCoverSrc(slot);
 const has=!!src;
 if(site){site.classList.toggle('has-cover',has);site.classList.toggle('no-cover',!has);site.classList.toggle('cover-mobile',slot==='mobile');site.classList.toggle('cover-desktop',slot==='desktop');}
 if(gallery){
  gallery.hidden=!has;
  gallery.classList.toggle('is-filled',has);
  gallery.classList.toggle('is-empty',!has);
  gallery.dataset.slot=slot;
  if(gallery.firstElementChild)gallery.firstElementChild.innerHTML=has?hubCoverMarkup(slot):'';
 }
 const desk=$('#hub-cover-preview-desktop');
 const mob=$('#hub-cover-preview-mobile');
 if(desk)desk.innerHTML=hubCoverPreviewHtml('desktop');
 if(mob)mob.innerHTML=hubCoverPreviewHtml('mobile');
}
function setHubCover(slot,src,mediaId){
 if(!state.page)return;
 if(slot==='mobile'){
  state.page.coverMobileSrc=src||'';
  state.page.imageIdMobile=mediaId||null;
 }else{
  state.page.coverDesktopSrc=src||'';
  state.page.coverSrc=src||'';
  state.page.imageId=mediaId||null;
 }
}
function hubAiCoverSvg(slot){
 const accent=(state.page&&state.page.accentColor)||hubDefaultAccent();
 const title=esc((state.page&&state.page.title)||state.brand);
 const mobile=slot==='mobile';
 const w=mobile?1080:1600;
 const h=mobile?1350:900;
 const label=mobile?'Banner mobile':'Banner desktop';
 return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="'+accent+'"/><stop offset="100%" stop-color="#221C7A"/></linearGradient></defs><rect width="'+w+'" height="'+h+'" fill="url(#g)"/><circle cx="'+(w*0.82)+'" cy="'+(h*0.18)+'" r="'+(mobile?260:220)+'" fill="#ffffff22"/><text x="96" y="'+(h*0.46)+'" fill="#fff" font-family="Arial,sans-serif" font-size="'+(mobile?56:64)+'" font-weight="700">'+title+'</text><text x="96" y="'+(h*0.46+56)+'" fill="#ffffffcc" font-family="Arial,sans-serif" font-size="26">'+label+' · '+esc(state.brand)+'</text></svg>');
}
function hubCoverSlotControls(slot){
 const isMobile=slot==='mobile';
 const label=isMobile?'Banner mobile':'Banner desktop';
 const measure=isMobile?'1080×1350 · 4:5 · até 1,5 MB':'1600×900 · 16:9 · até 1,5 MB';
 const previewId=isMobile?'hub-cover-preview-mobile':'hub-cover-preview-desktop';
 const slotData='data-slot="'+slot+'"';
 return '<div class="hub-cover-slot hub-cover-slot--'+slot+'" data-slot="'+slot+'">'+
  '<div class="cover-preview cover-preview-'+slot+'" id="'+previewId+'" aria-label="Prévia '+label+'">'+hubCoverPreviewHtml(slot)+'</div>'+
  '<div class="hub-cover-slot-body">'+
   '<div class="hub-cover-slot-head"><strong>'+label+'</strong><span>'+measure+'</span></div>'+
   '<div class="cover-actions">'+
    btn('Enviar','upload-cover','secondary small','upload',slotData)+
    btn('Gerar com IA','ai-cover','secondary small','spark',slotData)+
    btn('Biblioteca','choose-gallery','ghost small','image',slotData)+
   '</div>'+
  '</div>'+
  '<input type="file" id="hub-cover-upload-'+slot+'" accept="image/*" hidden data-slot="'+slot+'">'+
 '</div>';
}
function articlesHomeList(){
 const q=((state.page&&state.page.hubSearch)||'').toLowerCase().trim();
 const selected=(state.page&&state.page.hubCategory)||'Todas';
 const published=state.drafts.filter(d=>draftBrand(d)===state.brand&&(d.status==='Publicado'||d.status==='Rascunho enviado'));
 const fromCatalog=(catalog||[]).filter(a=>a.lang==='PT-BR'||!a.lang||String(a.lang).toLowerCase().startsWith('pt'));
 let list=published.length?published.map(a=>({title:a.title,pillar:a.pillar||'Editorial',date:a.date||'Neste navegador'})):fromCatalog.map(a=>({title:a.title,pillar:a.pillar,date:a.date}));
 if(selected&&selected!=='Todas')list=list.filter(a=>(a.pillar||'')===selected);
 if(q)list=list.filter(a=>(a.title+' '+(a.pillar||'')).toLowerCase().includes(q));
 return list.slice(0,6);
}
function articlesHomeCards(){
 const list=articlesHomeList();
 if(!list.length){
  return '<div class="hub-empty-board">'+
   '<div class="hub-empty-copy">'+icon('file',20)+'<div><strong>A home ainda está vazia</strong><p>Esta prévia é a entrada do hub. Publique o primeiro artigo e ele aparece aqui em destaque — sem buracos na página.</p></div>'+routeLink('Criar em Artigos','app/articles','btn small','arrow')+'</div>'+
   '<div class="hub-skeleton" aria-hidden="true">'+
    '<article class="hub-skel"><i></i><b></b><em></em></article>'+
    '<article class="hub-skel"><i></i><b></b><em></em></article>'+
    '<article class="hub-skel"><i></i><b></b><em></em></article>'+
   '</div></div>';
 }
 return '<div class="hub-cards">'+list.map(a=>'<article class="hub-card"><span>'+esc(a.pillar||'Editorial')+'</span><h4>'+esc(a.title)+'</h4><small>'+esc(a.date||'')+'</small></article>').join('')+'</div>';
}
function hubAccentSwatches(){
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 const brand=(heart&&heart.imagery&&heart.imagery.palette)||[];
 const full=[
  '#221C7A','#312E81','#4B6BFB','#1D4ED8','#2563EB','#3B82F6','#0EA5E9','#06B6D4',
  '#0F766E','#14B8A6','#10B981','#22C55E','#84CC16','#EAB308','#F59E0B','#F97316',
  '#C45C26','#EF4444','#E11D48','#EC4899','#D946EF','#A855F7','#7C3AED','#6366F1',
  '#1F4D3A','#334155','#475569','#64748B','#0F172A','#111827','#F6F7FB','#FFFFFF'
 ];
 const colors=Array.from(new Set([...(brand||[]),...full].map(c=>String(c||'').toUpperCase()).filter(Boolean)));
 const current=((state.page&&state.page.accentColor)||hubDefaultAccent()).toUpperCase();
 return colors.map(c=>'<button type="button" class="hub-swatch'+(c===current?' is-active':'')+'" data-action="hub-accent" data-value="'+c+'" style="--swatch:'+c+'" aria-label="Cor '+c+'" title="'+c+'"></button>').join('');
}
function hubDeviceToggle(){
 return '<div class="segmented hub-device-top" role="group" aria-label="Prévia desktop ou mobile">'+
  '<button type="button" data-action="cms-device" data-value="desktop" class="'+(state.cmsDevice==='desktop'?'active':'')+'" aria-pressed="'+(state.cmsDevice==='desktop'?'true':'false')+'">'+icon('monitor',15)+'<span>Desktop</span></button>'+
  '<button type="button" data-action="cms-device" data-value="mobile" class="'+(state.cmsDevice==='mobile'?'active':'')+'" aria-pressed="'+(state.cmsDevice==='mobile'?'true':'false')+'">'+icon('phone',15)+'<span>Mobile</span></button>'+
 '</div>';
}
function editorPage(){
 hubNormalizeCovers();
 const hub=articlesHomeLabel();
 const path=articlesHomePath();
 const domain=articlesHomeDomain();
 const publicUrl=articlesHomePublicUrl();
 const accent=(state.page&&state.page.accentColor)||hubDefaultAccent();
 const cats=hubCategories();
 const selectedCat=(state.page&&state.page.hubCategory)||'Todas';
 const slot=hubCoverSlot();
 const coverSrc=hubCoverSrc(slot);
 const hasCover=!!coverSrc;
 const listCount=articlesHomeList().length;
 const homeNav=hubHomeNavLabel();
 const topActions=hubDeviceToggle()+btn('Salvar home','save-page','','check')+'<a class="btn secondary" href="'+esc(publicUrl)+'" target="_blank" rel="noopener noreferrer">Abrir página '+icon('external',14)+'</a>'+routeLink('Ver artigos','app/articles','btn ghost','file');
 return pageTitle('Home Blog','Entrada do hub editorial · '+esc(domain+path)+'. Não é a home institucional do site.',topActions)+
 '<div class="cms-layout hub-editor">'+
  '<aside class="cms-controls"><div class="panel hub-controls-panel">'+
   '<div class="hub-controls-head"><h3>Configurar home</h3><p>Título, abertura, banners e cor da prévia.</p></div>'+
   '<label class="field"><span>Caminho no site</span><input value="'+esc(domain+path)+'" readonly><small>Página-lista dos artigos desta marca.</small></label>'+
   '<div class="field"><span>Página no ar</span><a class="hub-prod-link" href="'+esc(publicUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(publicUrl)+' '+icon('external',13)+'</a><small>Abre a home dos artigos no site publicado.</small></div>'+
   '<label class="field"><span>Título da home</span><textarea id="cms-title" rows="2">'+esc(state.page.title||'')+'</textarea></label>'+
   '<label class="field"><span>Texto de abertura</span><textarea id="cms-description" rows="3">'+esc(state.page.description||'')+'</textarea></label>'+
   '<div class="field"><span>Banners do hub</span><div class="hub-cover-pair">'+hubCoverSlotControls('desktop')+hubCoverSlotControls('mobile')+'</div></div>'+
   '<div class="field"><span>Cor de detalhes</span><div class="hub-color-row"><input type="color" id="cms-accent" value="'+esc(accent)+'" aria-label="Cor de detalhes do hub"><div class="hub-swatches">'+hubAccentSwatches()+'</div></div><small>Botões, kicker e destaques. Escolha na paleta ou no seletor livre.</small></div>'+
  '</div></aside>'+
  '<div class="cms-canvas hub-canvas"><div class="cms-site hub-site '+(state.cmsDevice==='mobile'?'mobile':'')+(hasCover?' has-cover':' no-cover')+(slot==='mobile'?' cover-mobile':' cover-desktop')+'" id="cms-site" style="--hub-accent:'+esc(accent)+'">'+
   '<div class="cms-site-nav"><span class="client-logo">'+esc(state.brand.toLowerCase())+'</span><div class="hub-nav-center"><span class="hub-nav-home">'+esc(homeNav)+'</span></div></div>'+
   '<div class="hub-hero-block">'+
    (hasCover?'<div class="cms-gallery hub-cover is-filled" id="cms-gallery" data-slot="'+slot+'"><div>'+hubCoverMarkup(slot)+'</div></div>':'<div class="cms-gallery hub-cover is-empty" id="cms-gallery" data-slot="'+slot+'" hidden><div></div></div>')+
    '<div class="cms-client-hero hub-hero"><div class="hub-kicker">'+esc(homeNav.toUpperCase())+'</div><h1 id="cms-live-title" contenteditable="true" role="textbox" aria-label="Editar título da home dos artigos">'+esc(state.page.title||'')+'</h1><p id="cms-live-description" contenteditable="true" role="textbox" aria-label="Editar texto de abertura">'+esc(state.page.description||'')+'</p><span class="client-button">Explorar '+esc(hub.toLowerCase())+' '+icon('arrow',10)+'</span></div>'+
   '</div>'+
   '<div class="hub-main"><aside class="hub-cats"><strong>Categorias</strong>'+['Todas'].concat(cats).map(c=>'<button type="button" class="hub-cat'+(selectedCat===c?' is-active':'')+'" data-action="hub-category" data-value="'+esc(c)+'">'+esc(c)+'</button>').join('')+'</aside>'+
   '<div class="hub-feed"><div class="hub-feed-toolbar"><label class="hub-search">'+icon('search',14)+'<input id="hub-search" type="search" value="'+esc((state.page&&state.page.hubSearch)||'')+'" placeholder="Buscar no '+esc(hub.toLowerCase())+'" aria-label="Buscar no hub"></label><div class="hub-body-head"><h3>Em destaque</h3><span>'+(listCount?listCount+' na home':'Lista deste workspace')+'</span></div></div><div id="hub-cards">'+articlesHomeCards()+'</div></div></div>'+
  '</div></div></div>';
}
const keepSharedMedia=[
 {id:'mascot',name:'Keep · duas formas de pensar.png',kind:'Imagens',size:'1,3 MB',date:'10 nov. 2026',src:KEEP_ASSET_URLS["assets/keep-mascot.png"],color:'#eeedff',icon:'spark'},
 {id:'logo',name:'Keep · marca original.png',kind:'Imagens',size:'12 KB',date:'10 nov. 2026',src:KEEP_ASSET_URLS["assets/keep-logo-white.png"],color:'#221c7a',icon:'image'}
];
function demoMediaForBrand(brand){
 if(brand==='Avalon')return [
  {id:'avalon-ui',name:'Capa · App Avalon',kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'monitor',color:'#eeedff'},
  {id:'avalon-studio',name:'Capa · Studio e Dragões',kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'spark',color:'#e4e9f3'}
 ];
 if(brand==='Intrivia')return [
  {id:'heliora-field',name:'Capa · proteção na lavoura',kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'leaf',color:'#e3efdf'},
  {id:'heliora-nutri',name:'Capa · nutrição de precisão',kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'flask',color:'#e4e9f3'}
 ];
 if(brand==='Adfert')return [
  {id:'field',name:'Capa · conhecimento no campo',kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'leaf',color:'#e3efdf'},
  {id:'factory',name:'Capa · inovação e processos',kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'flask',color:'#e4e9f3'}
 ];
 return [
  {id:'ws-cover',name:'Capa · '+brand,kind:'Imagens',size:'Modelo visual',date:'Exemplo de mídia',icon:'image',color:'#eeedff'}
 ];
}
function isKeepImageMedia(m){return !!m&&(m.kind==='Imagens'||String(m.kind||'').toLowerCase().indexOf('imagem')===0);}
function brandMediaLibrary(){return keepSharedMedia.concat(demoMediaForBrand(state.brand),state.media||[]).filter(isKeepImageMedia);}
function articleCoverPalette(){
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 const palette=(heart&&heart.imagery&&heart.imagery.palette)||[];
 const a=String(palette[0]||hubDefaultAccent()||'#221C7A');
 const b=String(palette[1]||'#4B6BFB');
 return {a:a,b:b};
}
function articleGeneratedCoverSvg(title,pillar){
 const colors=articleCoverPalette();
 const label=esc(String(title||'Artigo').slice(0,72));
 const sub=esc((pillar||'Editorial')+' · '+state.brand);
 return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="'+colors.a+'"/><stop offset="100%" stop-color="'+colors.b+'"/></linearGradient></defs><rect width="1600" height="900" fill="url(#g)"/><circle cx="1320" cy="180" r="220" fill="#ffffff18"/><circle cx="1480" cy="720" r="280" fill="#00000018"/><text x="96" y="430" fill="#fff" font-family="Arial,sans-serif" font-size="54" font-weight="700">'+label+'</text><text x="96" y="500" fill="#ffffffcc" font-family="Arial,sans-serif" font-size="26">'+sub+'</text></svg>');
}
function pushGeneratedMedia(opts){
 opts=opts||{};
 const src=String(opts.src||'').trim();
 if(!src)return null;
 const name=String(opts.name||'Imagem gerada').trim()||'Imagem gerada';
 const dup=(state.media||[]).find(function(m){return m&&m.src===src&&m.name===name;});
 if(dup)return dup;
 const item={
  id:opts.id||('gen-'+Date.now()+'-'+Math.random().toString(16).slice(2,7)),
  name:name,
  kind:'Imagens',
  size:opts.size||'Gerada no artigo',
  date:opts.date||'Keep · agora',
  src:src,
  color:opts.color||'#eef1ff',
  icon:opts.icon||'image',
  source:opts.source||'article',
  articleTitle:opts.articleTitle||'',
  generated:true
 };
 state.media=state.media||[];
 state.media.unshift(item);
 return item;
}
function registerArticleGeneratedMedia(article){
 article=article||{};
 const title=String(article.title||state.articleTitle||'Artigo').trim();
 const pillar=String(article.pillar||state.articlePillar||'Editorial').trim();
 const coverSrc=articleGeneratedCoverSvg(title,pillar);
 const cover=pushGeneratedMedia({
  name:'Capa · '+title.slice(0,64),
  src:coverSrc,
  size:'Capa 16:9 · gerada',
  date:'Artigo · '+state.brand,
  articleTitle:title,
  source:article.source||'article',
  color:'#e8ecff'
 });
 const gif=themeGifDirection(article);
 const gifSrc=articleGeneratedCoverSvg('GIF · '+(gif.caption||pillar),pillar);
 const visual=pushGeneratedMedia({
  name:'Visual · '+(pillar||title).slice(0,56),
  src:gifSrc,
  size:'Visual temático · gerado',
  date:'Artigo · '+state.brand,
  articleTitle:title,
  source:article.source||'article',
  color:'#e3efdf',
  icon:'spark'
 });
 return {cover:cover,visual:visual};
}
function injectArticleCover(html,mediaItem,title){
 if(!mediaItem||!mediaItem.src)return html||'';
 if(/data-keep-cover="1"/.test(html||''))return html;
 const figure='<figure class="keep-brand-media keep-article-cover" data-keep-cover="1" data-media-id="'+esc(mediaItem.id)+'">'+
  '<img src="'+esc(mediaItem.src)+'" alt="'+esc(title||mediaItem.name||'Capa do artigo')+'" loading="lazy">'+
  '<figcaption>Capa gerada · também na Mídia</figcaption></figure>';
 if(!html)return figure;
 if(/<\/h1>/.test(html))return html.replace(/<\/h1>/,'</h1>'+figure);
 return figure+html;
}
function mediaPage(){
 if(state.mediaFilter==='Vídeos'||state.mediaFilter==='Documentos'||state.mediaFilter==='Todos')state.mediaFilter='Imagens';
 return pageTitle('Imagens da marca.','Tudo que o Keep gera nos artigos também chega aqui. Texto e formatação ficam no editor.',btn('Adicionar imagem','upload-media','','upload'))+
 '<div class="storage-bar"><div class="progress-track"><i style="width:18%"></i></div><span>Biblioteca de imagens · '+esc(state.brand)+'</span></div><div class="filters"><label class="input-wrap">'+icon('search',15)+'<input id="media-search" type="search" value="'+esc(state.mediaSearch)+'" placeholder="Encontre uma imagem" aria-label="Buscar imagens"></label><button class="filter-chip active" data-action="media-filter" data-value="Imagens" aria-pressed="true">Imagens</button><button class="filter-chip is-disabled" type="button" disabled title="Em breve">Vídeos</button><button class="filter-chip is-disabled" type="button" disabled title="Em breve">Documentos</button></div><input type="file" id="media-upload" multiple accept="image/*" hidden><div id="media-results">'+mediaResults()+'</div>';
}
function idForMedia(m){return m.id;}
function mediaResults(pick=false){
 const list=brandMediaLibrary().filter(m=>m.name.toLowerCase().includes((state.mediaSearch||'').toLowerCase()));
 return list.length?'<div class="media-grid">'+list.map(m=>'<button class="media-card" data-action="'+(pick?'pick-media':'media-detail')+'" data-id="'+m.id+'"><div class="media-thumb" style="background:'+m.color+'">'+(m.src?'<img src="'+m.src+'" alt="'+esc(m.name)+'" loading="lazy">':icon(m.icon||'image',48))+'</div><div class="media-info"><strong>'+esc(m.name)+'</strong><div><span>Imagem</span><span>'+esc(m.size||'')+'</span></div></div></button>').join('')+'</div>':empty('Nenhuma imagem por aqui.','Gere com o Keep ou adicione uma imagem da marca.');
}
function integrationsPage(){
 const domain=(brandData[state.brand]&&brandData[state.brand].domain)||'site da marca';
 const publishConfig=window.KeepConnectors&&window.KeepConnectors.getConfig?window.KeepConnectors.getConfig(state.brand):null;
 const bridgeOn=!!(publishConfig&&publishConfig.status==='connected');
 const stackLabel=({wordpress:'WordPress (CMS com plugin)', 'static-html':'HTML estático (sem CMS)', custom:'HTTP customizado (sua API)'})[(publishConfig&&publishConfig.stack)||'']||'Escolha como entregar o artigo';
 const cards=[
  {
   name:'CMS / Site',
   symbol:'W',
   text:'É o domínio oficial desta marca no Keep. Serve de referência para Radar e medição. Não publica o artigo: só diz onde a marca mora na web. O Publish Bridge cuida da entrega; aqui fica a identidade do site.',
   detail:domain,
   connected:!!(state.connections&&(state.connections['CMS / Site']||state.connections.WordPress)),
   action:'connect'
  },
  {
   name:'Publish Bridge',
   symbol:'K',
   text:'É o caminho de entrega do artigo. WordPress: plugin no CMS. HTML estático: receptor que grava HTML limpo e dispara o build (para sites sem CMS). HTTP customizado: sua API ou middleware. O CMS / Site aponta o domínio; o Bridge define como o conteúdo chega lá.',
   detail:stackLabel,
   connected:bridgeOn,
   action:'keep-connector'
  },
  {
   name:'Search Console',
   symbol:'G',
   text:'É a conta do Google Search Console desta marca. O Keep lê consultas, impressões e cobertura de páginas. Assim o Radar sabe o que as pessoas buscam de verdade neste domínio e onde ainda falta conteúdo.',
   detail:'Consultas e cobertura do domínio',
   connected:!!(state.connections&&state.connections['Search Console']),
   action:'connect',
   helpVideo:'uoQ-0xREQgQ',
   helpTitle:'Como conectar o Search Console'
  },
  {
   name:'Analytics',
   symbol:'A',
   text:'É a conta do Google Analytics 4 deste domínio. Mostra tráfego, tempo na página e engajamento dos artigos publicados neste workspace. Serve para priorizar o que funciona e ajustar o que ainda não performa.',
   detail:'GA4 do domínio',
   connected:!!(state.connections&&state.connections.Analytics),
   action:'connect',
   helpVideo:'pJxNPfwQfHs',
   helpTitle:'Como conectar o Analytics'
  }
 ];
 const score=workspaceConnectionScore();
 const grid=cards.map(function(i){
  const status=i.connected?'Conectado':'Pendente';
  const tone=i.connected?'green':'gray';
  const btnLabel=i.connected?'Configurar':'Conectar';
  const btnIcon=i.connected?'gear':'link';
  const data=i.action==='connect'?'data-name="'+esc(i.name)+'"':'';
  const help=i.helpVideo
   ?('<button type="button" class="integration-help" data-action="connection-help" data-video="'+esc(i.helpVideo)+'" data-title="'+esc(i.helpTitle||('Ajuda · '+i.name))+'" aria-label="Ajuda · '+esc(i.name)+'">'+icon('help',15)+'<span>Ajuda</span></button>')
   :'';
  return '<article class="integration-card"><div class="integration-head"><span class="integration-logo">'+i.symbol+'</span>'+pill(status,tone,true)+'</div><h3>'+esc(i.name)+'</h3><p>'+esc(i.text)+'</p><div class="integration-bottom"><span>'+esc(i.detail)+'</span><div class="integration-actions">'+help+btn(btnLabel,i.action,'secondary small',btnIcon,data)+'</div></div></article>';
 }).join('');
 return pageTitle('Conexões do workspace','Quatro ligações de '+esc(state.brand)+': site, publicação, busca e audiência.')+
 '<div class="integration-progress-note"><span>'+score.done+' de '+score.total+' conectadas</span><div class="progress-track"><i style="width:'+score.pct+'%"></i></div></div>'+
 '<div class="integration-grid">'+grid+'</div>';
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
 '<section class="plan-balance panel"><div class="plan-balance-main"><div class="credit-chip lg">'+coinIcon(22)+'<span class="credit-chip-val">'+formatCredits(state.credits)+'</span><span class="credit-chip-label">Créditos Keep</span></div><div class="plan-balance-meta"><strong>'+(member?'Keep OS ativo':'Sem assinatura Keep OS')+'</strong><p>'+(member?'60 créditos / mês renovam · recargas acumulam.':'Compre um pack avulso ou assine o Keep OS.')+'</p><div class="progress-track"><i style="width:'+creditPct+'%"></i></div></div></div><div class="plan-balance-actions">'+btn(cycle==='year'?'Ver mensal':'Ver anual','toggle-billing','secondary small','')+btn(member?'Gerir Keep OS':'Assinar Keep OS','subscribe-os','small','arrow')+'</div></section>'+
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
let previousFocus=null,generationTimer=null,currentRoute='',selectedRange=null,pickingGallery=false,pickingCoverSlot='desktop',keepAudioCtx=null,notificationDemoTimer=null,notificationSoundArmed=false;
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
  {id:'seed-radar',type:'radar',icon:'radar',title:'Nova oportunidade no Radar.',text:'Há uma pauta forte para '+state.brand+'.',when:'agora',context:{kind:'radar',brand:state.brand}},
  {id:'seed-keep',type:'keep',icon:'spark',title:'Keep Ligado pode criar sozinho.',text:'Ligue o Keep em Artigos e acompanhe a fila.',when:'seu próximo passo',context:{kind:'keep-hint',brand:state.brand}}
 ];
}
function notificationContextModal(n){
 const ctx=n.context||{};
 if((n.type||ctx.kind)==='radar'||ctx.kind==='radar'){
  const o=(opportunities&&opportunities[0])||null;
  modal('Radar · nova possibilidade.',
   pill('Radar')+'<h3 style="font-size:21px;line-height:1.35">'+esc(n.title||'Oportunidade no Radar')+'</h3><p>'+esc(n.text||'')+'</p>'+(o?'<div class="modal-note">Exemplo em aberto: '+esc(o.title)+'</div>':'')+'<div class="modal-note">Notificações do Keep são só Radar e Keep Ligado.</div>',
   btn('Fechar','close-modal','secondary','')+btn('Abrir Radar','go-radar','','radar'));
  return;
 }
 const articleTitle=String(ctx.title||((n.type==='keep'||ctx.kind==='keep')&&n.text)||'').trim();
 const hasArticle=!!articleTitle&&ctx.kind!=='keep-hint';
 const foot=btn('Fechar','close-modal','secondary','')+(hasArticle
  ?btn('Abrir para revisão','edit-article','','pen','data-title="'+esc(articleTitle)+'"')
  :btn('Ver Artigos','go-articles','','file'));
 modal('Keep Ligado · artigo na operação.',
  pill('Keep Ligado')+pill(hasArticle?'Aguardando Revisão':'Senior Writer')+'<h3 style="font-size:21px;line-height:1.35">'+esc(articleTitle||n.title||'Artigo')+'</h3><p>'+esc(hasArticle?(n.title||'Artigo pronto para revisão.'):(n.text||''))+'</p>'+(ctx.pillar?'<div class="info-rows"><div class="info-row"><span>Assunto</span><strong>'+esc(ctx.pillar)+'</strong></div><div class="info-row"><span>Origem</span><strong>'+esc(ctx.source||'Radar')+'</strong></div></div>':'')+'<div class="modal-note">'+(hasArticle?'Abre este artigo no editor para revisar com a voz da marca.':'O Keep Ligado roda a skill de redação (Brand Heart, template e GIF do tema). Ao terminar, sai da fila → Catálogo → Aguardando Revisão.')+'</div>',
  foot);
}
function scheduleDemoNotification(){
 if(notificationDemoTimer)return;
 if(sessionStorage.getItem('keep-notif-demo')==='1')return;
 notificationDemoTimer=setTimeout(function(){
  notificationDemoTimer=null;
  if(!String(currentRoute||'').startsWith('app/'))return;
  try{sessionStorage.setItem('keep-notif-demo','1');}catch(e){}
  pushNotification({type:'radar',icon:'radar',title:'Nova oportunidade no Radar.',text:'Chegou um sinal fresco para '+state.brand+'.',when:'agora',context:{kind:'radar',brand:state.brand}});
 },2800);
}
function toast(message){const el=document.createElement('div');el.className='toast';el.innerHTML=icon('checkcircle',17)+'<span>'+esc(message)+'</span>';$('#toast-root').append(el);setTimeout(()=>el.remove(),4500);}
function closeModal(){if(generationTimer){clearTimeout(generationTimer);generationTimer=null;}$('#overlay-root').innerHTML='';document.body.style.overflow='';if(previousFocus?.isConnected)previousFocus.focus();}
function modal(title,body,footer='',large=false,subtitle=''){
 previousFocus=document.activeElement;
 const modalClass='modal'+(large?' large':'')+(String(body||'').indexOf('user-menu')>=0?' user-menu-modal':'')+(String(body||'').indexOf('settings-shell')>=0||String(body||'').indexOf('settings-modal')>=0?' settings-wide':'')+(String(body||'').indexOf('data-notifications-modal')>=0?' notifications-modal':'');
 $('#overlay-root').innerHTML='<div class="overlay" data-overlay="true"><section class="'+modalClass+'" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><header class="modal-head"><div><h2 id="dialog-title">'+title+'</h2>'+(subtitle?'<p>'+subtitle+'</p>':'')+'</div><button class="icon-btn" data-action="close-modal" aria-label="Fechar janela">'+icon('close',18)+'</button></header><div class="modal-body">'+body+'</div>'+(footer?'<footer class="modal-foot">'+footer+'</footer>':'')+'</section></div>';
 document.body.style.overflow='hidden';
 requestAnimationFrame(()=>{const initial=$('.modal [autofocus]')||$('.modal input:not([type=radio])')||$('.modal button');initial?.focus();});
}
function briefModal(id){
 const key=String(id);
 let o=opportunities.find(x=>String(x.id)===key||x.id===Number(id));
 if(!o&&key.indexOf('search-')===0)o=synthesizeRadarOpportunity(state.radarSearch||state.promptSearch||key.replace(/^search-/,'').replace(/-/g,' '));
 if(!o)return;
 modal('Uma boa pergunta para começar.',pill(o.pillar)+'<h3 style="font-size:23px;line-height:1.3">'+esc(o.title)+'</h3><p>'+esc(o.text)+'</p><div class="info-rows"><div class="info-row"><span>Palavra de partida</span><strong>'+esc(o.keyword)+'</strong></div><div class="info-row"><span>O momento da conversa</span><strong>'+esc(o.intent)+'</strong></div></div><h3>Um caminho possível para o artigo.</h3><ol><li>Explique o problema com uma situação real.</li><li>Organize os critérios que ajudam a decidir.</li><li>Responda às dúvidas mais comuns.</li><li>Conecte a leitura a uma solução que faça sentido.</li></ol><div class="modal-note">'+(o._synthetic?'Sugestão aberta pelo Radar a partir da sua busca.':'Handoff Keep · ')+(currentWorkspace().hermes?' Rascunho no contrato templates/hermes-avalon-insights.md.':' Acrescente a experiência da marca e referências antes de publicar.')+'</div>',btn('Voltar ao radar','close-modal','secondary','')+btn('Criar a partir desta pauta','new-from-brief','','spark','data-id="'+esc(key)+'"'));
}
function articlePdfAttachMarkup(pdfName,pdfData){
 const name=String(pdfName||'').trim();
 const data=String(pdfData||'').trim();
 const filled=!!name;
 const empty='<button type="button" class="article-pdf-attach-trigger" data-action="pick-article-pdf">'+
  '<span class="article-pdf-attach-ico" aria-hidden="true">'+icon('upload',18)+'</span>'+
  '<span class="article-pdf-attach-copy"><strong>Anexar PDF</strong><small>Arraste aqui ou escolha no computador</small></span>'+
 '</button>';
 const file='<div class="article-pdf-attach-file" data-article-pdf-chip>'+
  '<span class="article-pdf-attach-ico" aria-hidden="true">'+icon('file',18)+'</span>'+
  '<div class="article-pdf-attach-meta"><strong>'+esc(name)+'</strong><small>PDF anexado ao brief</small></div>'+
  '<button type="button" class="icon-btn" data-action="clear-article-pdf" aria-label="Remover PDF">'+icon('close',14)+'</button>'+
 '</div>';
 return '<div class="article-pdf-attach'+(filled?' is-filled':'')+'" data-article-pdf-attach>'+
  '<input type="file" name="reference" id="new-article-pdf" accept="application/pdf,.pdf" hidden>'+
  (filled?file:empty)+
  '<input type="hidden" name="pdfName" id="new-article-pdf-name" value="'+esc(name)+'">'+
  '<input type="hidden" name="pdfData" id="new-article-pdf-data" value="'+esc(data)+'">'+
 '</div>';
}
function replaceArticlePdfAttach(pdfName,pdfData){
 const wrap=document.querySelector('[data-article-pdf-attach]');
 if(!wrap)return;
 const next=document.createElement('div');
 next.innerHTML=articlePdfAttachMarkup(pdfName,pdfData);
 wrap.replaceWith(next.firstElementChild);
}
function applyArticlePdfFile(file){
 if(!file){replaceArticlePdfAttach('','');return;}
 if(file.type!=='application/pdf'&&!/\.pdf$/i.test(file.name||'')){toast('Envie apenas PDF.');return;}
 if(file.size>5000000){toast('Use um PDF de até 5 MB.');return;}
 const reader=new FileReader();
 reader.onload=()=>{replaceArticlePdfAttach(file.name,'1');toast('PDF anexado ao brief.');};
 reader.onerror=()=>toast('Não foi possível ler o PDF.');
 reader.readAsDataURL(file);
}
function articleBriefForbiddenDefault(){
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 const list=(heart&&heart.voice&&heart.voice.forbidden)||[];
 return Array.isArray(list)?list.filter(Boolean).join(', '):String(list||'');
}
function articleBriefPromptSeed(topic,keyword,extra){
 const bits=[];
 const source=(extra&&extra.source)||'Radar';
 if(extra&&extra.radarText)bits.push(String(extra.radarText).trim());
 if(extra&&extra.intent)bits.push('Intenção do Radar: '+String(extra.intent).trim());
 if(extra&&extra.gap)bits.push('Gap de citação: '+String(extra.gap).trim());
 if(extra&&extra.pillar)bits.push('Assunto / pilar: '+String(extra.pillar).trim()+'.');
 if(!bits.length&&topic)bits.push('Abrir artigo a partir de '+source+' para responder “'+topic+'” com a voz de '+state.brand+'.');
 if(keyword)bits.push('Cobrir as palavras-chave: '+keyword+'.');
 bits.push('Conecte a informação à solução de '+state.brand+': diga o que só o produto/serviço entrega, prova concreta e o próximo passo para o leitor. Sem genérico.');
 bits.push('Siga a skill Keep Senior Writer: Brand Heart, template da marca, answer-first e GIF/visual do tema (não stock genérico).');
 return bits.filter(Boolean).join('\n\n');
}
function newArticleModal(topic='',keyword='',selectedPillar,extra){
 extra=extra||{};
 const resumed=state.resumeNewArticle||{};
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 const title=String(resumed.topic!=null?resumed.topic:(extra.topic!=null?extra.topic:topic)||'').trim();
 const keywords=String(resumed.keyword!=null?resumed.keyword:(keyword||extra.keywords||'')).trim();
 const intentSeed=[extra.intentDesc,extra.prompt,extra.radarText,extra.gap?('Gap: '+extra.gap):'',extra.intent?('Intenção: '+extra.intent):''].filter(Boolean).join('\n\n');
 const intent=String(resumed.intent!=null?resumed.intent:intentSeed||'').trim()||
  (topic?('Responder “'+topic+'” com a voz de '+state.brand+', prova concreta e próximo passo comercial.'):'');
 const toneSeed=String(resumed.tone!=null?resumed.tone:(extra.tone||(heart&&heart.voice&&heart.voice.tone)||'')).trim();
 const langSeed=resumed.lang||extra.lang||'';
 const pdfName=String(resumed.pdfName||extra.pdfName||'').trim();
 const pdfData=String(resumed.pdfData||extra.pdfData||'').trim();
 const imageReady=brandImageStyleReady();
 const imageBlock=imageReady
  ?('<div class="article-image-ready"><span class="article-image-ready-ico" aria-hidden="true">'+icon('checkcircle',16)+'</span><div><strong>Estilo de imagem configurado</strong><p>O Keep usa o prompt visual do Brand Heart nesta peça.</p></div></div>')
  :('<div class="article-image-missing"><div><strong>Estilo de imagem ainda não configurado</strong><p>Sem o visual da marca, a capa fica genérica. Configure no Brand Heart antes de gerar.</p></div><button type="button" class="btn secondary small" data-action="configure-image-style">Configurar imagem '+icon('image',14)+'</button></div>');
 state.resumeNewArticle=null;
 modal('Criar Artigo com IA',
  '<p>Premissas manuais para SEO, GEO e ultra indexação — com a voz e o visual desta marca.</p>'+
  '<form id="new-article-form" class="article-brief-form">'+
   '<label class="field"><span>Título</span><input name="topic" value="'+esc(title)+'" placeholder="Ex.: Como reduzir perdas de nitrogênio no campo" required autofocus maxlength="180"><small>H1 / título SEO da peça.</small></label>'+
   '<label class="field"><span>Palavras-chave</span><input name="keyword" value="'+esc(keywords)+'" placeholder="termo 1, termo 2, pergunta longa…"><small>Separe por vírgula. Inclua variações que a busca e a IA precisam citar.</small></label>'+
   '<label class="field"><span>Breve descrição do intuito</span><textarea name="intent" rows="4" maxlength="2000" placeholder="O que este artigo precisa responder, para quem, e qual prova ou próximo passo carregar…" required>'+esc(intent)+'</textarea><small>Intenção editorial + ângulo de GEO/SEO, em poucas linhas.</small></label>'+
   '<div class="field"><span>Referência (opcional)</span>'+articlePdfAttachMarkup(pdfName,pdfData)+'<small>Somente PDF. Brief, pesquisa ou material de apoio · até 5 MB.</small></div>'+
   '<div class="form-grid">'+
    '<label class="field"><span>Idioma</span>'+articleLangSelect(langSeed)+'</label>'+
    '<label class="field"><span>Tom de voz</span><input name="tone" value="'+esc(toneSeed)+'" placeholder="Direto, técnico, sem jargão vazio" maxlength="160"><small>Herda o Brand Heart; ajuste só para este artigo se precisar.</small></label>'+
   '</div>'+
   '<div class="field"><span>Imagem</span>'+imageBlock+'</div>'+
   '<div class="modal-note">O Keep monta o brief com SEO, GEO e a voz da marca. Você revisa o rascunho antes de publicar.</div>'+
   '<button type="submit" class="btn wide" style="margin-top:20px"'+(imageReady?'':' disabled')+'>Criar Artigo com IA '+icon('spark',15)+'</button>'+
  '</form>',
  '',true,'Brief manual · '+esc(state.brand));
}
function saveArticle(status='Aguardando Revisão',date='Salvo neste navegador'){
 const editor=$('#article-content');
 if(editor){
  state.articleHtml=editor.innerHTML;
  const titleNode=editor.querySelector&&editor.querySelector('h1');
  state.articleTitle=(titleNode&&titleNode.innerText)||state.articleTitle||'Meu novo artigo';
 }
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
function issueSiteUrl(){
 const domain=(typeof articlesHomeDomain==='function'?articlesHomeDomain():'')||((brandData[state.brand]&&brandData[state.brand].domain)||(state.brand.toLowerCase()+'.com'));
 return 'https://'+String(domain).replace(/^https?:\/\//i,'').replace(/\/$/,'')+'/';
}
function issueFixPrompt(issue,description,code){
 const site=issueSiteUrl();
 return [
  'Preciso de ajuda para ajustar o site oficial da marca '+state.brand+' ('+site+').',
  '',
  'Problema detectado pelo Keep · Saúde do site:',
  '• '+issue.title,
  '• Tipo técnico: '+issue.technical,
  '• Prioridade: '+issue.priority,
  '',
  'Contexto do diagnóstico:',
  description,
  '',
  'O que precisa ser feito na URL oficial:',
  issue.task||'Aplicar o ajuste no tema, CMS ou plugins do site publicado.',
  '',
  'Referência sugerida para o ajuste:',
  code,
  '',
  'Importante: o Keep não aplica correções técnicas no site. Ele só ajuda criando artigos automatizados. Este cuidado precisa ser feito por quem mantém o site (desenvolvedor, tema ou plugin de SEO) na URL publicada.',
  '',
  'Por favor, proponha um passo a passo concreto (arquivos, tema, CMS ou plugin) e o resultado esperado na URL oficial.'
 ].join('\n');
}
function copyTextToClipboard(text,okMsg){
 const done=()=>toast(okMsg||'Copiado.');
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(text).then(done).catch(()=>{fallbackCopyText(text);done();});
  return;
 }
 fallbackCopyText(text);done();
}
function fallbackCopyText(text){
 const ta=document.createElement('textarea');
 ta.value=text;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;left:-9999px;top:0';
 document.body.appendChild(ta);ta.select();
 try{document.execCommand('copy');}catch(e){}
 ta.remove();
}
function issueModal(index){
 const issue=issues()[index];let description=issue.detail,code=issue.code;
 if(state.brand==='Intrivia'&&index===0){description='O handoff da Intrivia identifica dois títulos e duas tags canonical, vindos do tema e do plugin. O cuidado é definir uma única fonte para cada tag.';code='<title>Título único da página | Intrivia</title>\n<link rel="canonical" href="https://intrivia.com.br/artigos/seu-artigo/" />';}
 if(state.brand==='Intrivia'&&index===1){description='O handoff identifica a entidade publicadora como Person. Uma empresa deve ser identificada de forma coerente como Organization.';code='{ "@context": "https://schema.org", "@type": "Organization", "name": "Intrivia" }';}
 if(state.brand==='Intrivia'&&index===4){description='O handoff registra quatro artigos herdados que ainda citam a Adfert. Cada conteúdo precisa ser revisado para refletir a marca e evitar duplicação desnecessária.';code='Revisar: título · URL · conteúdo · autoria · redirecionamentos';}
 window.__keepIssuePrompt=issueFixPrompt(issue,description,code);
 modal('Vamos entender esse cuidado.',pill(issue.priority,index<2?'red':'amber')+'<h3>'+issue.technical+'</h3><p>'+description+'</p><h3>Uma referência para o ajuste</h3><pre>'+esc(code)+'</pre><div class="modal-note">O Keep não aplica esse tipo de correção no site. Ele só ajuda criando artigos. Copie o prompt e envie para uma IA ou para quem mantém a URL oficial.</div>',btn('Fechar','close-modal','secondary','')+btn('Copiar prompt','copy-issue-prompt','','copy','data-id="'+index+'"'));
}
function mediaModal(id){
 const m=brandMediaLibrary().find(x=>x.id===id);if(!m)return;
 const display=m.src?'<img src="'+m.src+'" alt="'+esc(m.name)+'">':icon(m.icon||'image',80);
 const canDownload=!!m.src;
 const foot=btn('Fechar','close-modal','secondary','')+(canDownload?btn('Download','download-media','secondary','download','data-id="'+esc(id)+'"'):'')+(m.src?btn('Usar na página','use-media','','image','data-id="'+esc(id)+'"'):'');
 modal(esc(m.name),'<div class="media-preview" style="background:'+m.color+'">'+display+'</div><div class="info-rows"><div class="info-row"><span>Tipo</span><strong>Imagem</strong></div><div class="info-row"><span>Arquivo</span><strong>'+esc(m.size||'')+'</strong></div><div class="info-row"><span>Adicionado</span><strong>'+esc(m.date||'')+'</strong></div></div>'+(m.src?'':'<p class="fine-print">Prévia ilustrativa. Adicione uma imagem real com “Adicionar imagem”.</p>'),foot,true);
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
 const heads=showAvalon?['O que observar','Adfert','Intrivia','Avalon']:['O que observar','Adfert','Intrivia'];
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
 const foot='<p class="compare-ttfb-note"><strong>TTFB</strong> · Time to First Byte: tempo até o servidor enviar o primeiro byte da página. Quanto menor, mais rápido o site começa a responder.</p>'+btn('Voltar ao painel','close-modal','','');
 modal(showAvalon?'Comparativo · Adfert, Intrivia e Avalon':'Comparativo · Adfert e Intrivia',body,foot,true);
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
  if(routePaintKey===paintKey && root.querySelector('.app-layout')){
   currentRoute='app/'+page;
   scheduleDemoNotification();
   return;
  }
  const screens={overview,radar,prompts:promptPage,audit:auditPage,articles:articlesPage,writer:writerPage,editor:editorPage,media:mediaPage,integrations:integrationsPage,plan:planPage,settings:settingsPage};
  currentRoute='app/'+page;routePaintKey=paintKey;document.title='Keep · '+(navItems.find(n=>n[0]===page)?.[2]||(page==='writer'?'Editor de artigo':'Configurações'));
  if(window.KeepSuperDoc)window.KeepSuperDoc.destroy();
  root.innerHTML=appShell(page,(screens[page]||overview)());
  ensureKeepQueueLoop();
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
 if(currentRoute==='app/editor'){syncHubCoverUi();const site=$('#cms-site');if(site&&state.page&&state.page.accentColor)site.style.setProperty('--hub-accent',state.page.accentColor);}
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
 const heart=window.KeepBrand&&window.KeepBrand.getHeart?window.KeepBrand.getHeart(state.brand):null;
 const brandLangs=brandLanguagesSelected(heart);
 const cur=selected||brandLangs[0]||primaryLanguage((currentWorkspace().brandData&&currentWorkspace().brandData.langs)||'pt-BR');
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
 'chart-period':el=>{state.chartPeriod=normalizeChartPeriod(el.dataset.value);stashWorkspace(state.brand);persist();rerender();},
 'tour':()=>{state.tour=0;tourModal();},'tour-next':()=>{state.tour=Math.min(3,state.tour+1);tourModal();},'tour-back':()=>{state.tour=Math.max(0,state.tour-1);tourModal();},
 'compare':compareModal,
 'workspace':()=>workspacePickerModal(),
 'switch-brand':el=>{if(!isWorkspaceActive(el.dataset.value)){toast('Ative este workspace antes de entrar.');return;}const next=clampBrand(el.dataset.value);if(el.dataset.value!==next){toast('Este workspace não está disponível na sua conta.');return;}if(next===state.brand){closeModal();return;}stashWorkspace(state.brand);state.brand=next;applyWorkspaceBag(next);if(!state.articleTitle&&!state.articleHtml)resetArticleForBrand(next);syncWorkspace();persist();closeModal();rerender();toast('Você está no workspace '+state.brand+'.');},
 'toggle-workspace':el=>{const name=el.dataset.value;const makeActive=el.dataset.active!=='1';if(!setWorkspaceActive(name,makeActive))return;closeModal();rerender();toast(makeActive?('Workspace '+name+' ativado.'):('Workspace '+name+' desativado.'));actions.workspace();},
 'help':()=>setHelpOpen(!state.helpOpen),
 'help-close':()=>setHelpOpen(false),
 'radar-help':()=>modal('A pauta começa na pergunta.','<p>O Radar lê o site da marca e organiza assuntos automaticamente. Você também pode acrescentar categorias manuais quando a operação pede um tema que ainda não apareceu na leitura.</p><h3>Uma forma simples de começar</h3><ol><li>Escolha um assunto ou faça uma busca.</li><li>Abra uma pergunta e entenda a intenção.</li><li>Leve a pauta para o brief editorial.</li></ol>',btn('Entendi. Vamos explorar.','close-modal','','')),
 'radar-tab':el=>{state.radarTab=el.dataset.tab;rerender();},
 'pillar':el=>{state.radarPillar=el.dataset.value;rerender();},
 'add-pillar':()=>addPillarModal(),
 'brief':el=>briefModal(el.dataset.id),
 'new-from-brief':el=>{const key=String(el.dataset.id);let o=opportunities.find(x=>String(x.id)===key||x.id===Number(key));if(!o&&key.indexOf('search-')===0)o=synthesizeRadarOpportunity(state.radarSearch||state.promptSearch||key);if(!o)return;newArticleModal(o.title,o.keyword,o.pillar,{radarText:o.text||'',intent:o.intent||'',gap:o.gap||''});},
 'new-article':()=>newArticleModal(),
 'prompt-tab':el=>{state.promptTab=el.dataset.tab;rerender();},
 'prompt-engine':el=>{state.promptEngine=el.dataset.value;rerender();},
 'prompt-help':()=>modal('Uma pergunta também pode abrir uma porta.','<p>O Keep propõe observar como as marcas aparecem em respostas de IA e em buscas. A ideia é transformar lacunas em conteúdo útil.</p><h3>O que os status significam?</h3><ul><li><strong>Citada:</strong> a marca faz parte da resposta.</li><li><strong>Parcial:</strong> o assunto aparece, mas falta uma ligação clara.</li><li><strong>Invisível:</strong> a marca não aparece no exemplo analisado.</li></ul><div class="modal-note">Os status desta demonstração são simulados e não são resultados atuais dos buscadores.</div>',btn('Continuar explorando','close-modal','','')),
 'prompt-detail':el=>{const p=prompts[Number(el.dataset.id)];modal('Uma resposta pode começar por aqui.',pill(p.engine)+'<h3 style="font-size:21px;line-height:1.4">'+p.q+'</h3>'+pill(p.status,p.status==='Citada'?'green':'amber')+'<h3>Onde sua marca pode acrescentar.</h3><p>'+p.gap+'</p><div class="modal-note">Exemplo de análise. A demonstração não consulta a ferramenta de IA.</div>',btn('Voltar','close-modal','secondary','')+btn('Transformar em Pauta','new-prompt-article','','spark','data-id="'+el.dataset.id+'"'));},
 'new-prompt-article':el=>{const p=prompts[Number(el.dataset.id)];if(!p)return;newArticleModal(p.q,p.q||'',p.pillar,{radarText:p.gap||p.q||'',intent:p.engine?('Ferramenta: '+p.engine):'',gap:p.gap||''});},
 'new-prompt-search':el=>{const q=(el.dataset.q||state.promptSearch||'').trim();if(!q)return;newArticleModal(q,q,el.dataset.pillar||((pillars[0]&&pillars[0].name)||'Presença da marca'),{radarText:el.dataset.gap||q,intent:el.dataset.engine?('Ferramenta: '+el.dataset.engine):'',gap:el.dataset.gap||''});},
 'run-harvest':el=>{el.disabled=true;el.innerHTML=icon('refresh',14)+' Lendo o site…';runKeepHarvest({brand:state.brand}).finally(()=>{if(el&&el.isConnected){el.disabled=false;el.innerHTML='Atualizar '+icon('refresh',14);}});},
 'run-audit':el=>{el.disabled=true;el.innerHTML=icon('refresh',14)+' Verificando o site…';runKeepHarvest({brand:state.brand}).finally(()=>{if(el&&el.isConnected){el.disabled=false;el.innerHTML='Verificar novamente '+icon('refresh',14);}});},
 'issue':el=>issueModal(Number(el.dataset.id)),
 'copy-issue-prompt':el=>{
  const index=Number(el&&el.dataset&&el.dataset.id);
  const issue=issues()[index];
  let text=window.__keepIssuePrompt||'';
  if(issue){
   let description=issue.detail,code=issue.code;
   if(state.brand==='Intrivia'&&index===0){description='O handoff da Intrivia identifica dois títulos e duas tags canonical, vindos do tema e do plugin. O cuidado é definir uma única fonte para cada tag.';code='<title>Título único da página | Intrivia</title>\n<link rel="canonical" href="https://intrivia.com.br/artigos/seu-artigo/" />';}
   if(state.brand==='Intrivia'&&index===1){description='O handoff identifica a entidade publicadora como Person. Uma empresa deve ser identificada de forma coerente como Organization.';code='{ "@context": "https://schema.org", "@type": "Organization", "name": "Intrivia" }';}
   if(state.brand==='Intrivia'&&index===4){description='O handoff registra quatro artigos herdados que ainda citam a Adfert. Cada conteúdo precisa ser revisado para refletir a marca e evitar duplicação desnecessária.';code='Revisar: título · URL · conteúdo · autoria · redirecionamentos';}
   text=issueFixPrompt(issue,description,code);
   window.__keepIssuePrompt=text;
  }
  if(!text){toast('Não foi possível montar o prompt.');return;}
  copyTextToClipboard(text,'Prompt copiado. Cole numa IA ou envie para o time do site.');
 },
 'open-catalog':el=>{
  const q=(state.articleSearch||'').toLowerCase().trim();
  const list=mergedCatalog().filter(function(a){const hay=(a.title+' '+(a.pillar||'')+' '+(a.lang||'')).toLowerCase();return !q||hay.includes(q);});
  const a=list[Number(el.dataset.index)];
  if(!a)return;
  modal('Um olhar sobre este artigo.',pill(a.pillar||'Assunto')+(a._keep?pill('Senior Writer'):'')+'<h3 style="font-size:22px;line-height:1.35">'+esc(a.title)+'</h3><div class="info-rows">'+[['Palavras',a.words],['Idioma',a.lang],['Leitura editorial',a.score+'/100'],['Ligações úteis',a.links],['Referência de publicação',a.date]].map(r=>'<div class="info-row"><span>'+r[0]+'</span><strong>'+r[1]+'</strong></div>').join('')+'</div><div class="modal-note">'+(a._keep?'Keep Ligado · skill de redação (Brand Heart, template e GIF do tema).':'Artigo do catálogo do site.')+'</div>',btn('Fechar','close-modal','secondary','')+btn('Abrir no editor','edit-article','','pen','data-title="'+esc(a.title)+'"'));
 },
 'article-filter':el=>{state.articleFilter=normalizeArticleFilter(el.dataset.value);rerender();},
 'edit-article':el=>{
  const title=el.dataset.title;
  const draft=state.drafts.find(d=>d.title===title&&draftBrand(d)===state.brand);
  if(title!==state.articleTitle||!state.articleHtml||(draft&&draft.html&&state.articleHtml!==draft.html)){
   state.articleTitle=title;
   state.articleHtml=(draft&&draft.html)||defaultArticle(title);
   if(draft&&draft.pillar)state.articlePillar=draft.pillar;
   if(draft&&draft.brief)state.articleBrief=draft.brief;
  }
  closeModal();go('/app/writer');if(currentRoute==='app/writer')rerender();
 },
 'save-article':()=>{saveArticle();toast('Seu rascunho foi salvo neste navegador.');},
 'delete-article':()=>{
  const title=state.articleTitle||($('#article-content h1')&&$('#article-content h1').innerText)||'este artigo';
  modal('Excluir este artigo?','<p>Isso remove <strong>'+esc(title)+'</strong> dos rascunhos deste workspace neste navegador. A exclusão não pode ser desfeita aqui.</p><div class="modal-note">Se o artigo já existir no site, a remoção no CMS continua sendo feita fora do Keep.</div>',btn('Manter artigo','close-modal','secondary','')+btn('Excluir artigo','confirm-delete-article','','trash'));
 },
 'confirm-delete-article':()=>{
  const title=state.articleTitle||'';
  if(title)state.drafts=state.drafts.filter(function(d){return !(d.title===title&&draftBrand(d)===state.brand);});
  const bag=ensureWorkspaceBag(state.brand);
  if(bag.keepCatalog)bag.keepCatalog=bag.keepCatalog.filter(function(a){return a.title!==title;});
  if(bag.articleQueue)bag.articleQueue=bag.articleQueue.filter(function(q){return q.title!==title;});
  state.articleTitle='';
  state.articleHtml='';
  state.articleBrief=null;
  persist();
  closeModal();
  go('/app/articles');
  toast(title?'Artigo excluído · '+title:'Artigo excluído.');
 },
 'article-preview':()=>{
  const editor=$('#article-content');
  if(editor)state.articleHtml=editor.innerHTML;
  const content=writerPreviewHtml();
  const branded=/\bkeep-brand-article\b/.test(content);
  modal('Seu artigo, com espaço para respirar.','<div class="editor-content writer-preview-surface'+(branded?' has-brand-article':'')+'">'+content+'</div>',btn('Voltar à edição','close-modal','',''),true,'Prévia do rascunho · como o leitor vê');
 },
 'format':el=>{
  const fmt=el.dataset.format;
  const ed=$('#article-content');
  if(ed)ed.focus();
  if(fmt==='h2'||fmt==='h3'||fmt==='blockquote')document.execCommand('formatBlock',false,fmt);
  else document.execCommand(fmt,false,null);
  state.articleHtml=ed?ed.innerHTML:state.articleHtml;
  const save=$('#save-state');if(save)save.innerHTML=icon('clock',12)+' Modificações por salvar';
  refreshWriterStats();
 },
 'writer-link':()=>{const s=window.getSelection();if(s.rangeCount)selectedRange=s.getRangeAt(0).cloneRange();modal('Um caminho para continuar.','<form id="insert-link-form"><label class="field"><span>Texto do link</span><input name="text" value="'+esc(s.toString())+'" placeholder="Conheça uma solução relacionada" required></label><label class="field"><span>Endereço</span><input name="url" type="url" placeholder="https://seusite.com.br/solucoes" required></label><button class="btn wide" type="submit">Inserir link '+icon('link',14)+'</button></form>');},
 'writer-media':()=>{pickingGallery=false;modal('Uma imagem também ajuda a explicar.',mediaResults(true),'',true,'Escolha um dos arquivos de demonstração.');$$('.modal .media-card').forEach(el=>el.dataset.action='insert-writer-media');},
 'insert-writer-media':el=>{const m=brandMediaLibrary().find(x=>x.id===el.dataset.id);closeModal();const ed=$('#article-content');if(ed){const block=document.createElement('div');block.contentEditable='false';block.style.cssText='margin:20px 0;padding:20px;border-radius:8px;background:'+m.color+';text-align:center';if(m.src){const im=document.createElement('img');im.src=m.src;im.alt=m.name;im.style.cssText='max-height:220px;max-width:100%;margin:auto';block.append(im);}else block.innerHTML=icon(m.icon,60);ed.append(block);state.articleHtml=ed.innerHTML;refreshWriterStats();toast('Imagem adicionada ao rascunho.');}},
 'schedule':el=>{
  const title=(el&&el.dataset&&el.dataset.title)||state.articleTitle||'';
  modal('Uma boa ideia também tem hora.','<form id="schedule-form"><input type="hidden" name="title" value="'+esc(title)+'"><div class="form-grid"><label class="field"><span>Dia de publicação</span><input name="date" type="date" min="2026-11-11" value="2026-11-11" required></label><label class="field"><span>Horário de Brasília</span><input name="time" type="time" value="09:00" required></label></div><div class="modal-note">Altere o agendamento deste artigo. Nenhuma publicação real será enviada neste protótipo.</div><button type="submit" class="btn wide" style="margin-top:20px">Salvar agendamento '+icon('calendar',14)+'</button></form>','',false,title?('Agendar · '+title):'Agendar publicação');
 },
 'pause-creating':el=>{
  if(el)el.classList.add('is-paused');
  const id=el&&el.dataset&&el.dataset.id;
  const title=el&&el.dataset&&el.dataset.title;
  const alreadyPaused=el&&el.dataset&&el.dataset.paused==='1';
  const bag=ensureWorkspaceBag(state.brand);
  let item=null;
  if(id)item=(bag.articleQueue||[]).find(function(q){return q.id===id;});
  if(!item&&title)item=(bag.articleQueue||[]).find(function(q){return (q.phase==='writing'||q.phase==='paused')&&String(q.title||'')===String(title);});
  if(!item&&!title)item=(bag.articleQueue||[]).find(function(q){return q.phase==='writing'||q.phase==='paused';});
  if(item){
   if(alreadyPaused||item.phase==='paused'||item.paused){
    item.phase='writing';
    item.paused=false;
    item.startedAt=Date.now();
    item.words=Math.max(item.words||0,Math.floor((item.wordsTarget||700)*0.08));
    item.score=Math.max(item.score||0,12);
    bag.articleQueue.forEach(function(q){if(q!==item&&q.phase==='writing'){q.phase='planned';q.paused=false;q.words=0;q.links=0;q.score=0;q.startedAt=null;}});
    ensureActiveWriter(bag);
    persist();
    rerender();
    toast('Criação retomada · '+item.title);
    return;
   }
   item.phase='paused';
   item.paused=true;
   item.words=0;item.links=0;item.score=0;item.startedAt=null;
   ensureActiveWriter(bag);
   persist();
   rerender();
   toast('Criação pausada · '+item.title);
   return;
  }
  if(title){
   const draft=state.drafts.find(function(d){return d.title===title&&draftBrand(d)===state.brand;});
   if(alreadyPaused||(draft&&draft.paused)){
    if(draft){draft.status='Criando';draft.paused=false;draft.date='Keep Ligado';}
    persist();
    rerender();
    toast('Criação retomada · '+title);
    return;
   }
   if(draft){draft.status='Criando';draft.paused=true;draft.date='Pausado';}
   else state.drafts.unshift({title:title,status:'Criando',paused:true,date:'Pausado',pillar:'Assunto',icon:'spark',type:'v4',brand:state.brand,html:defaultArticle(title)});
   persist();
   rerender();
   toast('Criação pausada · '+title);
   return;
  }
  toast('Nenhum artigo em criação para pausar.');
 },
 'publish-article':()=>modal('A última palavra é sua.','<p>Revise o conteúdo, os links e as fontes antes de enviar ao site da marca via Publish Bridge.</p>'+['As informações foram conferidas.','O texto tem a voz da marca.','As imagens e referências fazem sentido.'].map(t=>'<div class="check-item">'+icon('checkcircle',14)+t+'</div>').join('')+'<div class="modal-note">O envio usa o endpoint e a chave configurados em Conexões · Publish Bridge.</div>',btn('Continuar revisando','close-modal','secondary','')+btn('Enviar ao site','confirm-publish','','check')),
 'confirm-publish':async el=>{const config=window.KeepConnectors&&window.KeepConnectors.getConfig?window.KeepConnectors.getConfig(state.brand):null;if(!config||config.status!=='connected'){closeModal();go('/app/integrations');toast('Conecte o Publish Bridge e teste a conexão antes de enviar.');return;}if(el){el.disabled=true;el.textContent='Enviando...';}const result=await window.KeepConnectors.publish(state.brand,buildKeepPublishPayload());if(!result.ok){if(el){el.disabled=false;el.textContent='Tentar novamente';}toast(result.error||'Não foi possível publicar no site.');return;}const published=config.mode==='publish';saveArticle(published?'Publicado':'Rascunho enviado',published?(result.url||'Publicado no site'):'Rascunho enviado ao site');closeModal();go('/app/articles');toast(published?(result.url?'Publicado: '+result.url:'Publicação concluída.'):'Rascunho enviado ao site.');},
 'upload-cover':el=>{const slot=(el&&el.dataset&&el.dataset.slot)||'desktop';const input=$('#hub-cover-upload-'+slot);if(!input){toast('Abra a Home Blog para enviar o banner.');return;}input.click();},
 'ai-cover':el=>{
  const slot=(el&&el.dataset&&el.dataset.slot)||'desktop';
  const svg=hubAiCoverSvg(slot);
  const media=pushGeneratedMedia({
   name:(slot==='mobile'?'Banner mobile':'Banner desktop')+' · '+(state.page&&state.page.title||state.brand),
   src:svg,
   size:slot==='mobile'?'1080×1350 · gerado':'1600×900 · gerado',
   date:'Home Blog · '+state.brand,
   source:'hub',
   articleTitle:(state.page&&state.page.title)||'',
   color:'#eef1ff'
  });
  setHubCover(slot,svg,media&&media.id);
  syncHubCoverUi();
  persist();
  toast((slot==='mobile'?'Banner mobile':'Banner desktop')+' gerado e salvo na Mídia.');
 },
 'hub-accent':el=>{const value=el.dataset.value;state.page.accentColor=value;const input=$('#cms-accent');if(input)input.value=value;const site=$('#cms-site');if(site)site.style.setProperty('--hub-accent',value);$$('.hub-swatch').forEach(s=>s.classList.toggle('is-active',(s.dataset.value||'').toUpperCase()===String(value).toUpperCase()));persist();},
 'hub-category':el=>{state.page.hubCategory=el.dataset.value;$$('.hub-cat').forEach(c=>c.classList.toggle('is-active',c.dataset.value===el.dataset.value));const cards=$('#hub-cards');if(cards)cards.innerHTML=articlesHomeCards();},
 'save-page':()=>{state.page=Object.assign({},state.page,{_workspace:state.brand,_kind:'articles-home'});persist();toast('Home dos artigos de '+state.brand+' salva neste navegador.');},
 'cms-device':el=>{state.cmsDevice=el.dataset.value;const site=$('#cms-site');if(site)site.classList.toggle('mobile',state.cmsDevice==='mobile');$$('[data-action="cms-device"]').forEach(b=>{const on=b===el||b.dataset.value===state.cmsDevice;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false');});syncHubCoverUi();stashWorkspace(state.brand);},
 'choose-gallery':el=>{pickingGallery=true;pickingCoverSlot=(el&&el.dataset&&el.dataset.slot)||'desktop';const measure=pickingCoverSlot==='mobile'?'Mobile · 1080×1350 (4:5)':'Desktop · 1600×900 (16:9)';modal('Escolha o banner '+(pickingCoverSlot==='mobile'?'mobile':'desktop')+'.',mediaResults(true)+'<div class="cover-size-note modal-size-note"><strong>Medida recomendada</strong><span>'+measure+'</span><span>Até 1,5 MB · JPG, PNG ou WebP</span></div>','',true,'Escolha um arquivo da biblioteca para este banner.');},
 'pick-media':el=>{const m=brandMediaLibrary().find(x=>x.id===el.dataset.id);closeModal();if(!m)return;const slot=pickingCoverSlot||'desktop';setHubCover(slot,m.src||'',idForMedia(m));syncHubCoverUi();persist();toast((slot==='mobile'?'Banner mobile':'Banner desktop')+' atualizado.');},
 'media-filter':el=>{const v=el.dataset.value;if(v==='Vídeos'||v==='Documentos'){toast('Por enquanto a Mídia do Keep é só imagens.');return;}state.mediaFilter=v||'Imagens';rerender();},
 'upload-media':()=>{$('#media-upload')?.click();},
 'media-detail':el=>mediaModal(el.dataset.id),
 'download-media':el=>downloadMediaAsset(el.dataset.id),
 'use-media':el=>{const id=el.dataset.id;closeModal();pickingCoverSlot='desktop';go('/app/editor');setTimeout(()=>actions['pick-media']({dataset:{id}}),50);},
 'new-workspace':()=>{closeModal();if(window.KeepOnboarding&&window.KeepOnboarding.openWizard)window.KeepOnboarding.openWizard();else toast('Módulo de onboarding não carregou.');},
 'keep-connector':()=>modal('Publish Bridge','<p class="keep-bridge-intro">Três passos: tipo de receptor, preparação no site, depois endpoint e chave. Continuar leva você até Conectar.</p>'+(window.KeepConnectors&&window.KeepConnectors.renderSetup?window.KeepConnectors.renderSetup(state.brand):'<p>Módulo de conexão não carregou.</p>'),'',true,'Do Keep ao site da marca, com o mesmo contrato.'),
 'connect':el=>connectModal(el.dataset.name),
 'disconnect':el=>{state.connections[el.dataset.name]=false;persist();closeModal();rerender();toast(el.dataset.name+' desconectado deste workspace.');},
 'plans':plansModal,
 'toggle-notify':el=>{state.notify[el.dataset.id]=!state.notify[el.dataset.id];el.classList.toggle('on',state.notify[el.dataset.id]);el.setAttribute('aria-checked',String(state.notify[el.dataset.id]));},
 'save-settings':()=>{state.profile=$('#settings-name').value.trim()||'Matheus';setWorkspaceSiteName(state.brand,$('#settings-workspace').value.trim()||state.brand);persist();rerender();toast('Preferências de '+state.brand+' salvas neste navegador.');},
 'pick-template':el=>{const id=el.dataset.id;const input=$('#settings-template-id');if(input)input.value=id;$$('.template-pick').forEach(function(card){const on=card.dataset.id===id;card.classList.toggle('is-active',on);card.setAttribute('aria-selected',on?'true':'false');const title=card.querySelector('.template-pick-body strong');if(title){const inline=title.querySelector('.template-pick-inline');if(on&&!inline){const em=document.createElement('em');em.className='template-pick-inline';em.textContent='Ativo';title.appendChild(document.createTextNode(' '));title.appendChild(em);}if(!on&&inline)inline.remove();}const badge=card.querySelector('.template-pick-badge');if(badge)badge.remove();});},
 'preview-template':el=>previewTemplateModal(el.dataset.id,el.dataset.from||state.templatePreviewFrom||'brand-heart'),
 'articles-templates':()=>articlesTemplatesModal(),
 'pick-articles-template':el=>{
  const id=el.dataset.id;
  if(window.KeepBrand&&window.KeepBrand.saveHeart){
   const current=window.KeepBrand.getHeart(state.brand);
   window.KeepBrand.saveHeart(state.brand,Object.assign({},current,{templateId:id}));
  }
  articlesTemplatesModal();
  toast('Template '+id+' ativo para '+state.brand+'.');
 },
 'back-brand-heart':()=>{if(state.returnToNewArticle){brandHeartModal({fromArticle:true});return;}workspaceSettingsModal();},
 'use-template':el=>{
  const id=el.dataset.id;
  if(window.KeepBrand&&window.KeepBrand.saveHeart){
   const current=window.KeepBrand.getHeart(state.brand);
   window.KeepBrand.saveHeart(state.brand,Object.assign({},current,{templateId:id}));
  }
  if(state.templatePreviewFrom==='articles'){articlesTemplatesModal();toast('Template '+id+' ativo para '+state.brand+'.');return;}
  if(state.returnToNewArticle){brandHeartModal({fromArticle:true});toast('Template '+id+' selecionado. Salve o Brand Heart se mudar mais campos.');return;}
  workspaceSettingsModal();
  toast('Template '+id+' selecionado. Salve o Brand Heart se mudar mais campos.');
 },
 'configure-image-style':()=>{
  const form=$('#new-article-form');
  if(form){
   const data=new FormData(form);
   state.resumeNewArticle={
    topic:String(data.get('topic')||''),
    keyword:String(data.get('keyword')||''),
    intent:String(data.get('intent')||''),
    tone:String(data.get('tone')||''),
    lang:String(data.get('lang')||''),
    pdfName:String(data.get('pdfName')||''),
    pdfData:String(data.get('pdfData')||'')
   };
  }
  brandHeartModal({fromArticle:true});
  toast('Configure o prompt de imagem no Brand Heart.');
 },
 'resume-new-article':()=>{state.returnToNewArticle=false;newArticleModal();},
 'pick-article-pdf':()=>$('#new-article-pdf')?.click(),
 'clear-article-pdf':()=>replaceArticlePdfAttach('',''),
 'pick-author-photo':()=>$('#settings-author-file')?.click(),
 'pick-style-ref':()=>$('#settings-style-file')?.click(),
 'clear-attach':el=>{const target=el.dataset.target;if(target==='authorPhoto'){const input=$('#settings-author-photo');if(input)input.value='';}if(target==='styleRef'){const input=$('#settings-style-ref');if(input)input.value='';}if(target==='brandImage'){const input=$('#settings-brand-image');if(input)input.value='';setWorkspaceBrandImage(state.brand,'');persist();}if(window.KeepBrand&&window.KeepBrand.saveHeart&&(target==='authorPhoto'||target==='styleRef')){const current=window.KeepBrand.getHeart(state.brand);const next=Object.assign({},current,{voice:Object.assign({},current.voice),imagery:Object.assign({},current.imagery)});if(target==='authorPhoto')next.voice.authorPhoto='';if(target==='styleRef')next.imagery.styleRef='';window.KeepBrand.saveHeart(state.brand,next);}if(document.getElementById('workspace-settings-form'))workspaceSettingsModal();else if(document.querySelector('.brand-heart-block')||state.returnToNewArticle)brandHeartModal({fromArticle:!!state.returnToNewArticle});else rerender();toast('Anexo removido.');},
 'ai-author':()=>{const presets={Avalon:{name:'Ana Avalon',tone:'clara, operador, sem hype'},Adfert:{name:'Equipe Técnica Adfert',tone:'direto, técnico'},Intrivia:{name:'Time Intrivia',tone:'próximo do campo'}};const pick=presets[state.brand]||{name:'Autor '+state.brand,tone:'claro e útil'};if(window.KeepBrand&&window.KeepBrand.saveHeart){const current=window.KeepBrand.getHeart(state.brand);const initials=String(pick.name).replace(/[^A-Za-zÀ-ÿ]/g,' ').trim().split(/\s+/).slice(0,2).map(p=>p[0]||'').join('').toUpperCase()||'KE';const svg='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><rect width="240" height="240" fill="#221C7A"/><text x="120" y="132" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="64" font-weight="700">'+initials+'</text></svg>');window.KeepBrand.saveHeart(state.brand,{voice:Object.assign({},current.voice,{authorName:pick.name,authorPhoto:svg,tone:current.voice.tone||pick.tone}),imagery:current.imagery,templateId:current.templateId});}rerender();toast('Autor de demonstração criado para '+state.brand+'. Revise nome e foto.');},
 'search':commandModal,
 'notifications':()=>{
  let list=(state.notifications&&state.notifications.length)?state.notifications:defaultNotifications();
  list=list.filter(function(n){const t=n.type||(n.context&&n.context.kind)||'';return t==='radar'||t==='keep'||t==='keep-hint'||!t;}).slice(0,20);
  if(!state.notifications||!state.notifications.length){state.notifications=list.slice();persist();}
  const items=list.map(function(n,i){
   const keep=n.type==='keep'||(n.context&&String(n.context.kind||'').indexOf('keep')===0);
   const tone=keep?'keep':'radar';
   const ico=n.icon||(keep?'spark':'radar');
   const source=keep?'Keep Ligado':'Radar';
   return '<button type="button" class="notification-card notification-card--'+tone+'" data-action="open-notification" data-index="'+i+'">'+
    '<span class="notification-card-ico" aria-hidden="true">'+icon(ico,17)+'</span>'+
    '<span class="notification-card-body">'+
     '<span class="notification-card-top"><strong>'+esc(n.title||'')+'</strong><em>'+esc(n.when||'agora')+'</em></span>'+
     '<span class="notification-card-text">'+esc(n.text||'')+'</span>'+
     '<span class="notification-card-meta"><i class="notification-dot notification-dot--'+tone+'"></i>'+esc(source)+'</span>'+
    '</span>'+
    '<span class="notification-card-go" aria-hidden="true">'+icon('chevron',16)+'</span>'+
   '</button>';
  }).join('');
  const body=items
   ?('<div class="notification-feed" data-notifications-modal="1"><div class="notification-feed-head"><span>Sinais do workspace</span><strong>'+list.length+' '+(list.length===1?'atualização':'atualizações')+'</strong></div><div class="notification-feed-list">'+items+'</div></div>')
   :('<div class="notification-feed notification-feed--empty" data-notifications-modal="1"><div class="notification-empty">'+icon('bell',22)+'<strong>Tudo em dia</strong><p>Quando o Radar ou o Keep Ligado tiverem novidade, ela aparece aqui.</p></div></div>');
  modal('Notificações',body,btn('Marcar tudo como visto','read-notifications','secondary','check'),false,'Radar · Keep Ligado');
 },
 'open-notification':el=>{
  let list=(state.notifications&&state.notifications.length)?state.notifications:defaultNotifications();
  list=list.filter(function(n){const t=n.type||(n.context&&n.context.kind)||'';return t==='radar'||t==='keep'||t==='keep-hint'||!t;}).slice(0,20);
  const n=list[Number(el.dataset.index)];
  if(!n)return;
  state.notificationsUnread=false;persist();refreshNotificationBell();
  notificationContextModal(n);
 },
 'read-notifications':()=>{closeModal();state.notificationsUnread=false;persist();refreshNotificationBell();toast('Você está em dia com as notificações.');},
 'go-radar':()=>{closeModal();go('/app/radar');},
 'go-articles':()=>{closeModal();go('/app/articles');},
 'toggle-keep-ligado':()=>{
  const bag=ensureWorkspaceBag(state.brand);
  bag.keepLigado=!bag.keepLigado;
  persist();
  if(bag.keepLigado){
   seedKeepQueue(true);
   ensureKeepQueueLoop();
   state.articleFilter='Na fila';
   pushNotification({type:'keep',icon:'spark',title:'Keep Ligado.',text:'Criando a partir do Radar e das Buscas para '+state.brand+'.',when:'agora',context:{kind:'keep-hint',brand:state.brand}});
   toast('Keep ligado · criando sozinho no ritmo do plano.');
  }else{
   if(keepQueueTimer){clearInterval(keepQueueTimer);keepQueueTimer=null;}
   toast('Keep desligado · a fila pausa.');
  }
  rerender();
 },
 'open-queue':el=>{
  const item=articleQueueFor(state.brand).find(function(q){return q.id===el.dataset.id;});
  if(!item)return;
  const writing=item.phase==='writing';
  modal('Na fila · '+esc(item.source||'Keep'),
   pill(item.source||'Radar')+pill(item.pillar||'Assunto')+pill(writing?'Escrevendo':'Planejado')+'<h3 style="font-size:21px;line-height:1.35">'+esc(item.title)+'</h3><p>'+(writing?'Rodando a skill de redação do Keep: Brand Heart, template da marca, prova e GIF alinhado ao tema.':'Pauta já planejada na fila. O corpo só começa quando chegar a vez — um artigo por vez.')+'</p><div class="info-rows"><div class="info-row"><span>Palavras</span><strong>'+(writing?item.words+' / '+item.wordsTarget:'—')+'</strong></div><div class="info-row"><span>Links úteis</span><strong>'+(writing?item.links+' / '+item.linksTarget:'—')+'</strong></div><div class="info-row"><span>Qualidade</span><strong>'+(writing?item.score+' / 100':'—')+'</strong></div><div class="info-row"><span>Visual</span><strong>GIF Giphy · '+esc(item.pillar||'Assunto')+'</strong></div></div><div class="modal-note">Vários artigos podem ficar planejados. Só um escreve o corpo por vez; ao terminar, sobe o próximo.</div>',
   btn('Fechar','close-modal','secondary','')+btn('Ver fila','close-modal','',''));
  state.articleFilter='Na fila';
 },
 'onboard-back':()=>{state.onboardStep=1;rerender();},
 'user-menu':()=>userMenuModal(),
 'go-plan':()=>{closeModal();go('/app/plan');},
 'toggle-billing':()=>{state.billingCycle=state.billingCycle==='year'?'month':'year';persist();rerender();},
 'subscribe-os':()=>{state.plan='os';if(state.credits<KEEP_PRICING.os.credits)state.credits=KEEP_PRICING.os.credits;persist();rerender();toast('Keep OS ativado neste protótipo. Nenhuma cobrança real.');},
 'buy-pack':el=>{const pack=KEEP_PRICING.packs.find(p=>p.id===el.dataset.pack);if(!pack)return;state.credits=(Number(state.credits)||0)+pack.credits;persist();rerender();toast('+'+pack.credits+' créditos · '+pack.name+' (simulado · € '+packPrice(pack)+').');},
 'go-integrations':()=>{closeModal();go('/app/integrations');},
 'connection-help':el=>{
  const id=String(el.dataset.video||'').trim();
  if(!id)return;
  const title=String(el.dataset.title||'Ajuda de conexão');
  const src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?rel=0&modestbranding=1&playsinline=1';
  modal(esc(title),
   '<div class="keep-video-player"><iframe src="'+src+'" title="'+esc(title)+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="keep-video-note">Tutorial dentro do Keep. Conecte a conta depois de assistir.</p>',
   btn('Fechar','close-modal','secondary',''),
   true,
   'Vídeo · conexão do workspace');
 },
 'refer-earn':()=>referEarnModal(),
 'copy-refer':()=>{const input=$('.modal input[readonly]');const text=(input&&input.value)||'https://keep.so/r/demo';if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(()=>toast('Link copiado.')).catch(()=>toast('Link: '+text));}else{if(input)input.select();toast('Link: '+text);}},
 'account-settings':()=>accountSettingsModal(),
 'workspace-settings':el=>{
  const next=el&&el.dataset&&el.dataset.value?clampBrand(el.dataset.value):state.brand;
  if(next&&next!==state.brand){
   if(!isWorkspaceActive(next)){toast('Ative este workspace antes de configurar.');return;}
   stashWorkspace(state.brand);
   state.brand=next;
   applyWorkspaceBag(next);
   if(!state.articleTitle&&!state.articleHtml)resetArticleForBrand(next);
   syncWorkspace();
   persist();
   rerender();
  }
  workspaceSettingsModal();
 },
 'pick-brand-image':()=>$('#settings-brand-file')?.click(),
 'sign-out':()=>{closeModal();window.KeepAuth.signOut();}
};
document.addEventListener('click',async e=>{
 armNotificationAudio();
 const bridgeBack=e.target.closest('[data-keep-bridge-back]');
 if(bridgeBack){
  e.preventDefault();
  const form=bridgeBack.closest('[data-keep-connector-form]');
  if(!form||!window.KeepConnectors)return;
  const step=Number(form.getAttribute('data-bridge-step')||'1');
  window.KeepConnectors.setWizardStep(form,Math.max(1,step-1));
  return;
 }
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
 if(el.closest('#article-content')){
  state.articleHtml=$('#article-content').innerHTML;
  state.articleTitle=$('#article-content h1')?.innerText||state.articleTitle;
  $('#save-state').innerHTML=icon('clock',12)+' Modificações por salvar';
  const stats=analyzeArticleHtml(state.articleHtml);
  const wc=$('#word-count');if(wc)wc.textContent=stats.words+' palavras';
  refreshWriterStats();
 }
});
['dragenter','dragover','dragleave','drop'].forEach(function(type){
 document.addEventListener(type,function(e){
  const zone=e.target.closest&&e.target.closest('[data-article-pdf-attach]');
  if(!zone)return;
  e.preventDefault();
  e.stopPropagation();
  if(type==='dragleave'){zone.classList.remove('is-drag');return;}
  if(type==='drop'){
   zone.classList.remove('is-drag');
   applyArticlePdfFile(e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0]);
   return;
  }
  zone.classList.add('is-drag');
 });
});
document.addEventListener('change',e=>{
 if(e.target.matches&&e.target.matches('[data-keep-bridge-stack]')){const form=e.target.closest('[data-keep-connector-form]');if(form&&window.KeepConnectors&&window.KeepConnectors.syncGuide)window.KeepConnectors.syncGuide(form);}
 if(e.target.id==='new-article-pdf'){
  applyArticlePdfFile(e.target.files&&e.target.files[0]);
  e.target.value='';
  return;
 }
 if(e.target.id==='cms-accent'){state.page.accentColor=e.target.value;const site=$('#cms-site');if(site)site.style.setProperty('--hub-accent',e.target.value);$$('.hub-swatch').forEach(s=>s.classList.toggle('is-active',(s.dataset.value||'').toLowerCase()===String(e.target.value).toLowerCase()));persist();}
 if((e.target.id==='hub-cover-upload-desktop'||e.target.id==='hub-cover-upload-mobile')&&e.target.files&&e.target.files[0]){
  const slot=e.target.dataset.slot||(e.target.id.endsWith('mobile')?'mobile':'desktop');
  const file=e.target.files[0];
  if(!file.type.startsWith('image/')){toast('Envie uma imagem (JPG, PNG ou WebP).');return;}
  if(file.size>1800000){toast('Use uma imagem de até 1,5 MB.');return;}
  const reader=new FileReader();
  reader.onload=()=>{const dataUrl=String(reader.result||'');const item={id:'cover-'+slot+'-'+Date.now(),name:file.name,kind:'Imagens',size:file.size>1048576?(file.size/1048576).toFixed(1)+' MB':Math.round(file.size/1024)+' KB',date:slot==='mobile'?'Banner mobile':'Banner desktop',src:dataUrl,color:'#f0f2fc',icon:'image'};state.media.unshift(item);setHubCover(slot,dataUrl,item.id);syncHubCoverUi();persist();toast((slot==='mobile'?'Banner mobile':'Banner desktop')+' enviado.');};
  reader.onerror=()=>toast('Não foi possível ler a imagem.');
  reader.readAsDataURL(file);
  e.target.value='';
  return;
 }
 if(e.target.id==='radar-lang')refreshResults('#radar-results',radarResults);
 if(e.target.id==='media-upload'){
  let added=0;
  Array.from(e.target.files||[]).forEach(function(f,i){
   if(!String(f.type||'').startsWith('image/')){toast('Neste módulo só entram imagens.');return;}
   state.media.push({id:'local-'+Date.now()+'-'+i,name:f.name,kind:'Imagens',size:f.size>1048576?(f.size/1048576).toFixed(1)+' MB':Math.round(f.size/1024)+' KB',date:'Adicionado nesta sessão',src:URL.createObjectURL(f),color:'#f0f2fc',icon:'image'});
   added++;
  });
  state.mediaFilter='Imagens';
  e.target.value='';
  refreshResults('#media-results',mediaResults);
  if(added)toast(added===1?'Imagem adicionada à biblioteca.':added+' imagens adicionadas à biblioteca.');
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
   if(status)status.textContent='Conectando…';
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
  const heartForm=document.getElementById('brand-heart-form');
  if(heartForm)saveBrandHeartFromForm(heartForm);
  persist();closeModal();rerender();toast('Workspace '+state.brand+' atualizado.');
  return;
 }
 if(form.id==='brand-heart-form'){
  if(saveBrandHeartFromForm(form)){
   toast('Brand Heart salvo para '+state.brand+'.');
   if(state.returnToNewArticle){
    state.returnToNewArticle=false;
    newArticleModal();
    return;
   }
   const stay=!!document.getElementById('workspace-settings-form');
   if(stay){workspaceSettingsModal();}
   else{closeModal();}
  }
  return;
 }
 if(form.id==='login-form'){const mode=e.submitter&&e.submitter.dataset.mode||'sign-in';const button=e.submitter;if(button)button.disabled=true;window.KeepAuth.sign(mode,{email:String(data.get('email')||'').trim(),password:String(data.get('password')||'')}).then(result=>{if(button)button.disabled=false;if(!result)return;if(result.error){toast(result.error);return;}if(result.confirm){state.authNotice=result.confirm;rerender();return;}go('/app/overview');});return;}
 if(form.id==='lead-form'){const button=form.querySelector('button');if(button)button.disabled=true;window.KeepAuth.saveLead({name:String(data.get('name')||'').trim(),email:String(data.get('email')||'').trim(),site:String(data.get('site')||'').trim()}).then(result=>{if(button)button.disabled=false;if(result&&result.error){toast(result.error);return;}form.reset();toast('Recebemos seu contato. Em breve a gente fala com você.');});return;}
 if(form.id==='onboard-site'){state.onboardBrand=String(data.get('brand')).trim();state.onboardDomain=String(data.get('domain')).trim();state.onboardStep=2;rerender();}
 if(form.id==='onboard-goal'){go('/app/'+data.get('goal'));toast('Vamos começar por aqui. Os exemplos estão no workspace '+state.brand+'.');}
 if(form.id==='add-pillar-form'){
  if(!addRadarPillar(String(data.get('name')||'')))return;
  closeModal();
  rerender();
  toast('Assunto acrescentado ao Radar de '+state.brand+'.');
  return;
 }
 if(form.id==='new-article-form'){
  const title=String(data.get('topic')||'').trim();if(!title){toast('Informe o título do artigo.');return;}
  const keywords=String(data.get('keyword')||'').trim();
  const intent=String(data.get('intent')||'').trim();
  const tone=String(data.get('tone')||'').trim();
  const pdfName=String(data.get('pdfName')||'').trim();
  const pdfData=String(data.get('pdfData')||'').trim();
  if(!intent){toast('Descreva o intuito do artigo em poucas linhas.');return;}
  if(!brandImageStyleReady()){toast('Configure o estilo de imagem no Brand Heart antes de criar.');return;}
  state.articleLang=primaryLanguage(String(data.get('lang')||''))||primaryLanguage((currentWorkspace().brandData&&currentWorkspace().brandData.langs)||'pt-BR');
  state.articlePillar=state.articlePillar||((pillars[0]&&pillars[0].name)||'Conteúdo editorial');
  state.articleBrief={title,keywords,intent,prompt:intent,tone,lang:state.articleLang,brand:state.brand,pdfName,pdfData:pdfData?('[pdf:'+pdfName+']'):'',fromManual:true,updatedAt:Date.now()};
  state.articleTitle=title;
  let html=state.drafts.find(d=>d.title===title&&draftBrand(d)===state.brand)?.html||defaultArticle(title);
  const mediaPack=registerArticleGeneratedMedia({title:title,pillar:state.articlePillar,source:'Criar Artigo com IA'});
  html=injectArticleCover(html,mediaPack.cover,title);
  html=injectThemeGif(html,{title:title,pillar:state.articlePillar,source:'Criar Artigo com IA'});
  state.articleHtml=html;
  modal('Uma boa ideia está tomando forma.','<div class="generation-state"><img src="' + KEEP_ASSET_URLS["assets/keep-mascot.png"] + '" alt=""><h3>Organizando o ponto de partida.</h3><p>Título, palavras-chave, intuito, tom e imagens entrando no brief.</p><div class="progress-track"><i></i></div><p class="fine-print">Criando Artigo com IA · '+esc(state.brand)+'.</p></div>');
  generationTimer=setTimeout(()=>{
   generationTimer=null;
   persist();
   closeModal();
   go('/app/writer');
   if(currentRoute==='app/writer')rerender();
   toast('Rascunho pronto. Imagens geradas também foram para a Mídia.');
  },2400);
 }
 if(form.id==='insert-link-form'){
  const text=String(data.get('text')),url=String(data.get('url'));if(!/^https?:\/\//i.test(url)){toast('Use um endereço iniciado por https://.');return;}
  closeModal();const editor=$('#article-content');editor.focus();if(selectedRange&&editor.contains(selectedRange.commonAncestorContainer)){const selection=window.getSelection();selection.removeAllRanges();selection.addRange(selectedRange);document.execCommand('insertHTML',false,'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(text)+'</a>');}else{const p=document.createElement('p');const a=document.createElement('a');a.href=url;a.textContent=text;a.target='_blank';a.rel='noopener noreferrer';p.append(a);editor.append(p);}state.articleHtml=editor.innerHTML;
 }
 if(form.id==='schedule-form'){
  const when=String(data.get('date')).split('-').reverse().join('/')+' às '+data.get('time');
  const title=String(data.get('title')||state.articleTitle||'').trim();
  if(title){
   const draft=state.drafts.find(function(d){return d.title===title&&draftBrand(d)===state.brand;});
   if(draft){draft.status='Agendado';draft.date=when;persist();}
   else{state.articleTitle=title;saveArticle('Agendado',when);}
  }else saveArticle('Agendado',when);
  closeModal();
  go('/app/articles');
  toast('Agendamento atualizado.');
 }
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

function runKeepHarvest(opts){
 opts=opts||{};
 const brand=opts.brand||state.brand;
 const record=customWorkspaceRecords()[brand]||{};
 const domain=opts.domain||record.domain||(workspaceOf(brand).brandData&&workspaceOf(brand).brandData.domain)||'';
 if(!domain){toast('Informe o domínio do site para atualizar o Radar.');return Promise.resolve(null);}
 if(!window.KeepHarvest||!window.KeepHarvest.run){toast('Não foi possível ler o site agora. Recarregue e tente de novo.');return Promise.resolve(null);}
 toast('Lendo '+domain+'…');
 return window.KeepHarvest.run({
  name:brand,
  domain:domain,
  stack:opts.stack||record.stack||'auto',
  langs:opts.langs||record.langs||(workspaceOf(brand).brandData&&workspaceOf(brand).brandData.langs)||'PT-BR',
  limit:opts.limit||60
 }).then(function(result){
  if(!result||!result.radar)throw new Error('A leitura do site não trouxe oportunidades.');
  window.KeepHarvest.applyToCustomWorkspace(brand, result.radar);
  if(window.KeepHarvest.persistRemote){
   window.KeepHarvest.persistRemote(brand, result).then(function(savedRemote){
    if(savedRemote&&savedRemote.ok){/* sync remoto ok */}
   });
  }
  if(typeof saved!=='undefined'){try{Object.assign(saved,savedRead());}catch(e){}}
  syncWorkspace();
  persist();
  rerender();
  toast('Radar atualizado · '+(result.articles_indexed||0)+' URLs lidas · '+brand+'.');
  return result;
 }).catch(function(err){
  const msg=(err&&err.message)||'';
  toast(/Harvest|keep-harvest|supabase|8787/i.test(msg)?'Não foi possível ler o site agora. Tente de novo em instantes.':(msg||'Não foi possível ler o site agora. Tente de novo em instantes.'));
  return null;
 });
}

window.addEventListener('keep:workspace-created',function(ev){
 const d=(ev&&ev.detail)||{};
 if(d.name){state.brand=clampBrand(d.name);syncWorkspace();persist();rerender();toast('Workspace '+d.name+' criado. Lendo o site…');}
});
window.addEventListener('keep:harvest-complete',function(ev){
 const d=(ev&&ev.detail)||{};
 if(!d.name)return;
 if(state.brand===d.name||isCustomWorkspace(d.name)){syncWorkspace();persist();rerender();}
 toast('Leitura de '+d.name+' concluída · Radar pronto.');
});
window.addEventListener('keep:harvest-failed',function(ev){
 const d=(ev&&ev.detail)||{};
 toast('Não foi possível ler o site de '+(d.name||'marca')+' agora. Tente de novo em instantes.');
});
window.KeepRadarBootstrap=bootstrapCustomRadar;
window.KeepPricing=KEEP_PRICING;
window.KeepUI={route,go};
if(window.KeepConsent&&typeof window.KeepConsent.init==='function'){
  try{window.KeepConsent.init();}catch(e){}
}
