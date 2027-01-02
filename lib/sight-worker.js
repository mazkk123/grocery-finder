// Names the grocery in a picture, on the phone itself. Pictures never leave it.
// The model is fetched once from a fixed version, checked, and kept in the browser's cache.
const MODEL={url:'https://huggingface.co/onnx-community/siglip2-base-patch16-224-ONNX/resolve/dedd1e35000301332db9d8d769b3c0f9d5af72ad/onnx/vision_model_q4.onnx',size:63267466,sha:'03e61be280fb24114facd87a1e1e6b2b654aad49845686da2f930c72740914aa'},SIDE=224;
let net,head,T,vec,dim,fam,keys;
// What the model says about a made-up picture. A graphics chip that answers differently is not used.
const KNOWN=[-.065,.035,.01,-.31,.208,.099,.021,-.038,-.342,.192,-.086,-.222,-.099,.031,-.238,-.487,-.068,-.246,.278,-.342,-.063,-.553,-.286,.101];
const right=async b=>b.byteLength===MODEL.size&&[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('')===MODEL.sha;
async function model(){const box=await caches.open('gf-sight').catch(()=>null),old=await box?.match(MODEL.url).catch(()=>null);if(old){const b=await old.arrayBuffer();if(await right(b))return b;await box.delete(MODEL.url)}
 const r=await fetch(MODEL.url,{referrerPolicy:'no-referrer',credentials:'omit'});if(!r.ok)throw Error(r.status);const a=new Uint8Array(MODEL.size),rd=r.body.getReader();let n=0;for(;;){const{done,value}=await rd.read();if(done)break;if(n+value.length>a.length)throw Error('size');a.set(value,n);n+=value.length;postMessage({p:n/MODEL.size})}
 if(n!==MODEL.size||!await right(a.buffer))throw Error('check');await box?.put(MODEL.url,new Response(a)).catch(()=>{});return a.buffer}
// The graphics chip is many times faster. If it fails, is slow or crashed the page last time, the processor does the work.
const note=async v=>{const b=await caches.open('gf-sight').catch(()=>null);return v===undefined?(await b?.match('gpu'))?.text():b?.put('gpu',new Response(v)).catch(()=>{})};
async function gpu(b){try{if(!self.navigator.gpu||await note())return false;const a=await navigator.gpu.requestAdapter();if(!a||a.info?.isFallbackAdapter||a.limits.maxStorageBufferBindingSize<1.2e8)return false;await note('no');const s=await ort.InferenceSession.create(new Uint8Array(b),{executionProviders:['webgpu']}),x=Float32Array.from({length:3*SIDE*SIDE},(_,i)=>Math.sin(i*.013)*.7),go=()=>s.run({[s.inputNames[0]]:new ort.Tensor('float32',x,[1,3,SIDE,SIDE])});
 let r=await go();const t=performance.now();r=await go();const ok=performance.now()-t<700&&KNOWN.every((k,i)=>Math.abs(k-r.pooler_output.data[i])<.02);if(!ok){await s.release();return false}await (await caches.open('gf-sight')).delete('gpu');net=s;return true}catch{return false}}
async function load(){const chip=!!self.navigator.gpu&&!await note();importScripts(chip?'ort/ort.webgpu.min.js':'ort/ort.wasm.min.js');ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('ort/',self.location.href).href;
 const[b,h,t]=await Promise.all([model(),fetch('sight-head.onnx').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}),fetch('sight.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()})]);T=t;vec=Int8Array.from(atob(t.b64),c=>c.charCodeAt(0));dim=vec.length/(t.ids.length+t.not);keys=new Map(t.ids.map((x,i)=>[x,i]));fam=t.ids.map((_,i)=>i);for(const s of t.same)for(const x of s)fam[keys.get(x)]=keys.get(s[0]);
 head=await ort.InferenceSession.create(new Uint8Array(h),{executionProviders:['wasm']});if(!await gpu(b))net=await ort.InferenceSession.create(new Uint8Array(b),{executionProviders:['wasm']});postMessage({ready:1})}
// Squares of 4, 5 and 7 patches over the 14 by 14 patches of one look.
const SPOTS=[[4,6],[5,5],[7,4]].flatMap(([w,n])=>{const at=[...Array(n).keys()].map(i=>Math.round((14-w)*i/(n-1)));return at.flatMap(x=>at.map(y=>[w,x,y]))});
const MASK=(()=>{const m=new Float32Array(SPOTS.length*196).fill(-1e4);SPOTS.forEach(([w,x,y],k)=>{for(let j=y;j<y+w;j++)for(let i=x;i<x+w;i++)m[k*196+j*14+i]=0});return m})();
const scores=(v,at)=>{let len=0;for(let i=0;i<dim;i++)len+=v[at+i]**2;len=Math.sqrt(len);const s=[];for(let k=0;k<vec.length/dim;k++){let d=0;for(let i=0;i<dim;i++)d+=vec[k*dim+i]*v[at+i];s.push(d*T.scale/len-(T.less.includes(T.ids[k])?.01:0))}return s};
const order=s=>[...Array(T.ids.length).keys()].sort((a,b)=>s[b]-s[a]).slice(0,8);
// One look, many spots: for each, how likely its best name is against every other name and against things that are not groceries.
async function spots(h){const v=(await head.run({last_hidden_state:h,mask:new ort.Tensor('float32',MASK,[SPOTS.length,196])})).pooler_output.data,out=[];
 SPOTS.forEach(([w,x,y],k)=>{const s=scores(v,k*dim),top=Math.max(...s.slice(0,T.ids.length)),e=s.map(a=>Math.exp((a-top)*100)),all=e.reduce((a,b)=>a+b,0),sum=new Map();for(let i=0;i<T.ids.length;i++)sum.set(fam[i],(sum.get(fam[i])||0)+e[i]/all);let o;for(const[f,p]of sum)if(p>.1){o??=order(s);const best=o.find(i=>fam[i]===f);if(best!==undefined)out.push({f,p,ids:[best,...o.filter(i=>i!==best)].map(i=>T.ids[i]),x:x/14,y:y/14,w:w/14})}});return out}
async function see({n,px,many}){const A=SIDE*SIDE,x=new Float32Array(3*A);for(let i=0;i<A;i++)for(let c=0;c<3;c++)x[c*A+i]=px[i*4+c]/127.5-1;
 const r=await net.run({[net.inputNames[0]]:new ort.Tensor('float32',x,[1,3,SIDE,SIDE])});if(many)return postMessage({n,spots:await spots(r.last_hidden_state)});
 const s=scores(r.pooler_output.data,0),N=T.ids.length,o=order(s);postMessage({n,ids:o.map(i=>T.ids[i]),score:s[o[0]],lead:s[o[0]]-s[o[1]],over:s[o[0]]-Math.max(...s.slice(N))})}
let line=null;onmessage=({data:d})=>{line=d.load?load().catch(e=>{postMessage({err:String(e?.message||e)});throw e}):line.then(()=>see(d)).catch(()=>postMessage({n:d.n,fail:1}))};
