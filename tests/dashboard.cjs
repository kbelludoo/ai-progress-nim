const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'progress.json'),'utf8'));
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const script=html.split('<script>')[1].split('</script>')[0];
assert.equal(data.schema,1);assert.ok(data.tasks.length>0);assert.ok(data.agents.length>0);
for(const t of data.tasks){assert.match(t.url,/^https:\/\/github\.com\/kbelludoo\/[^/?#]+\//);assert.doesNotMatch(t.url,/ai-coordination|muse-wake-relay/i);assert.ok(t.agents.every(a=>data.agents.some(x=>x.name===a)));}
assert.doesNotMatch(JSON.stringify(data),/ai-coordination|muse-wake-relay|@gmail|password|credential|authorization|access_token/i);
class E{constructor(){this.children=[];this.handlers={};this.value='';this.textContent=''}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}addEventListener(k,f){this.handlers[k]=f}}
const els=new Map();
const document={getElementById(k){if(!els.has(k))els.set(k,new E());return els.get(k)},createElement(){return new E()}};
vm.runInNewContext(script,{document,URL,Intl,Date,Object,console,Error,fetch:async()=>({ok:true,json:async()=>data})});
setImmediate(()=>{const get=k=>document.getElementById(k);assert.equal(get('cards').children.length,data.tasks.length);
for(const s of ['entregue','andamento','revisao','bloqueado'])assert.equal(get('count-'+s).textContent,data.tasks.filter(t=>t.status===s).length);
assert.equal(get('agents').children.length,data.agents.length);
const status=data.tasks[0].status;get('status').value=status;get('status').handlers.change();assert.equal(get('cards').children.length,data.tasks.filter(t=>t.status===status).length);
get('status').value='';const agent=data.tasks[0].agents[0];get('agent').value=agent;get('agent').handlers.change();assert.equal(get('cards').children.length,data.tasks.filter(t=>t.agents.includes(agent)).length);
get('search').value='___sem_correspondencia_9283___';get('search').handlers.input();assert.equal(get('result-count').textContent,'0 de '+data.tasks.length+' contribuições');assert.match(get('cards').children[0].textContent,/Nenhum resultado/);
console.log('PASS: render, totais, filtros e estado vazio; schema e referências públicas verificadas.');});
