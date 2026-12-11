// Mağaza görselleri: node tools/store-shots.js  (önce: python3 build.py --app; gerekenler: puppeteer-core, /usr/bin/google-chrome)
// store/android/*.png (1080×2160), store/ios/*.png (1320×2868), store/feature-graphic.png (1024×500), store/icon-512.png
const puppeteer=require('puppeteer-core'),path=require('path');
const root=path.resolve(__dirname,'..'),sl=ms=>new Promise(r=>setTimeout(r,ms));
const SETS=[['android',360,720],['ios',440,956]];
(async()=>{
  const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
  for(const[name,w,h]of SETS){
    const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:3});const ev=(f,...a)=>p.evaluate(f,...a);
    const shot=async n=>{await ev(()=>{document.getElementById('toast').classList.remove('show');document.getElementById('ticker').classList.remove('show')});await sl(350);await p.screenshot({path:`${root}/store/${name}/${n}.png`})};
    await p.goto(`file://${root}/dist/app/index.html?demo`);await sl(1200);
    await p.addStyleTag({content:'.demo-badge,.demo-entry,#demo-note,.toast{display:none!important}'});
    await ev(()=>{try{localStorage.setItem('tsim_help_seen','1')}catch(e){}Math.random=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(20261211);document.getElementById('input-name').value='Defne'});
    await shot('1-giris');
    await ev(()=>document.getElementById('btn-next-city').click());await sl(700);await shot('2-ilce-secimi');
    await ev(()=>selectCity('karadut'));await ev(()=>document.getElementById('btn-city-next').click());await sl(300);await ev(()=>{setMaxPlayers(4);setRounds(5)});await ev(()=>document.getElementById('btn-create').click());
    await p.waitForFunction(()=>S.players.length===4&&document.getElementById('btn-start').style.display==='flex',{timeout:20000});await ev(()=>document.getElementById('btn-start').click());
    await p.waitForSelector('#s-env.active');await ev(()=>openRoleEnv());await sl(900);await ev(()=>document.getElementById('btn-to-mission').click());
    await p.waitForFunction(()=>document.getElementById('menv-0'));await ev(()=>pickMission(0));await sl(500);await ev(()=>document.getElementById('btn-accept-mission').click());
    await p.waitForSelector('#s-game.active');await sl(2600);
    await ev(()=>{closeCard();window._card=null;window.scrollTo(0,0)});await sl(900);await shot('3-ilce-haritasi');
    let shots=0;
    for(let g=0;g<120;g++){
      if(await ev(()=>S.ended))break;
      const st=await ev(()=>({r:curRound(),mayor:iDecide(),voted:votesFor(curRound()).some(v=>v.pid===S.playerId),ok:votesFor(curRound()).length>=voters().length,over:roundOver()}));
      if(st.over){await sl(500);continue}
      if(st.mayor?st.ok:!st.voted){
        await ev(()=>{if(!agendaOpen())openAgenda()});await sl(400);await ev(()=>pickOpt(0));await sl(250);
        if(shots===0){await shot(st.mayor?'4-son-soz-baskanda':'4-gizli-oylama');shots++}
        await ev(()=>confirmCard());await sl(1700);
        if(shots===1&&st.r>=2){await ev(()=>{closeCard();window._card=null;document.querySelector('.pbar').scrollIntoView({block:'start'});window.scrollBy(0,-70)});await sl(500);await shot('5-yetkiler-ve-suphe');shots++}
      }else await sl(600);
    }
    await p.waitForSelector('#s-end.active',{timeout:30000});await sl(900);await ev(()=>window.scrollTo(0,0));await shot('6-donem-sonu');
    await ev(()=>{document.getElementById('end-highlights').scrollIntoView({block:'start'});window.scrollBy(0,-16)});await shot('7-donemin-enleri');
    if(name==='android'){
      // öne çıkan görsel: plan + başlık
      await p.setViewport({width:1024,height:500,deviceScaleFactor:1});
      await ev(()=>{document.body.innerHTML=`<div style="position:fixed;inset:0;display:grid;grid-template-columns:1fr 1.05fr;gap:36px;align-items:center;padding:44px 48px;background:var(--paper,#E8ECE6)">
        <div><div style="font-family:var(--display);font-weight:800;font-stretch:84%;font-size:76px;line-height:.92;color:#16241F">Toplum<br>Simülasyonu</div>
        <div style="margin-top:20px;font-size:23px;line-height:1.3;color:#3D4C45;font-weight:500">Aynı ilçe, gizli oylar,<br>herkesin sakladığı bir hedef.</div></div>
        <div class="plan" style="aspect-ratio:1000/600"><canvas id="fg" style="width:100%;height:100%"></canvas></div></div>`;
        drawPlan(document.getElementById('fg'),'karadut',CITIES.karadut.start)});
      await sl(500);await p.screenshot({path:`${root}/store/feature-graphic.png`});
    }
    await p.close();
  }
  const p=await b.newPage();await p.setViewport({width:512,height:512});
  await p.goto(`file://${root}/assets/icon-only.png`);await p.addStyleTag({content:'html,body{margin:0}img{width:512px;height:512px;display:block}'});await p.screenshot({path:`${root}/store/icon-512.png`});
  await b.close();console.log('store/ hazır');
})().catch(e=>{console.error('HATA',e.stack);process.exit(1)});
