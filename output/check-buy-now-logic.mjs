import ts from 'typescript';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const nativeRequire = createRequire(import.meta.url);
let state = [], refs = [], index = 0, refIndex = 0, account = null, loading = false, next = null, paths = [], storage = new Map(), failAuth = false;
globalThis.window = {localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)},dispatchEvent:()=>{}};
const react = {useState(initial){const i=index++;if(!(i in state))state[i]=initial;return [state[i],value=>state[i]=value];},useRef(initial){const i=refIndex++;refs[i]??={current:initial};return refs[i];},useEffect(fn){fn();}};
const router={push:path=>paths.push(path),replace:path=>paths.push(path)};
const accountContext={useAccount:()=>({account,loading,unavailable:false,action:async()=>{if(failAuth)throw Error('Invalid credentials');account={name:'Test',pets:[],membership:{tier:'member'},orders:[],boxes:[]};return {account};}})};
function load(path, overrides={}) {
 const code=ts.transpileModule(readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 const module={exports:{}};
 const req=name=>{
  if(name in overrides)return overrides[name];
  if(name==='react')return react;
  if(name==='next/navigation')return {useRouter:()=>router,useSearchParams:()=>({get:()=>next})};
  if(name==='./AccountProvider')return accountContext;
  if(name.endsWith('.css'))return {};
  if(name==='./PetProfileFields')return {default:()=>null,EMPTY_PET:{}};
  if(name==='./PersonalizedProducts')return {default:()=>null};
  if(name==='../data/account')return {nextBoxDates:()=>[],annualEndDate:()=>''};
  return nativeRequire(name);
 };
 new Function('require','module','exports',code)(req,module,module.exports);
 return module.exports;
}
const products=load('data/products.ts');
const cart=load('data/cart.ts',{'./products':products});
const Purchase=load('components/ProductPurchase.tsx',{'../data/cart':cart}).default;
const Dashboard=load('components/AccountDashboard.tsx',{'../data/products':products}).default;
function render(Component,props){index=0;refIndex=0;return Component(props);}
function reset(){state=[];refs=[];paths=[];}
function find(node,predicate){if(!node||typeof node!=='object')return null;if(predicate(node))return node;for(const child of [node.props?.children].flat(Infinity)){const found=find(child,predicate);if(found)return found;}return null;}
function buy(tree){tree.props.onSubmit({preventDefault(){},nativeEvent:{submitter:{getAttribute:()=> 'buy-now'}}});}
reset();let tree=render(Purchase,{productId:'14'});
find(tree,n=>n.type==='input').props.onChange({target:{value:'3'}});
tree=render(Purchase,{productId:'14'});buy(tree);
assert.deepEqual(paths,['/account?next=%2Fcheckout#account-access']);
assert.deepEqual(cart.parseCart(storage.get(cart.CART_KEY)),[{productId:'14',quantity:3}]);
buy(tree);assert.equal(cart.parseCart(storage.get(cart.CART_KEY))[0].quantity,3);
console.log('PASS guest Buy Now preserves quantity, redirects to registration, prevents duplicate submission.');
reset();account={name:'Test'};tree=render(Purchase,{productId:'15'});buy(tree);
assert.deepEqual(paths,['/checkout']);assert.equal(cart.parseCart(storage.get(cart.CART_KEY)).length,2);
reset();account=null;loading=true;tree=render(Purchase,{productId:'1'});buy(tree);assert.deepEqual(paths,[]);
loading=false;reset();tree=render(Purchase,{productId:'1'});find(tree,n=>n.type==='input').props.onChange({target:{value:'0'}});tree=render(Purchase,{productId:'1'});buy(tree);assert.deepEqual(paths,[]);
console.log('PASS signed-in checkout, existing cart preservation, loading guard and invalid quantity.');
globalThis.FormData=class {get(name){return {name:'Test',email:'test@example.com',password:'password-test-123'}[name];}};
for(const mode of ['register','login']) {
 reset();account=null;next='/checkout';failAuth=false;
 let dashboard=render(Dashboard);
 if(mode==='login'){find(dashboard,n=>n.type==='button'&&n.props.children==='Sign in').props.onClick();dashboard=render(Dashboard);}
 await find(dashboard,n=>n.type==='form').props.onSubmit({preventDefault(){},currentTarget:{}});
 render(Dashboard);assert.deepEqual(paths,['/checkout']);
}
reset();account=null;next='/checkout';failAuth=true;
let dashboard=render(Dashboard);await find(dashboard,n=>n.type==='form').props.onSubmit({preventDefault(){},currentTarget:{}});render(Dashboard);assert.deepEqual(paths,[]);
for(next of [null,'https://example.com','//example.com','javascript:alert(1)']){reset();account={name:'Test',pets:[],membership:{tier:'member'},orders:[],boxes:[]};render(Dashboard);assert.deepEqual(paths,[]);}
console.log('PASS registration and sign-in return to checkout; failed auth stays put; unapproved redirect URLs are ignored.');

