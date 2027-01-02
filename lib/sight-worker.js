// Names the grocery in a picture, on the phone itself. Pictures never leave it.
// The model is fetched once from a fixed version, checked, and kept in the browser's cache.
const MODEL={url:'https://huggingface.co/onnx-community/siglip2-base-patch16-224-ONNX/resolve/dedd1e35000301332db9d8d769b3c0f9d5af72ad/onnx/vision_model_q4.onnx',size:63267466,sha:'03e61be280fb24114facd87a1e1e6b2b654aad49845686da2f930c72740914aa'},SIDE=224;
let net,T,vec,dim;
const right=async b=>b.byteLength===MODEL.size&&[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('')===MODEL.sha;
async function model(){const box=await caches.open('gf-sight').catch(()=>null),old=await box?.match(MODEL.url).catch(()=>null);if(old){const b=await old.arrayBuffer();if(await right(b))return b;await box.delete(MODEL.url)}
 const r=await fetch(MODEL.url,{referrerPolicy:'no-referrer',credentials:'omit'});if(!r.ok)throw Error(r.status);const a=new Uint8Array(MODEL.size),rd=r.body.getReader();let n=0;for(;;){const{done,value}=await rd.read();if(done)break;if(n+value.length>a.length)throw Error('size');a.set(value,n);n+=value.length;postMessage({p:n/MODEL.size})}
 if(n!==MODEL.size||!await right(a.buffer))throw Error('check');await box?.put(MODEL.url,new Response(a)).catch(()=>{});return a.buffer}
async function load(){importScripts('ort/ort.wasm.min.js');ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('ort/',self.location.href).href;
 const[b,t]=await Promise.all([model(),fetch('sight.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()})]);T=t;vec=Int8Array.from(atob(t.b64),c=>c.charCodeAt(0));dim=vec.length/(t.ids.length+t.not);net=await ort.InferenceSession.create(new Uint8Array(b),{executionProviders:['wasm']});postMessage({ready:1})}
async function see({n,px}){const A=SIDE*SIDE,x=new Float32Array(3*A);for(let i=0;i<A;i++)for(let c=0;c<3;c++)x[c*A+i]=px[i*4+c]/127.5-1;
 const v=(await net.run({[net.inputNames[0]]:new ort.Tensor('float32',x,[1,3,SIDE,SIDE])})).pooler_output.data,len=Math.hypot(...v),s=[];for(let k=0;k<vec.length/dim;k++){let d=0;for(let i=0;i<dim;i++)d+=vec[k*dim+i]*v[i];s.push(d*T.scale/len-(T.less.includes(T.ids[k])?.01:0))}
 const N=T.ids.length,o=[...Array(N).keys()].sort((a,b)=>s[b]-s[a]).slice(0,8);postMessage({n,ids:o.map(i=>T.ids[i]),score:s[o[0]],lead:s[o[0]]-s[o[1]],over:s[o[0]]-Math.max(...s.slice(N))})}
let line=null;onmessage=({data:d})=>{line=d.load?load().catch(e=>{postMessage({err:String(e?.message||e)});throw e}):line.then(()=>see(d)).catch(()=>postMessage({n:d.n,fail:1}))};
