const INFO={"a1": {"id": "dumbbell-goblet-squat", "m": [1.0, 1.0], "h": [["heel", "heel", "Heels"], ["knee", "knee", "Knees"], ["range", "range", "Range"], ["back", "back", "Torso"]]}, "a2": {"id": "floor-press", "m": [1.0, 0.857, 1.0], "h": [["tempo", "tempo", "Tempo"], ["collision", "collision", "Forearms"], ["lockout", "lockout", "Elbow lockout"], ["back", "back", "Torso"]]}, "a3": {"id": "dumbbell-row-unilateral", "m": [1.0, 1.0, 0.857], "h": [["back", "back", "Torso"], ["elbow", "elbow", "Elbows"], ["range", "range", "Range"], ["shoulder", "shoulder", "Shoulders"]]}, "a4": {"id": "dumbbell-stiff-leg-deadlift", "m": [1.0, 0.0], "h": [["range", "range", "Range"], ["tempo", "tempo", "Tempo"]]}, "a5": {"id": "front-plank", "m": [1.0, 0.143, 0.143, 0.143], "h": [["hips", "hips", "Hip drop"], ["hips2", "hips2", "Hip height"], ["elbow", "elbow", "Elbows"]]}, "b1": {"id": "dumbbell-reverse-lunge", "m": [1.0, 0.429, 1.0], "h": [["knee", "knee", "Knees"], ["range", "range", "Range"], ["tempo", "tempo", "Tempo"]]}, "b2": {"id": "push-up", "m": [1.0, 0.214, 0.214], "h": [["hips", "hips", "Hips"], ["elbow", "elbow", "Elbows"], ["range", "range", "Range"], ["neck", "neck", "Neck"]]}, "b3": {"id": "dumbbell-seated-overhead-press", "m": [1.0, 0.429], "h": [["back", "back", "Torso"], ["elbow", "elbow", "Elbows"], ["range", "range", "Range"], ["wrist", "wrist", "Wrists"]]}, "d2": {"id": "single-leg-glute-bridge", "m": [1.0, 0.214, 0.214], "h": [["hips", "hips", "Hips"], ["heel", "heel", "Heel"], ["back", "back", "Torso"], ["heel2", "heel2", "Foot distance"]]}, "b5": {"id": "dead-bug", "m": [1.0], "h": [["back", "back", "Torso"], ["tempo", "tempo", "Tempo"], ["heel", "heel", "Heels"]]}, "b4": {"id": "barbell-hip-thrust", "m": [1.0, 0.214, 0.214], "h": [["back", "back", "Torso"], ["hips", "hips", "Hips"], ["heel", "heel", "Heels"], ["range", "range", "Range"]]}, "c1": {"id": "dumbbell-row-bilateral", "m": [1.0, 1.0, 0.857], "h": [["hips", "hips", "Hips"], ["back", "back", "Torso"], ["tempo", "tempo", "Tempo"], ["elbow", "elbow", "Elbows"]]}, "c2": {"id": "dumbbell-curl", "m": [1.0], "h": [["back", "back", "Torso"], ["elbow", "elbow", "Elbows"], ["range", "range", "Range"], ["tempo", "tempo", "Tempo"]]}, "c3": {"id": "dumbbell-seated-overhead-tricep-extension", "m": [1.0], "h": [["elbow", "elbow", "Elbows"], ["shoulder", "shoulder", "Shoulders"], ["range", "range", "Range"], ["tempo", "tempo", "Tempo"]]}, "c4": {"id": "dumbbell-lateral-raise", "m": [1.0], "h": [["back", "back", "Torso"], ["wrist", "wrist", "Wrists"], ["elbow", "elbow", "Elbows"], ["shoulder", "shoulder", "Shoulders"]]}, "d1": {"id": "dumbbell-step-up-low", "m": [1.0, 1.0, 0.286, 0.286, 0.286], "h": [["range", "range", "Range"], ["heel", "heel", "Heels"], ["knee", "knee", "Knees"], ["tempo", "tempo", "Tempo"]]}, "d3": {"id": "single-leg-standing-calf-raise", "m": [1.0], "h": [["tempo", "tempo", "Tempo"], ["knee", "knee", "Knees"], ["range", "range", "Range"]]}, "d4": {"id": "lying-straight-leg-raise", "m": [1.0], "h": [["range", "range", "Range"], ["tempo", "tempo", "Tempo"]]}};
const TR={Torso:'Gövde',Range:'Hareket açıklığı',Tempo:'Tempo',Knees:'Diz',Heels:'Topuk',Heel:'Topuk','Foot distance':'Ayak mesafesi',Forearms:'Ön kol','Elbow lockout':'Dirsek kilitleme',Elbows:'Dirsek',Shoulders:'Omuz',Wrists:'Bilek',Hips:'Kalça','Hip drop':'Kalça düşmesi','Hip height':'Kalça yüksekliği',Neck:'Boyun'};
const NOTE={a4:'Gösterim düz bacak deadlift. Siz dizlerinizi hafif bükük tutun.',b4:'Gösterim halterle. Siz dambılla yapın, sırtınız sandalyede.',c3:'Gösterim oturarak. Siz programdaki gibi yapın.',d1:'Gösterimde dambıl görünmeyebilir; siz her elde dambıl tutun.',d2:'Gösterim tek bacakla. Siz iki ayağınız yerde yapın.',d3:'Gösterim tek bacakla. Siz iki bacakla yapın.'};
const list=document.getElementById('exList');
const box=document.createElement('div');box.className='p3';
box.innerHTML='<p class="st" role="status"></p><canvas aria-label="3D hareket gösterimi"></canvas><div class="r hz"></div><div class="r ht"></div><p class="nt"></p><p>Parmağınızla döndürebilirsiniz. 3D: TalktoFit 3D Exercises, MIT lisansı. Derinlik tahminidir.</p>';
const q=s=>box.querySelector(s);
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
let open=null,player=null,lib=null,turn=0;
function button(row,text,fn){const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=()=>fn(b);row.append(b);return b}
async function make(){
  if(player)return player;
  const [{ExercisePlayer},A,skin]=await Promise.all([import('./player.js'),import('./asset.js'),import('./skin-male.js')]);
  const p=new ExercisePlayer(q('canvas'),{data:'.'});
  const shared={},pair=k=>shared[k]||=import('./'+k+'.js').then(m=>new A.Asset(m.head,bytes(m.bin)));
  p.library.clip=async id=>A.readClip(bytes((await import('./c-'+id+'.js')).default));
  p.library.rig=n=>pair('r-'+n);
  p.library.equipment=n=>pair('e-'+n);
  p.library.skin=()=>skin.default;
  return player=p;
}
function controls(p,x){
  const hz=q('.hz'),ht=q('.ht');hz.textContent='';ht.textContent='';
  button(hz,'Duraklat',b=>{p.playing?p.pause():p.play();b.textContent=p.playing?'Duraklat':'Oynat'});
  const sp=[.25,.5,1].map(v=>button(hz,String(v).replace('.',',')+'×',b=>{p.speed=v;sp.forEach(s=>s.setAttribute('aria-pressed',String(s===b)))}));
  p.speed=1;sp[2].setAttribute('aria-pressed','true');
  const all=x.h.map(([id,region,label])=>button(ht,'Hata: '+(TR[label]||label),b=>{
    const on=b.getAttribute('aria-pressed')!=='true';all.forEach(s=>s.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',String(on));
    p.compare(on?{id,region}:null)}));
}
function place(){
  const b=open&&list.querySelector('[data-3d="'+open+'"]');
  list.querySelectorAll('[data-3d]').forEach(x=>{x.textContent=x.dataset['3d']===open?'3D kapat':'3D göster'});
  if(b){if(b.nextElementSibling!==box)b.after(box)}
  else{box.remove();open=null;player?.pause()}
}
async function show(k){
  const mine=++turn,x=INFO[k];
  open=k;place();
  q('.st').textContent='Yükleniyor…';q('.nt').textContent=NOTE[k]||'';q('.hz').textContent='';q('.ht').textContent='';
  q('canvas').style.visibility='hidden';
  try{
    const p=await make();
    if(mine!==turn)return;
    p.play();
    if(await p.load(x.id,'male',x.m)===false||mine!==turn)return;
    q('canvas').style.visibility='';q('.st').textContent='';controls(p,x);
  }catch(e){console.error(e);if(mine===turn)q('.st').textContent='3D yüklenemedi. Sayfayı yenileyip tekrar deneyin.'}
}
list.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-3d]');if(!b)return;
  if(open===b.dataset['3d']){turn++;open=null;place()}else show(b.dataset['3d']);
});
new MutationObserver(()=>{if(open)place()}).observe(list,{childList:true});
