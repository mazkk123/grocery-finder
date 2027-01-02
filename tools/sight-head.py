# Cuts the naming part out of the image model and lets it name many patches of one look.
# python3 tools/sight-head.py vision_model_q4.onnx lib/sight-head.onnx  (needs onnx, onnxruntime, numpy)
import onnx,sys,numpy as np
from onnx import helper as H,numpy_helper as N,TensorProto as P
from onnx.utils import Extractor
src,out=sys.argv[1:3];m=onnx.load(src);A='/vision_model/head/attention/'
e=Extractor(m);tail=e.extract_model([A+'Reshape_6_output_0'],['pooler_output']);q=e.extract_model(['last_hidden_state'],[A+'Mul_2_output_0'])
import onnxruntime as ort
Q=ort.InferenceSession(q.SerializeToString()).run(None,{'last_hidden_state':np.zeros((1,196,768),'f')})[0];print('q',Q.shape)
init={t.name:t for t in m.graph.initializer};node={o:n for n in m.graph.node for o in n.output}
mm=node[A+'MatMul_1_output_0'];add=node[A+'Add_5_output_0'];bias=[i for i in add.input if i!=A+'MatMul_1_output_0'][0]
bm=e.extract_model(['last_hidden_state'],[bias]) if bias not in init else None
B=N.to_array(init[bias]) if bm is None else ort.InferenceSession(bm.SerializeToString()).run(None,{'last_hidden_state':np.zeros((1,196,768),'f')})[0] if bm.graph.input else ort.InferenceSession(bm.SerializeToString()).run(None,{})[0]
mm2=onnx.NodeProto();mm2.CopyFrom(mm);mm2.input[0]='last_hidden_state';mm2.output[0]='kv0';mm2.name='kv'
c=lambda n,a:N.from_array(np.asarray(a),n);I=[c('q',Q.reshape(1,12,1,64).astype('f')),c('kvb',B.astype('f')),c('s1',np.array([196,2,12,64])),c('s2',np.array([0,1,1,196])),c('s3',np.array([-1,768])),c('i0',np.array(0)),c('i1',np.array(1))]+[init[i] for i in mm.input if i in init]
S=[mm2,H.make_node('Add',['kv0','kvb'],['kv']),H.make_node('Reshape',['kv','s1'],['kv4']),H.make_node('Gather',['kv4','i0'],['k'],axis=1),H.make_node('Gather',['kv4','i1'],['v'],axis=1),H.make_node('Transpose',['k'],['kt'],perm=[1,2,0]),H.make_node('Transpose',['v'],['vt'],perm=[1,0,2]),H.make_node('MatMul',['q','kt'],['a0']),H.make_node('Reshape',['mask','s2'],['m4']),H.make_node('Add',['a0','m4'],['a1']),H.make_node('Softmax',['a1'],['a2'],axis=-1),H.make_node('MatMul',['a2','vt'],['o4']),H.make_node('Reshape',['o4','s3'],[A+'Reshape_6_output_0'])]
g=H.make_graph(S+list(tail.graph.node),'head',[H.make_tensor_value_info('last_hidden_state',P.FLOAT,[1,196,768]),H.make_tensor_value_info('mask',P.FLOAT,[None,196])],[H.make_tensor_value_info('pooler_output',P.FLOAT,[None,768])],I+list(tail.graph.initializer))
h=H.make_model(g,opset_imports=m.opset_import,ir_version=m.ir_version);onnx.save(h,out)
