# Keep onboarding: wire no `keep-app.js`

O módulo não altera o orquestrador. Para ligar o wizard ao painel, faça estes hooks no `keep-app.js`:

1. Carregue `/keep-onboarding.js` antes de `/keep-app.js` no HTML autenticado.

2. Preserve os campos de extensão em `persist()`. Leia o valor atual no momento de salvar e faça merge:

```js
function persist(){
  try{
    const extensions=savedRead();
    localStorage.setItem('keep-ui-v1',JSON.stringify({
      ...extensions,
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
    }));
  }catch{
    toast('O navegador não permitiu salvar as alterações nesta sessão.');
  }
}
```

3. Faça a lista de workspaces incluir os customizados:

```js
function customWorkspaceRecords(){
  return savedRead().customWorkspaces||{};
}
function visibleWorkspaceNames(){
  const builtIns=canSeeAvalon()?['Adfert','Intrivia','Avalon']:['Adfert','Intrivia'];
  return [...builtIns,...Object.keys(customWorkspaceRecords())];
}
```

4. Antes de `currentWorkspace()`, adicione o modelo vazio para marcas novas e use-o como fallback:

```js
function customWorkspace(name){
  const record=customWorkspaceRecords()[name];
  if(!record)return null;
  return {
    brandData:{
      pt:0,total:0,intents:0,links:0,orphans:0,ttfb:0,geo:0,articles:0,
      langs:record.langs,domain:record.domain,structure:0,coverage:0,langScore:0
    },
    pillars:[],opportunities:[],catalog:[],prompts:[],monthlyBriefs:[],
    pageDefault:{title:record.name,description:'Um novo workspace pronto para ganhar conteúdo.'},
    hermes:record.templateId==='ebookgpt'
  };
}
function currentWorkspace(){
  return workspaces[state.brand]||customWorkspace(state.brand)||workspaces.Adfert;
}
```

5. Troque `clampBrand()` para aceitar qualquer nome retornado por `visibleWorkspaceNames()`:

```js
function clampBrand(name){
  const allowed=visibleWorkspaceNames();
  return allowed.includes(name)?name:allowed[0];
}
```

No cálculo de `bootBrand`, valide `q` e `saved.brand` com `visibleWorkspaceNames().includes(...)`, sem o array fixo de marcas.

6. No conteúdo do modal da action `workspace`, renderize também os nomes de `visibleWorkspaceNames()` e acrescente este botão depois da lista:

```html
<button class="btn secondary wide" data-action="new-workspace">Nova marca</button>
```

Para obter o domínio de cada item, use:

```js
const workspace=workspaces[b]||customWorkspace(b);
workspace.brandData.domain
```

7. Registre a action:

```js
'new-workspace':()=>{
  closeModal();
  window.KeepOnboarding.openWizard();
},
```

8. Depois do objeto `actions`, escute a criação para selecionar a nova marca e repintar o painel:

```js
window.addEventListener('keep:workspace-created',event=>{
  state.brand=event.detail.workspace.name;
  state.radarPillar='Todos';
  syncWorkspace();
  persist();
  rerender();
  toast('Workspace '+state.brand+' criado neste navegador.');
});
```

O evento entrega `event.detail.workspace` e `event.detail.heart`. Não há chamada de rede.
