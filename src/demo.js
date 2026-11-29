// Données fictives de démonstration (toujours identiques), utilisées quand aucune base Supabase n'est configurée
// et par scripts/demo-seed.mjs pour remplir une base de test.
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
  return {TECHS,FARMS,COWS,EVENTS:BASE_EVENTS};
}
