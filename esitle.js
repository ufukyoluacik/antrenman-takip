import config from './config.js';
const $=id=>document.getElementById(id),T=window.takip;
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
