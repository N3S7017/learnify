import {createServer} from 'node:http';
import assert from 'node:assert/strict';
process.env.LEARNIFY_DATABASE = ':memory:';
const {api} = await import('./local.js');
const server=createServer(api);
await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
const base='http://127.0.0.1:'+server.address().port;
let cookie='';
async function call(path,body,expected=200){
  const r=await fetch(base+'/api/'+path,{
    headers:{origin:base,'content-type':'application/json',cookie},
    method:body?'POST':'GET',body:JSON.stringify(body)
  });
  assert.equal(r.status,expected,path);
  if(r.headers.has('set-cookie')) cookie=r.headers.get('set-cookie').split(';')[0];
  return r.json();
}
try {
  const a={name:'alice',secret:'a'.repeat(64)};
  await call('register',a);
  const progress={'learnify-course':'German','learnify-resume-German':'2'};
  await call('save',{name:a.name,revision:0,progress});
  await call('save',{name:a.name,revision:0,progress},409);
  const old=cookie;
  await call('logout',{});
  cookie=old;
  assert.deepEqual(await call('session'),{});
  await call('login',{...a,secret:'b'.repeat(64)},401);
  const b=await call('register',{...a,name:'bob'});
  assert.equal(b.progress,'{}');
  await call('save',{name:a.name,revision:1,progress},401);
  const restored=await call('login',a);
  assert.deepEqual(JSON.parse(restored.progress),progress);
  console.log('Account checks passed');
} finally { server.close(); }
