# Wire do KeepConnectors em `keep-app.js`

Este arquivo descreve os hooks exatos. Não é necessário alterar `public/keep-connectors.js`.

## 1. Carregar o módulo antes do app

Em `index.html`, imediatamente antes de `/keep-app.js`:

```html
<script src="/keep-connectors.js"></script>
<script src="/keep-app.js"></script>
```

## 2. Preservar extensões de `keep-ui-v1`

O `persist()` atual recria o objeto inteiro e apagaria `connectors` e `lastPublish`. Troque seu corpo por uma gravação que mescla o estado já salvo:

```js
function persist(){
 try{
  const existing=savedRead();
  localStorage.setItem('keep-ui-v1',JSON.stringify(Object.assign({},existing,{
   brand:state.brand,
   plan:state.plan,
   profile:state.profile,
   drafts:state.drafts,
   page:state.page,
   connections:state.connections,
   siteName:state.siteName,
   notify:state.notify,
   articleHtml:state.articleHtml,
   articleTitle:state.articleTitle
  })));
 }catch{
  toast('O navegador não permitiu salvar as alterações nesta sessão.');
 }
}
```

Esse hook é obrigatório para a configuração sobreviver aos outros salvamentos do app.

## 3. Mostrar o conector na tela Conexões

No começo de `integrationsPage()`, leia a configuração do workspace:

```js
const publishConfig=window.KeepConnectors.getConfig(state.brand);
```

Adicione este card antes dos cards atuais:

```js
const publishBridgeCard=
 '<article class="integration-card">'+
  '<div class="integration-head">'+
   '<span class="integration-logo">K</span>'+
   pill(
    publishConfig&&publishConfig.status==='connected'
     ?'Conexão simulada'
     :publishConfig&&publishConfig.status==='error'
      ?'Revisar conexão'
      :'Configuração pendente',
    publishConfig&&publishConfig.status==='connected'?'green':'gray',
    true
   )+
  '</div>'+
  '<h3>Publish Bridge</h3>'+
  '<p>Um contrato para WordPress, HTML estático ou endpoint customizado.</p>'+
  '<div class="integration-bottom">'+
   '<span>'+(publishConfig?publishConfig.stack:'Escolha a stack')+'</span>'+
   btn(
    publishConfig?'Configurar':'Conectar site',
    'keep-connector',
    'secondary small',
    publishConfig?'gear':'link'
   )+
  '</div>'+
 '</article>';
```

Na string retornada pela página, monte a grade com:

```js
'<div class="integration-grid">'+publishBridgeCard+integrations.map(/* código atual */).join('')+'</div>'
```

## 4. Abrir a configuração

Adicione ao objeto `actions`:

```js
'keep-connector':()=>modal(
 'Keep e seu site.',
 window.KeepConnectors.renderSetup(state.brand),
 '',
 false,
 'A mesma publicação para qualquer stack.'
),
```

## 5. Salvar e testar o formulário

Adicione este helper perto de `connectModal()`:

```js
function connectorConfigFromForm(form,status='pending'){
 const data=new FormData(form);
 return {
  stack:String(data.get('stack')||''),
  endpoint:String(data.get('endpoint')||'').trim(),
  siteKey:String(data.get('siteKey')||'').trim(),
  mode:String(data.get('mode')||'draft'),
  status
 };
}
```

No início do listener global de `click`, antes da busca por `[data-action]`, adicione:

```js
const connectorTest=e.target.closest('[data-keep-connector-test]');
if(connectorTest){
 e.preventDefault();
 const form=connectorTest.closest('[data-keep-connector-form]');
 const status=form.querySelector('[data-keep-connector-status]');
 connectorTest.disabled=true;
 status.textContent='Testando a conexão simulada...';
 try{
  window.KeepConnectors.saveConfig(
   state.brand,
   connectorConfigFromForm(form,'pending')
  );
  const result=await window.KeepConnectors.testConnection(state.brand);
  const saved=window.KeepConnectors.getConfig(state.brand);
  form.elements.status.value=saved?saved.status:'error';
  status.textContent=result.message;
 }catch(error){
  status.textContent=error.message;
 }finally{
  connectorTest.disabled=false;
 }
 return;
}
```

Como esse trecho usa `await`, altere o listener para:

```js
document.addEventListener('click',async e=>{
```

No listener global de `submit`, antes dos outros `if`, adicione:

```js
if(form.matches('[data-keep-connector-form]')){
 try{
  window.KeepConnectors.saveConfig(
   state.brand,
   connectorConfigFromForm(form,'pending')
  );
  closeModal();
  rerender();
  toast('Conexão salva neste navegador. Teste quando quiser.');
 }catch(error){
  toast(error.message);
 }
 return;
}
```

## 6. Montar o payload único

Adicione estes helpers perto de `saveArticle()`:

```js
function publishSlug(value){
 return String(value||'artigo')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g,'')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g,'-')
  .replace(/^-+|-+$/g,'')||'artigo';
}

function buildKeepPublishPayload(){
 const editor=$('#article-content');
 const content=editor?editor.innerHTML:state.articleHtml;
 const title=editor?.querySelector('h1')?.innerText||state.articleTitle||'Meu novo artigo';
 const copy=document.createElement('div');
 copy.innerHTML=content;
 const excerpt=(copy.querySelector('p')?.innerText||copy.innerText||'').trim().slice(0,240);
 const config=window.KeepConnectors.getConfig(state.brand);
 const heart=window.KeepBrand&&window.KeepBrand.getHeart
  ?window.KeepBrand.getHeart(state.brand)
  :null;

 return {
  v:1,
  workspace:state.brand,
  slug:publishSlug(title),
  title,
  excerpt:excerpt||title,
  html:'<article>'+content+'</article>',
  templateId:heart&&heart.templateId
   ?heart.templateId
   :(currentWorkspace().hermes?'ebookgpt':'editorial'),
  language:'pt-BR',
  mode:config.mode,
  idempotencyKey:crypto.randomUUID
   ?crypto.randomUUID()
   :Date.now()+'-'+Math.random().toString(16).slice(2)
 };
}
```

O objeto retornado tem somente os campos de `KeepPublishPayload`.

## 7. Ligar o botão Publicar

Mantenha a action `publish-article` como revisão. Troque apenas `confirm-publish`:

```js
'confirm-publish':async el=>{
 const config=window.KeepConnectors.getConfig(state.brand);
 if(!config){
  closeModal();
  go('/app/integrations');
  toast('Configure o Publish Bridge antes de enviar.');
  return;
 }

 el.disabled=true;
 el.textContent='Enviando...';
 const result=await window.KeepConnectors.publish(
  state.brand,
  buildKeepPublishPayload()
 );

 if(!result.ok){
  el.disabled=false;
  el.textContent='Tentar novamente';
  toast(result.error||'Não foi possível simular a publicação.');
  return;
 }

 const published=config.mode==='publish';
 saveArticle(
  published?'Publicado':'Rascunho enviado',
  published?'Publicado na demonstração':'Enviado como rascunho na demonstração'
 );
 closeModal();
 go('/app/articles');
 toast(
  published
   ?'Publicação simulada concluída.'
   :'Rascunho enviado na simulação.'
 );
},
```

O protótipo continua sem rede. `publish()` simula a resposta e grava `lastPublish` em `keep-ui-v1`.
