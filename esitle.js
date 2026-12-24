import config from './config.js';
const $=id=>document.getElementById(id),T=window.takip;
$('expBtn').onclick=()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([T.export()],{type:'application/json'}));
  a.download='antrenman-yedek.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
$('impBtn').onclick=()=>$('impFile').click();
$('impFile').onchange=async ev=>{
  const f=ev.target.files[0];ev.target.value='';
  if(!f||!confirm('Bu sayfadaki kayıtların yerine yedektekiler yazılacak. Devam edilsin mi?'))return;
  try{T.import(await f.text());alert('Yedek yüklendi.')}catch(e){alert('Bu dosya bir antrenman yedeği değil.')}
};
if(config){
  const v='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
  const [{initializeApp},A,F]=await Promise.all([import(v+'app.js'),import(v+'auth.js'),import(v+'firestore.js')]);
  const app=initializeApp(config),auth=A.getAuth(app),db=F.getFirestore(app),btn=$('loginBtn');
  btn.hidden=false;
  btn.onclick=()=>auth.currentUser?A.signOut(auth):A.signInWithPopup(auth,new A.GoogleAuthProvider()).catch(e=>alert('Giriş yapılamadı: '+e.code));
  A.onAuthStateChanged(auth,user=>{
    btn.textContent=user?'Çıkış yap':'Google ile giriş';
    if(!user)return T.connect(null);
    const d=F.doc(db,'users',user.uid);
    T.connect({
      get:async()=>{const s=await F.getDoc(d);return {exists:s.exists(),data:()=>JSON.parse(s.data().json)}},
      set:x=>F.setDoc(d,{json:JSON.stringify(x)})
    });
  });
}
