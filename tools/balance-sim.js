// Denge simülasyonu (meclis turu kuralları): node tools/balance-sim.js "file://$PWD/index.html?demo" [oyun sayısı] [fit]
// Gerekenler: npm i puppeteer-core, sistemde /usr/bin/google-chrome.
// "fit" verilirse görev eşiklerinin katsayılarını (a + b·tur + c·tur·oyuncu) yeniden hesaplar; yoksa kazanma oranlarını (%) basar.
const puppeteer=require('puppeteer-core');
const N=+process.argv[3]||400,FIT=process.argv[4]==='fit';
(async()=>{
  const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
  const p=await b.newPage();await p.goto(process.argv[2]);await new Promise(r=>setTimeout(r,500));
  const out=await p.evaluate((N,FIT)=>{
    const cards=DEMO_SEED.cards,missions=DEMO_SEED.missions;
    const sh=a=>[...a].sort(()=>Math.random()-.5);
    const apply=(g,d,cor)=>{['health','education','security','transport','social'].forEach(k=>{if(d[k])g[k]=clamp(g[k]+d[k])});
      if(d.treasury)g.treasury+=d.treasury;if(d.businessman_cash)g.businessman_cash=Math.max(0,g.businessman_cash+d.businessman_cash);
      if(cor&&d.suspicion)g.suspicion=clamp(g.suspicion+d.suspicion)};
    function game(city,n,R,cor){
      S.corruption=cor;S.selectedCity=city;S.rounds=R;S.players=Array(n).fill({});
      const st=CITIES[city].start,g={...st,suspicion:0};
      const ms=sh(missions.filter(missionOk)).slice(0,n);
      const roles=['mayor',...sh(ROLES.map(x=>x.key).filter(k=>k!=='mayor'))].slice(0,n);
      const pl=roles.map((role,i)=>({role,m:ms[i],s:0,ep:EP_START,cap:ROLES.find(x=>x.key===role).ep}));const sus=(P,v)=>{if(cor&&v)P.s=clamp(P.s+v)};
      const deck=[...sh(cards),...sh(cards)];let end='Dönem';
      for(let r=0;r<R;r++){
        const c=deck[r],t=c.options.map(()=>0);
        pl.slice(1).forEach(P=>t[botChoose(c,P.m,false)]++);
        const maj=t.indexOf(Math.max(...t)),opt=Math.random()<.65?maj:botChoose(c,pl[0].m);
        const d=upkeep(deltasFor(c,opt),randWear());
        if(isOverride(t,opt))for(const[k,v]of Object.entries(OVERRIDE_FX))d[k]=(d[k]||0)+v;
        sus(pl[0],d.suspicion||0);delete d.suspicion;apply(g,d,false);pl.forEach(P=>sus(P,-SUSP_DECAY));
        for(const P of pl){
          if(r>0)P.ep=Math.min(P.cap,P.ep+EP_GAIN);
          if(Math.random()<.6){const opts=sh(actionsFor(P.role)).slice(0,OFFER_N).filter(a=>a.ep<=P.ep);
            if(opts.length){const a=botPickAct(opts,P.m);
              if(actGain(a,P.m)>=0){P.ep-=a.ep;const sv=a.fx.suspicion||0;
                const T=!a.target||sv<0?P:pl.filter(x=>x!==P).sort((x,y)=>y.s-x.s)[0];sus(T,sv);apply(g,noSusp(a.fx),false)}}}
        }
        if(g.treasury<0){end='İflas';break}if(pl.some(P=>P.s>=100)){end='Soruşturma';break}
      }
      return{g,pl,end,st};
    }
    const res={},samples={};
    for(const R of [5,8,12])for(const city of Object.keys(CITIES))for(const n of [2,3,4,6])for(const cor of FIT?[true]:[true,false]){
      const key=`${R}|${city}|${n}|${cor?'kor':'temiz'}`,r=res[key]={games:0,end:{},ov:0,mw:{},mg:{}};
      for(let it=0;it<N;it++){
        const{g,pl,end,st}=game(city,n,R,cor);
        r.games++;r.end[end]=(r.end[end]||0)+1;r.ov+=overall(g);
        pl.forEach(P=>{const m=P.m,c=m.code,k2=m.target_metric;r.mg[c]=(r.mg[c]||0)+1;const gap=Math.max(...pl.filter(x=>x!==P).map(x=>x.s))-P.s;const won=P.s>=100?false:k2==='suspicion'?gap>=missionTarget(m):missionWon(m,g);if(won)r.mw[c]=(r.mw[c]||0)+1;
          const v=k2==='treasury'?g.treasury/st.treasury:k2==='suspicion'?gap:k2==='overall'?overall(g)-overall(st):g[k2]-st[k2];
          ((samples[c]=samples[c]||{})[R+'|'+n]=samples[c][R+'|'+n]||[]).push(v)});
      }
    }
    if(!FIT)return{res};
    // en küçük kareler: y = a + b·R + c·R·n
    const solve3=(A,y)=>{const M=A.map((r,i)=>[...r,y[i]]);for(let i=0;i<3;i++){let p=i;for(let j=i+1;j<3;j++)if(Math.abs(M[j][i])>Math.abs(M[p][i]))p=j;[M[i],M[p]]=[M[p],M[i]];
      for(let j=i+1;j<3;j++){const f=M[j][i]/M[i][i];for(let k=i;k<4;k++)M[j][k]-=f*M[i][k]}}
      const x=[0,0,0];for(let i=2;i>=0;i--){x[i]=(M[i][3]-M[i].slice(i+1,3).reduce((s,v,k)=>s+v*x[i+1+k],0))/M[i][i]}return x};
    const fit={};
    for(const[c,by]of Object.entries(samples)){const m=missions.find(x=>x.code===c),q=(m.target_direction==='above'||c==='M07')?.56:.44;
      const pts=Object.entries(by).map(([k,a])=>{a.sort((x,y)=>x-y);const[R,n]=k.split('|').map(Number);return[[1,R,R*n],a[Math.floor(q*a.length)]]});
      const AtA=[[0,0,0],[0,0,0],[0,0,0]],Aty=[0,0,0];pts.forEach(([f,y])=>{for(let i=0;i<3;i++){Aty[i]+=f[i]*y;for(let j=0;j<3;j++)AtA[i][j]+=f[i]*f[j]}});
      fit[c]=solve3(AtA,Aty).map(v=>+v.toFixed(4))}
    return{fit};
  },N,FIT);
  if(out.fit){for(const[c,f]of Object.entries(out.fit).sort())console.log(c,JSON.stringify(f));await b.close();return}
  const res=out.res,codes=[...new Set(Object.values(res).flatMap(r=>Object.keys(r.mg)))].sort();
  console.log('tur|ilçe|oyuncu|mod'.padEnd(26),'konfor','bitiş'.padEnd(30),codes.join('  '));
  const agg={};
  for(const[k,r]of Object.entries(res)){
    const end=Object.entries(r.end).map(([a,c])=>a.slice(0,5)+':'+Math.round(100*c/r.games)).join(' ');
    console.log(k.padEnd(26),String(Math.round(r.ov/r.games)).padEnd(6),end.padEnd(30),codes.map(c=>String(Math.round(100*(r.mw[c]||0)/(r.mg[c]||1))).padStart(3)).join('  '));
    for(const g of ['TUR '+k.split('|')[0],'OYUNCU '+k.split('|')[2],'GENEL']){agg[g]=agg[g]||{};for(const c of codes){agg[g][c]=agg[g][c]||[0,0];agg[g][c][0]+=r.mw[c]||0;agg[g][c][1]+=r.mg[c]||0}}
  }
  for(const[g,v]of Object.entries(agg).sort())console.log(g.padEnd(64),codes.map(c=>String(Math.round(100*v[c][0]/(v[c][1]||1))).padStart(3)).join('  '));
  await b.close();
})();
