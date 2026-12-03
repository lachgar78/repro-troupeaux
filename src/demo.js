// Données fictives de démonstration (toujours identiques), utilisées quand aucune base Supabase n'est configurée
// et par scripts/demo-seed.mjs pour remplir une base de test.
const DIM0=6;
export function generateDemo(TODAY){
  /* ---------- Données fictives (générées, toujours identiques) ---------- */
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
  const R=mulberry32(20261122);
  const ri=(a,b)=>a+Math.floor(R()*(b-a+1));
  const pick=a=>a[Math.floor(R()*a.length)];
  const gauss=()=>{let u=0;for(let i=0;i<6;i++)u+=R();return (u-3)*1.41};
  
  const TECHS=[
    {id:1,name:'Youssef Amrani',zone:'Doukkala',base:.58},
    {id:2,name:'Hicham Bennani',zone:'Tadla',base:.52},
    {id:3,name:'Rachid El Idrissi',zone:'Gharb',base:.45},
    {id:4,name:'Mustapha Ouazzani',zone:'Saïss',base:.39}];
  const BULLS=['ALTAÏR · Holstein','BRONCO · Holstein','CÉLESTE · Holstein sexée','DIABOLO · Montbéliarde','ÉTOILE · Montbéliarde','FENNEC · Holstein'];
  const PRENOMS=['Ahmed','Mohamed','Abdelkader','Hassan','Brahim','Lahcen','Driss','Saïd','Omar','Abdellah','Mbarek','Aziz','Khalid','Noureddine','Jamal','Fatima','Aïcha','Rachida','Abderrahim','Mostafa'];
  const NOMS=['Bouazza','El Fassi','Aït Ouali','Chraibi','Benjelloun','Zerouali','El Haddad','Tazi','Naciri','Belkadi','Ouhammou','Berrada','Lahlou','Sabri','Kettani','El Mansouri','Rami','Jaidi','Bennis','Alaoui'];
  const COMMUNES={'Doukkala':['Sidi Bennour','Ouled Frej','Zemamra','Khemis Zemamra'],'Tadla':['Fquih Ben Salah','Souk Sebt','Ouled Ayad','Béni Mellal'],'Gharb':['Sidi Slimane','Sidi Kacem','Mechra Bel Ksiri','Souk El Arbaa'],'Saïss':['Aïn Taoujdate','El Hajeb','Sebaa Ayoun','Meknès']};
  const BREEDS=['Holstein','Holstein','Holstein','Montbéliarde','Croisée'];
  
  const FARMS=[],COWS=[],BASE_EVENTS=[];
  let EID=1;
  const add=e=>{e.id='b'+(EID++);BASE_EVENTS.push(e)};
  for(let i=0;i<40;i++){
    const tech=TECHS[i%4];
    const nom=NOMS[(i*7)%20], prenom=PRENOMS[(i*3+Math.floor(i/20))%20];
    FARMS.push({id:i+1,name:'Élevage '+nom+(i>=20?' '+String.fromCharCode(65+Math.floor(i/20)):''),breeder:prenom+' '+nom,commune:pick(COMMUNES[tech.zone]),zone:tech.zone,tech:tech.id,
      ivia1:ri(55,98),fert:.82+R()*.33,size:ri(12,30)});
  }
  let CID=1;
  for(const f of FARMS){
    for(let j=0;j<f.size;j++){
      const c={id:CID++,farm:f.id,num:'MA '+String(ri(100000,999999)),breed:pick(BREEDS),heifer:R()<.15};
      let t=null,nextIA;
      if(c.heifer){c.birth=TODAY-ri(13*30,30*30);c.lact0=0;nextIA=c.birth+ri(450,520)}
      else{const p=ri(1,5);t=TODAY-ri(520,900);c.birth=t-(p-1)*ri(380,420)-ri(24*30,30*30);c.lact0=p-1;
        add({cow:c.id,type:'velage',date:t,ease:'n',sex:R()<.5?'m':'f'});nextIA=t+Math.max(40,Math.round(f.ivia1+gauss()*18))}
      COWS.push(c);
      outer: while(true){
        let ia=nextIA,rank=1;
        while(true){
          if(ia>TODAY)break outer;
          const tech=R()<.1?TECHS[(f.tech-1+ri(1,3))%4].id:f.tech;
          let p=TECHS[tech-1].base*f.fert*(t===null?1.12:1)*(rank===1?1:.95);p=Math.min(p,.8);
          const ok=R()<p;
          add({cow:c.id,type:'ia',date:ia,tech,bull:pick(BULLS)});
          if(ok){
            const dd=ia+ri(30,45);
            if(dd<=TODAY&&R()<.97)add({cow:c.id,type:'diag',date:dd,res:'pleine',meth:R()<.7?'echo':'palper',tech:f.tech});
            if(R()<.03&&ia+150<=TODAY){const ad=ia+ri(70,150);add({cow:c.id,type:'avort',date:ad});ia=ad+ri(35,55);rank++;continue}
            const calv=ia+ri(276,288);
            if(t!==null){const td=ia+ri(214,226);if(td<=TODAY)add({cow:c.id,type:'tarissement',date:td})}
            if(calv<=TODAY){
              add({cow:c.id,type:'velage',date:calv,ease:R()<.82?'n':(R()<.85?'a':'c'),sex:R()<.5?'m':'f'});t=calv;
              if(R()<.04){const rd=t+ri(40,220);if(rd<=TODAY){const why=pick(['vente','vente','mort','mal']);add(why==='mal'?{cow:c.id,type:'reforme',date:rd,motif:'mal'}:why==='mort'?{cow:c.id,type:'mort',date:rd,cause:pick(['mal','acc','velage','inc'])}:{cow:c.id,type:'vente',date:rd,dest:pick(['elev','abat','souk']),price:ri(9,22)*1000});break outer}}
              nextIA=t+Math.max(40,Math.round(f.ivia1+gauss()*18));continue outer}
            break outer;
          }else{
            let next;
            if(R()<.72)next=ia+(R()<.8?ri(19,24):ri(38,46));
            else{const dd=ia+ri(30,40);if(dd<=TODAY)add({cow:c.id,type:'diag',date:dd,res:'vide',meth:'echo',tech:f.tech});next=dd+ri(5,25)}
            rank++;
            if(rank>4&&R()<.5){const rd=ia+ri(30,60);if(rd<=TODAY)add({cow:c.id,type:'reforme',date:rd,motif:'inf'});break outer}
            ia=next;
          }
        }
      }
    }
  }
  COWS.forEach(c=>c.farm0=c.farm);
  const GEO={'Sidi Bennour':[32.65,-8.43],'Ouled Frej':[32.95,-8.22],'Zemamra':[32.63,-8.70],'Khemis Zemamra':[32.60,-8.66],'Fquih Ben Salah':[32.50,-6.69],'Souk Sebt':[32.29,-6.69],'Ouled Ayad':[32.20,-6.80],'Béni Mellal':[32.34,-6.36],
    'Sidi Slimane':[34.26,-5.92],'Sidi Kacem':[34.22,-5.71],'Mechra Bel Ksiri':[34.57,-5.95],'Souk El Arbaa':[34.68,-5.98],'Aïn Taoujdate':[33.93,-5.21],'El Hajeb':[33.69,-5.37],'Sebaa Ayoun':[33.90,-5.37],'Meknès':[33.89,-5.55]};
  const RG=mulberry32(77);
  FARMS.forEach(f=>{const g=GEO[f.commune]||[33,-6.5];f.lat=+(g[0]+(RG()-.5)*.14).toFixed(5);f.lng=+(g[1]+(RG()-.5)*.14).toFixed(5)});
  const TBASE={'Doukkala':'Sidi Bennour','Tadla':'Fquih Ben Salah','Gharb':'Sidi Kacem','Saïss':'Meknès'};
  TECHS.forEach(x=>{x.baseTown=TBASE[x.zone];[x.lat,x.lng]=GEO[x.baseTown]});
  /* ---------- Production laitière : contrôles mensuels et livraisons (générateur séparé, n'altère pas les données ci-dessus) ---------- */
  const RM=mulberry32(305);const g2=()=>{let u=0;for(let i=0;i<6;i++)u+=RM();return (u-3)*1.41};
  const BF={Holstein:1,'Montbéliarde':.88,'Croisée':.62};
  const byCow=new Map();for(const e of BASE_EVENTS){if(!byCow.has(e.cow))byCow.set(e.cow,[]);byCow.get(e.cow).push(e)}
  const curve=(d)=>30-14*Math.exp(-.05*d)-.055*d;
  const MILK=[];const herdDay=new Map();let MID=1;
  const START=TODAY-470;
  FARMS.forEach(f=>{f.fl=.8+RM()*.35;f.testDay=3+(f.id*7)%20});
  for(const c of COWS){
    const evs=(byCow.get(c.id)||[]).slice().sort((a,b)=>a.date-b.date);
    const calvs=evs.filter(e=>e.type==='velage');if(!calvs.length)continue;
    const exit=evs.find(e=>['vente','mort','reforme'].includes(e.type));
    const f=FARMS[c.farm-1],cf=Math.max(.6,1+g2()*.12),sccBase=RM()<.14?250+RM()*600:40+RM()*120;
    calvs.forEach((cv,i)=>{
      const parity=c.lact0+1+i; // rang de la lactation
      const pf=parity<=1?.82:parity===2?.95:1;
      const dry=evs.find(e=>e.type==='tarissement'&&e.date>cv.date&&(!calvs[i+1]||e.date<calvs[i+1].date));
      let end=Math.min(dry?dry.date:Infinity,calvs[i+1]?calvs[i+1].date-1:Infinity,exit?exit.date:Infinity,TODAY,cv.date+480);
      const lvl=f.fl*cf*(BF[c.breed]||1)*pf;
      for(let d=Math.max(cv.date,START);d<=end;d++){const y=Math.max(2,curve(d-cv.date)*lvl);herdDay.set(f.id*100000+d,(herdDay.get(f.id*100000+d)||0)+y)}
      // contrôles mensuels au jour de contrôle de l'élevage
      for(let m=0;m<17;m++){const dt=new Date(START*864e5);dt.setUTCDate(1);dt.setUTCMonth(dt.getUTCMonth()+m);const day=Math.round(dt.getTime()/864e5)+f.testDay-1;
        if(day<cv.date+DIM0||day>end||day>TODAY||day<START)continue;
        const dim=day-cv.date,kg=Math.max(2,curve(dim)*lvl*(1+g2()*.06));
        const fat=3.55+.6*Math.exp(-.08*dim)+.0025*dim+g2()*.15,prot=3.02+(c.breed==='Montbéliarde'?.15:0)+.3*Math.exp(-.08*dim)+.0018*dim+g2()*.07;
        const am=Math.round(kg*.55*10)/10,pm=Math.round((kg-am)*10)/10;
        add({cow:c.id,type:'controle',date:day,am,pm,fat:Math.round(fat*100)/100,prot:Math.round(prot*100)/100,scc:Math.max(10,Math.round(sccBase*Math.exp(g2()*.45)))});
      }
    });
  }
  // livraisons : un relevé par mois (bon de la coopérative), puis des livraisons journalières pour le mois en cours
  const t0=new Date(TODAY*864e5),curM=Math.round(Date.UTC(t0.getUTCFullYear(),t0.getUTCMonth(),1)/864e5);
  for(const f of FARMS){
    for(let m=-14;m<=0;m++){const a=new Date(curM*864e5);a.setUTCMonth(a.getUTCMonth()+m);const from=Math.round(a.getTime()/864e5);a.setUTCMonth(a.getUTCMonth()+1);const to=Math.min(Math.round(a.getTime()/864e5)-1,TODAY-1);
      if(m<0){let s=0;for(let d=from;d<=to;d++)s+=herdDay.get(f.id*100000+d)||0;if(s>0)MILK.push({id:'m'+(MID++),farm:f.id,from,to,litres:Math.round(s*.93/1.03)})}
      else for(let d=from;d<=to;d++){const s=herdDay.get(f.id*100000+d)||0;if(s>0)MILK.push({id:'m'+(MID++),farm:f.id,from:d,to:d,litres:Math.round(s*(.9+RM()*.06)/1.03)})}}
  }
  /* ---------- Nutrition : conseillers, autorisations, stocks d'aliments, rations ---------- */
  const ADVISORS=[{id:1,name:'Samira Haddou',company:'Nutri Conseil Maroc',kind:'conseil',phone:'0661 23 45 67',active:true},
    {id:2,name:'Karim Bensaid',company:'Alf Distribution',kind:'fournisseur',phone:'0662 98 76 54',active:true}];
  const NGRANTS=[{id:1,advisor:1,farm:5,centreOk:true,farmOk:true,status:'open',until:null,asked:TODAY-40},
    {id:2,advisor:1,farm:9,centreOk:true,farmOk:false,status:'open',until:null,asked:TODAY-3},
    {id:3,advisor:2,farm:2,centreOk:false,farmOk:true,status:'open',until:null,asked:TODAY-2}];
  // Ingrédients disponibles chez l'éleveur ; les fourrages analysés portent leurs résultats (valeurs fictives)
  const L={mais:['Ensilage de maïs','fourrage',[31.5,7.4,20.5,.91,46,67]],luz:['Luzerne verte','fourrage',[19,19.5,24,.80,128,94]],fl:['Foin de luzerne','fourrage',[86,16.8,30,.64,108,84]],
    pa:['Paille de blé','fourrage',null],orge:['Orge grain','concentre',null],son:['Son de blé','concentre',null],
    tt:['Tourteau de tournesol','concentre',null],ac:['Aliment composé vache laitière','concentre',[88,18,9,1.0,120,110]],cmv:['Minéraux et vitamines (CMV)','mineral',null]};
  const RF=mulberry32(4242),FEEDS=[];let FID=1;
  const feed=(farm,k,qty)=>{const v=L[k],an=v[2]&&(k==='ac'||RF()<.6)?v[2]:null;
    FEEDS.push({id:'fd'+(FID++),farm,name:v[0],kind:v[1],qty,dm:an?an[0]:null,mat:an?an[1]:null,cb:an?an[2]:null,ufl:an?an[3]:null,pdin:an?an[4]:null,pdie:an?an[5]:null,
      adate:an?TODAY-20-Math.floor(RF()*60):null,lab:an?(k==='ac'?'Fiche du fabricant':'Laboratoire régional'):'',updated:TODAY-Math.floor(RF()*20)})};
  for(const f of FARMS){const n=f.size;
    feed(f.id,f.zone==='Gharb'||f.zone==='Saïss'?'luz':'mais',Math.round(n*(400+RF()*900)/10)*10);
    feed(f.id,'pa',Math.round(n*(80+RF()*200)/10)*10);feed(f.id,'fl',Math.round(n*(40+RF()*150)/10)*10);
    feed(f.id,RF()<.5?'orge':'son',Math.round(n*(60+RF()*150)/10)*10);if(RF()<.6)feed(f.id,'ac',Math.round(n*(40+RF()*120)/10)*10);
    if(RF()<.5)feed(f.id,'tt',Math.round(n*(10+RF()*40)/10)*10);feed(f.id,'cmv',Math.round(n*(1+RF()*4)))}
  // Rations proposées par le nutritionniste, par lot (texte libre, sans calcul par l'application)
  const it=(k,kg)=>({feed:L[k][0],kg});
  const RATIONS=[
    {id:'r1',farm:5,advisor:1,lot:'Fraîches vêlées et fortes productrices',heads:6,date:TODAY-20,items:[it('mais',22),it('fl',4),it('pa',.5),it('orge',3.5),it('tt',2.5),it('ac',3),it('cmv',.2)],note:'Distribuer le concentré en 2 repas minimum. Eau à volonté.'},
    {id:'r2',farm:5,advisor:1,lot:'Milieu et fin de lactation',heads:8,date:TODAY-20,items:[it('mais',25),it('fl',3),it('pa',1.5),it('orge',2.5),it('tt',1.5),it('cmv',.15)],note:''},
    {id:'r3',farm:5,advisor:1,lot:'Taries',heads:4,date:TODAY-20,items:[it('pa',4),it('fl',5),it('mais',8),it('orge',.5),it('cmv',.15)],note:'Trois semaines avant le vêlage : passer à 1,5 kg de concentré.'},
    {id:'r4',farm:5,advisor:1,lot:'Génisses de 6 à 15 mois',heads:null,date:TODAY-20,items:[it('fl',3.5),it('pa',1.5),it('mais',6),it('orge',.8),it('cmv',.08)],note:''}];
  return {TECHS,FARMS,COWS,EVENTS:BASE_EVENTS,MILK,ADVISORS,NGRANTS,FEEDS,RATIONS};
}
