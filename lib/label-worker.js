// Finds and reads the words in a photo of a label, on the phone itself. Photos never leave it.
// Two small PP-OCRv3 models from PaddleOCR: one marks where the text is, the other reads each piece.
let find,read,chars;
async function load(){importScripts('ort/ort.wasm.min.js');ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('ort/',self.location.href).href;let n=0;
 const get=async(u,t)=>{const r=await fetch(u);if(!r.ok)throw Error(r.status);const d=await r[t]();postMessage({p:++n/3});return d},[a,b,c]=await Promise.all([get('label-find.onnx','arrayBuffer'),get('label-read.onnx','arrayBuffer'),get('label-read.json','json')]);
 const o={executionProviders:['wasm']};chars=c;[find,read]=[await ort.InferenceSession.create(new Uint8Array(a),o),await ort.InferenceSession.create(new Uint8Array(b),o)];postMessage({ready:1})}
// The colour at a point between pixels, as blue, green, red.
const at=(im,x,y,o,i,st)=>{x=Math.max(0,Math.min(im.w-1.001,x));y=Math.max(0,Math.min(im.h-1.001,y));const X=x|0,Y=y|0,u=x-X,v=y-Y,k=(Y*im.w+X)*4,d=im.px,w=im.w*4;for(let c=0;c<3;c++){const q=k+2-c;o[i+c*st]=(d[q]*(1-u)+d[q+4]*u)*(1-v)+(d[q+w]*(1-u)+d[q+w+4]*u)*v}};
async function places(im){const k=Math.min(1,1280/Math.max(im.w,im.h)),W=Math.max(32,Math.round(im.w*k/32)*32),H=Math.max(32,Math.round(im.h*k/32)*32),A=W*H,x=new Float32Array(3*A),M=[.485,.456,.406],S=[.229,.224,.225],sx=im.w/W,sy=im.h/H;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++)at(im,(i+.5)*sx-.5,(j+.5)*sy-.5,x,j*W+i,A);for(let c=0;c<3;c++)for(let i=0;i<A;i++)x[c*A+i]=(x[c*A+i]/255-M[c])/S[c];
 const m=(await find.run({[find.inputNames[0]]:new ort.Tensor('float32',x,[1,3,H,W])}))[find.outputNames[0]].data,seen=new Uint8Array(A),q=new Int32Array(A),out=[];
 for(let s=0;s<A;s++){if(seen[s]||m[s]<.3)continue;let a=0,b=1,sum=0,mx=0,my=0;q[0]=s;seen[s]=1;while(a<b){const p=q[a++],i=p%W,j=p/W|0;sum+=m[p];mx+=i;my+=j;for(const[d,ok]of[[-1,i>0],[1,i<W-1],[-W,j>0],[W,j<H-1],[-W-1,i>0&&j>0],[-W+1,i<W-1&&j>0],[W-1,i>0&&j<H-1],[W+1,i<W-1&&j<H-1]])if(ok&&!seen[p+d]&&m[p+d]>=.3){seen[p+d]=1;q[b++]=p+d}}
  if(b<12||sum/b<.5)continue;mx/=b;my/=b;let xx=0,xy=0,yy=0;for(let n=0;n<b;n++){const i=q[n]%W-mx,j=(q[n]/W|0)-my;xx+=i*i;xy+=i*j;yy+=j*j}
  // Which way the piece leans, when it is long enough to tell.
  let t=.5*Math.atan2(2*xy,xx-yy);if(Math.abs(t)>.6||xx<yy*4)t=0;const c=Math.cos(t),n=Math.sin(t);let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(let z=0;z<b;z++){const i=q[z]%W-mx,j=(q[z]/W|0)-my,u=i*c+j*n,v=j*c-i*n;if(u<u0)u0=u;if(u>u1)u1=u;if(v<v0)v0=v;if(v>v1)v1=v}
  const w=u1-u0+1,h=v1-v0+1,g=w*h*1.6/(2*(w+h));out.push({x:mx,y:my,c,n,u0:u0-g,u1:u1+g,v0:v0-g,v1:v1+g,sx,sy})}
 return out}
async function words(im,b){const w=(b.u1-b.u0)*b.sx,h=(b.v1-b.v0)*b.sy,H=48,W=Math.min(1600,Math.max(48,Math.ceil(H*w/h/8)*8)),P=Math.max(W,160),A=H*P,x=new Float32Array(3*A);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const u=b.u0+(b.u1-b.u0)*(i+.5)/W,v=b.v0+(b.v1-b.v0)*(j+.5)/H;at(im,(b.x+u*b.c-v*b.n+.5)*b.sx-.5,(b.y+u*b.n+v*b.c+.5)*b.sy-.5,x,j*P+i,A);for(let c=0;c<3;c++)x[c*A+j*P+i]=x[c*A+j*P+i]/127.5-1}
 const r=(await read.run({[read.inputNames[0]]:new ort.Tensor('float32',x,[1,3,H,P])}))[read.outputNames[0]],[,T,C]=r.dims,d=r.data;let t='',last=0,s=0,k=0;for(let i=0;i<T;i++){let m=0;for(let c=1;c<C;c++)if(d[i*C+c]>d[i*C+m])m=c;if(m&&m!==last){t+=m<=chars.length?chars[m-1]:' ';s+=d[i*C+m];k++}last=m}return k&&s/k>=.5?t.trim():''}
// Each piece of text as [left, top, width, height, slope, words].
async function label({n,px,w,h}){const im={px,w,h},l=await places(im),out=[];if(l.filter(b=>(b.v1-b.v0)>(b.u1-b.u0)*1.8).length>l.length/2&&l.length>5)return postMessage({n,turn:1});
 for(let i=0;i<Math.min(l.length,150);i++){const b=l[i],t=await words(im,b);if(t){const W=(b.u1-b.u0)*b.c*b.sx,H=(b.v1-b.v0)*b.sy,cx=(b.x+(b.u0+b.u1)/2*b.c-(b.v0+b.v1)/2*b.n)*b.sx,cy=(b.y+(b.u0+b.u1)/2*b.n+(b.v0+b.v1)/2*b.c)*b.sy;out.push([cx-W/2,cy-H/2,W,H,b.n/b.c*b.sy/b.sx,t])}postMessage({n,done:(i+1)/l.length})}postMessage({n,text:out})}
let line=null;onmessage=({data:d})=>{line=d.load?load().catch(e=>{postMessage({err:String(e?.message||e)});throw e}):line.then(()=>label(d)).catch(()=>postMessage({n:d.n,fail:1}))};
