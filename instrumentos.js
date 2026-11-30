/* Núcleo compartilhado: teclado.html e baixo.html
   teoria · som · sequenciador · trilha de fases · popup · mapa de graus · passagem · hinos */
'use strict';

/* ========== teoria ========== */
const SH=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'],FL=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
const LAT={C:'Dó',D:'Ré',E:'Mi',F:'Fá',G:'Sol',A:'Lá',B:'Si'};
const LETS='CDEFGAB',NATPC={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const KEYN=['C','D♭','D','E♭','E','F','F♯','G','A♭','A','B♭','B'],MINN=['C','C♯','D','E♭','E','F','F♯','G','G♯','A','B♭','B'];
const FLATK=new Set([1,3,5,8,10]);
const nmAcc=(L,pc)=>{const d=((pc-NATPC[L])%12+18)%12-6;return Math.abs(d)>2?null:L+(d<0?'♭':'♯').repeat(Math.abs(d))};
const simple=(pc,flat)=>(flat?FL:SH)[((pc%12)+12)%12];
const latin=n=>n.replace(/^[A-G]/,L=>LAT[L]);
const SCALES={maior:[0,2,4,5,7,9,11],natural:[0,2,3,5,7,8,10],harm:[0,2,3,5,7,8,11],mel:[0,2,3,5,7,9,11],dor:[0,2,3,5,7,9,10],mix:[0,2,4,5,7,9,10],fri:[0,1,3,5,7,8,10],lid:[0,2,4,6,7,9,11],penta:[0,2,4,7,9],pentam:[0,3,5,7,10]};
const QI={'':[0,4,7],m:[0,3,7],'°':[0,3,6],'+':[0,4,8],sus4:[0,5,7],sus2:[0,2,7],'7':[0,4,7,10],'7M':[0,4,7,11],m7:[0,3,7,10],m7b5:[0,3,6,10],dim7:[0,3,6,9],m7M:[0,3,7,11],'7M#5':[0,4,8,11],'6':[0,4,7,9],m6:[0,3,7,9],add9:[0,4,7,14],'9':[0,4,7,10,14],m9:[0,3,7,10,14],'7M9':[0,4,7,11,14],'13':[0,4,7,10,14,21],'7sus4':[0,5,7,10]};
const QD={'':[0,2,4],m:[0,2,4],'°':[0,2,4],'+':[0,2,4],sus4:[0,3,4],sus2:[0,1,4],'7':[0,2,4,6],'7M':[0,2,4,6],m7:[0,2,4,6],m7b5:[0,2,4,6],dim7:[0,2,4,6],m7M:[0,2,4,6],'7M#5':[0,2,4,6],'6':[0,2,4,5],m6:[0,2,4,5],add9:[0,2,4,1],'9':[0,2,4,6,1],m9:[0,2,4,6,1],'7M9':[0,2,4,6,1],'13':[0,2,4,6,1,5],'7sus4':[0,3,4,6]};
const QS={'':'',m:'m','°':'°','+':'+',sus4:'sus4',sus2:'sus2','7':'7','7M':'7M',m7:'m7',m7b5:'m7(♭5)',dim7:'°7',m7M:'m(7M)','7M#5':'7M(♯5)','6':'6',m6:'m6',add9:'(add9)','9':'7(9)',m9:'m7(9)','7M9':'7M(9)','13':'7(13)','7sus4':'7sus4'};
const QN={'':'maior',m:'menor','°':'diminuto','+':'aumentado',sus4:'suspenso com 4ª',sus2:'suspenso com 2ª','7':'maior com 7ª (dominante)','7M':'maior com 7ª maior',m7:'menor com 7ª',m7b5:'meio-diminuto',dim7:'diminuto com 7ª',m7M:'menor com 7ª maior','7M#5':'aumentado com 7ª maior','6':'maior com 6ª',m6:'menor com 6ª',add9:'maior com 9ª','9':'dominante com 9ª',m9:'menor com 7ª e 9ª','7M9':'7ª maior com 9ª','13':'dominante com 13ª','7sus4':'dominante suspenso'};
const QSOM={'':'alegre, firme',m:'triste, suave','°':'tenso, instável','+':'misterioso, suspenso',sus4:'aberto, pede para resolver',sus2:'aberto, moderno','7':'tenso, pede para resolver','7M':'sonhador, sofisticado',m7:'suave, macio',m7b5:'triste e tenso',dim7:'muito tenso, dramático','6':'doce, antigo',m6:'melancólico',add9:'brilhante, moderno','9':'tenso e colorido',m9:'macio e colorido','7M9':'sonhador, neo soul','13':'tenso e jazzístico','7sus4':'aberto, gospel'};
const IVL={0:'1',1:'♭2',2:'2',3:'♭3',4:'3',5:'4',6:'♭5',7:'5',8:'♯5',9:'6',10:'♭7',11:'7',14:'9',21:'13'};
const ivl=(q,k)=>q==='dim7'&&k===3?'♭♭7':(q==='+'||q==='7M#5')&&k===2?'♯5':IVL[QI[q][k]];
const ROM=['I','♭II','II','♭III','III','IV','♯IV','V','♭VI','VI','♭VII','VII'];
const DEGL={0:0,1:1,2:1,3:2,4:2,5:3,6:3,7:4,8:5,9:5,10:6,11:6};
const FUNC={maior:['T','S','T','S','D','T','D'],natural:['T','S','T','S','D','S','D']};
const FLAB={T:'Tônica',S:'Subdominante',D:'Dominante'};
const FDESC={T:'Tônica: repouso, a "casa". A música começa e termina aqui.',S:'Subdominante: afasta da casa e prepara a tensão. Vai para o V ou volta ao I.',D:'Dominante: tensão que pede para voltar ao I.'};
const classify=iv=>{const k=iv.slice(1).join(',');return {'4,7':'','3,7':'m','3,6':'°','4,8':'+','4,7,11':'7M','4,7,10':'7','3,7,10':'m7','3,6,10':'m7b5','3,6,9':'dim7','3,7,11':'m7M','4,8,11':'7M#5'}[k]??''};
const field=(iv,tet)=>iv.map((r,i)=>{const pick=[0,2,4,6].slice(0,tet?4:3).map(k=>iv[(i+k)%7]+(i+k>=7?12:0));return {ri:r,q:classify(pick.map(x=>x-r)),i}});
const triOf=q=>({'7':'','7M':'',m7:'m',m7b5:'°',m7M:'m',dim7:'°','7M#5':'+','6':'',m6:'m',add9:'','9':'',m9:'m','7M9':'','13':'','7sus4':'sus4'}[q]??q);
const roman=(ri,q)=>ROM[ri]+QS[q];
const isMin=q=>triOf(q)==='m';

/* estado */
const S={key:0,mode:'maior',tet:0,phase:0,done:new Set(),sel:{}};
const PFX=(window.PAGE&&PAGE.pfx)||'in-';
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(PFX+k);localStorage.setItem(PFX+k,v)}catch(e){return null}};
try{S.key=+(ls('key')??0);S.mode=ls('mode')||'maior';S.tet=+(ls('tet')||0);JSON.parse(ls('done')||'[]').forEach(x=>S.done.add(x));S.phase=+(ls('last')||0)}catch(e){}
const HIV=()=>S.mode==='menor'?SCALES.natural:SCALES.maior;
const tonicName=(key=S.key,mode=S.mode)=>(mode==='menor'?MINN:KEYN)[key];
const kName=()=>tonicName()+(S.mode==='menor'?' menor':' maior');
const scaleNames=(iv=HIV(),tri=0,tn)=>{tn=tn||rootName(tri);const tp=(S.key+tri)%12,L0=LETS.indexOf(tn[0]);return iv.length===7?iv.map((i,k)=>nmAcc(LETS[(L0+k)%7],(tp+i)%12)||simple(tp+i,tn.includes('♭'))):iv.map(i=>simple(tp+i,tn.includes('♭')||FLATK.has(S.key)))};
const rootName=(ri,dl)=>{ri=((ri%12)+12)%12;const tn=tonicName();if(ri===0)return tn;const L0=LETS.indexOf(tn[0]),d=dl??DEGL[ri],pc=(S.key+ri)%12;const n=nmAcc(LETS[(L0+d)%7],pc);return n&&!/♭♭|♯♯/.test(n)?n:simple(pc,FLATK.has(S.key)||(S.mode==='menor'&&![1,6].includes(S.key)))};
/* acorde: ri relativo ao tom; dl = letra (grau) da fundamental, opcional */
const ch=(ri,q,dl)=>{ri=((ri%12)+12)%12;const rn=rootName(ri,dl),r=(S.key+ri)%12,L0=LETS.indexOf(rn[0]),pcs=QI[q].map(i=>(r+i)%12);
 const fl=rn.includes('♭')||(!rn.includes('♯')&&FLATK.has(S.key));const names=QI[q].map((i,k)=>{const x=nmAcc(LETS[(L0+QD[q][k])%7],(r+i)%12);return k===0?rn:(!x||/♭♭|♯♯/.test(x))?simple(r+i,fl):x});
 const home=field(HIV(),0),hi=home.findIndex(h=>h.ri===ri&&h.q===triOf(q)),f=hi>=0?FUNC[S.mode==='menor'?'natural':'maior'][hi]:null;
 return {ri,q,r,pcs,names,name:names[0]+QS[q],rom:roman(ri,q),f,deg:hi}};
const chName=(ri,q,dl)=>ch(ri,q,dl).name;
const HOME=()=>field(HIV(),S.tet).map((c,i)=>({...c,f:FUNC[S.mode==='menor'?'natural':'maior'][i]}));
const midiName=m=>simple(m,FLATK.has(S.key))+(Math.floor(m/12)-1);
const pcName=pc=>{const sn=scaleNames(),iv=HIV(),k=iv.findIndex(i=>(S.key+i)%12===pc);return k>=0?sn[k]:simple(pc,FLATK.has(S.key)||S.mode==='menor')};

/* ========== som ========== */
const FX={vol:.85,rev:.22,cho:false,real:true};try{const f=JSON.parse(ls('fx')||'null');if(f)Object.assign(FX,f)}catch(e){}
const saveFX=()=>ls('fx',JSON.stringify(FX));
let AC=null,MASTER,BUS,REVG,CHOG,BUSD,BUSB;
const irBuf=sec=>{const n=Math.floor(AC.sampleRate*sec),b=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)*(i<200?i/200:1)}return b};
const audio=()=>{if(AC){if(AC.state==='suspended')AC.resume();return AC}
 AC=new (window.AudioContext||window.webkitAudioContext)();const comp=AC.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=4;comp.attack.value=.004;comp.release.value=.2;
 MASTER=AC.createGain();MASTER.gain.value=FX.vol;MASTER.connect(comp);comp.connect(AC.destination);
 BUS=AC.createGain();BUS.connect(MASTER);const rv=AC.createConvolver();rv.buffer=irBuf(2.6);REVG=AC.createGain();REVG.gain.value=FX.rev;BUS.connect(rv);rv.connect(REVG);REVG.connect(MASTER);
 const dl=AC.createDelay(.05);dl.delayTime.value=.018;const lfo=AC.createOscillator(),lg=AC.createGain();lfo.frequency.value=.9;lg.gain.value=.004;lfo.connect(lg);lg.connect(dl.delayTime);lfo.start();CHOG=AC.createGain();CHOG.gain.value=FX.cho?.55:0;BUS.connect(dl);dl.connect(CHOG);CHOG.connect(MASTER);
 BUSD=AC.createGain();BUSD.gain.value=.55;BUSD.connect(MASTER);BUSB=AC.createGain();BUSB.gain.value=.7;BUSB.connect(MASTER);
 if(typeof INST!=='undefined'&&INST.onAudio)INST.onAudio();return AC};
const now=()=>audio().currentTime;
const applyFX=()=>{if(!AC)return;MASTER.gain.setTargetAtTime(FX.vol,AC.currentTime,.05);REVG.gain.setTargetAtTime(FX.rev,AC.currentTime,.05);CHOG.gain.setTargetAtTime(FX.cho?.55:0,AC.currentTime,.05)};
const mtof=m=>440*Math.pow(2,(m-69)/12);
/* samples */
const SMPB='https://nbrosowsky.github.io/tonejs-instruments/samples/';
const SLIB={
 piano:['piano','A1 A2 A3 A4 A5 A6 A7 As1 As2 As3 As4 As5 As6 B1 B2 B3 B4 B5 B6 C1 C2 C3 C4 C5 C6 C7 C8 Cs1 Cs2 Cs3 Cs4 Cs5 Cs6 D1 D2 D3 D4 D5 D6 Ds1 Ds2 Ds3 Ds4 Ds5 Ds6 E1 E2 E3 E4 E5 E6 F1 F2 F3 F4 F5 F6 Fs1 Fs2 Fs3 Fs4 Fs5 Fs6 G1 G2 G3 G4 G5 G6 Gs1 Gs2 Gs3 Gs4 Gs5 Gs6',33,98,1.15],
 organ:['organ','A1 A2 A3 A4 A5 C1 C2 C3 C4 C5 C6 Ds1 Ds2 Ds3 Ds4 Ds5 Fs1 Fs2 Fs3 Fs4 Fs5',33,98,.55],
 harmonium:['harmonium','A2 A3 A4 As2 As3 As4 B2 B3 B4 C2 C3 C4 C5 Cs2 Cs3 Cs4 Cs5 D2 D3 D4 D5 Ds2 Ds3 Ds4 E2 E3 E4 F2 F3 F4 Fs2 Fs3 G2 G3 G4 Gs2 Gs3 Gs4',36,86,.7],
 bass:['bass-electric','As1 As2 As3 As4 Cs1 Cs2 Cs3 Cs4 Cs5 E1 E2 E3 E4 G1 G2 G3 G4',24,72,1.3]};
const noteM=n=>{const m=n.match(/^([A-G])(s?)(\d)$/);return 12*(+m[3]+1)+NATPC[m[1]]+(m[2]?1:0)};
const SMP={};
const getBuf=url=>fetch(url).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(b=>new Promise((res,rej)=>AC.decodeAudioData(b,res,rej)));
const smpLoad=k=>{if(!FX.real||SMP[k])return;audio();const[dir,list,lo,hi,g]=SLIB[k];const all=list.split(' ').map(n=>({n,m:noteM(n)})).filter(x=>x.m>=lo-2&&x.m<=hi+2).sort((a,b)=>a.m-b.m);
 const set=[];let last=-99;all.forEach(x=>{if(x.m-last>=3){set.push(x);last=x.m}});SMP[k]={s:[],g,done:false,ready:false};smpStatus();
 Promise.all(set.map(x=>getBuf(SMPB+dir+'/'+x.n+'.mp3').then(b=>SMP[k].s.push({m:x.m,b})).catch(()=>{}))).then(()=>{SMP[k].done=true;SMP[k].ready=SMP[k].s.length>=Math.ceil(set.length*.6);smpStatus()})};
const smpFor=(k,m)=>{const X=SMP[k];if(!FX.real||!X||!X.ready)return null;let b=null;for(const x of X.s)if(!b||Math.abs(x.m-m)<Math.abs(b.m-m))b=x;return b&&Math.abs(b.m-m)<=5?{...b,g:X.g}:null};
const smpStatus=()=>{const el=document.getElementById('smpst');if(!el)return;const ks=Object.keys(SMP);if(!FX.real){el.textContent='(sintetizado)';return}const wait=ks.some(k=>!SMP[k].done),fail=ks.length&&ks.every(k=>SMP[k].done&&!SMP[k].ready);el.textContent=wait?'(carregando…)':fail?'(sem internet: som sintetizado)':ks.length?'✓':''};
/* uma voz: retorna {stop(t)} */
const voice=(kind,m,t,vel=.8,out)=>{audio();out=out||BUS;const g=AC.createGain();g.connect(out);let nodes=[],rel=.3,sus=false;
 const S0=(kind==='piano'||kind==='organ'||kind==='harmonium'||kind==='bass')?smpFor(kind,m):null;
 if(S0){const s=AC.createBufferSource();s.buffer=S0.b;s.playbackRate.value=Math.pow(2,(m-S0.m)/12);const v=vel*S0.g;
  if(kind==='organ'||kind==='harmonium'){const D=S0.b.duration;s.loop=true;s.loopStart=D*.35;s.loopEnd=D*.85;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.04);rel=.18;sus=true}
  else{g.gain.setValueAtTime(v,t);rel=kind==='bass'?.12:.35}
  s.connect(g);s.start(t);nodes.push(s)}
 else if(kind==='epiano'){const c=AC.createOscillator(),mo=AC.createOscillator(),mg=AC.createGain(),f=mtof(m);c.frequency.value=f;mo.frequency.value=f;mg.gain.setValueAtTime(f*2.2*vel,t);mg.gain.exponentialRampToValueAtTime(f*.15+1,t+1.2);mo.connect(mg);mg.connect(c.frequency);
  const tn=AC.createOscillator(),tg=AC.createGain();tn.frequency.value=f*4;tg.gain.setValueAtTime(.12*vel,t);tg.gain.exponentialRampToValueAtTime(.001,t+.35);tn.connect(tg);tg.connect(g);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.42*vel,t+.006);g.gain.exponentialRampToValueAtTime(.16*vel,t+1.8);c.connect(g);[c,mo,tn].forEach(o=>o.start(t));nodes=[c,mo,tn];rel=.45}
 else if(kind==='pad'||kind==='organ'||kind==='harmonium'){const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=kind==='pad'?1500:2600;lp.Q.value=.4;lp.connect(g);const f=mtof(m);
  [[-7,'sawtooth'],[7,'sawtooth'],[0,kind==='pad'?'triangle':'square']].forEach(([dt,ty])=>{const o=AC.createOscillator();o.type=ty;o.frequency.value=f;o.detune.value=dt;const og=AC.createGain();og.gain.value=ty==='square'?.08:.12;o.connect(og);og.connect(lp);o.start(t);nodes.push(o)});
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.55*vel,t+(kind==='pad'?.35:.03));rel=kind==='pad'?.8:.15;sus=true}
 else if(kind==='bass'||kind==='synbass'){const f=mtof(m),o=AC.createOscillator(),o2=AC.createOscillator(),lp=AC.createBiquadFilter();o.type='sine';o2.type='sawtooth';o.frequency.value=f;o2.frequency.value=f;lp.type='lowpass';lp.frequency.setValueAtTime(1100,t);lp.frequency.exponentialRampToValueAtTime(380,t+.4);const g2=AC.createGain();g2.gain.value=.35;o2.connect(g2);g2.connect(lp);o.connect(lp);lp.connect(g);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.95*vel,t+.008);g.gain.exponentialRampToValueAtTime(.35*vel,t+1.2);o.start(t);o2.start(t);nodes=[o,o2];rel=.1}
 else if(kind==='lead'){const f=mtof(m),o=AC.createOscillator(),o2=AC.createOscillator(),lp=AC.createBiquadFilter();o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;const vb=AC.createOscillator(),vg=AC.createGain();vb.frequency.value=5.2;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*.006,t+.35);vb.connect(vg);vg.connect(o.frequency);
  lp.type='lowpass';lp.frequency.value=2200;const g2=AC.createGain();g2.gain.value=.15;o2.connect(g2);g2.connect(lp);o.connect(lp);lp.connect(g);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.42*vel,t+.05);[o,o2,vb].forEach(x=>x.start(t));nodes=[o,o2,vb];rel=.12;sus=true}
 else{/* piano sintetizado */const f=mtof(m);[[1,'triangle',.5],[2,'sine',.18],[3,'sine',.07]].forEach(([h,ty,a])=>{const o=AC.createOscillator(),og=AC.createGain();o.type=ty;o.frequency.value=f*h;og.gain.setValueAtTime(a*vel,t);og.gain.exponentialRampToValueAtTime(.0008,t+2.6/h);o.connect(og);og.connect(g);o.start(t);nodes.push(o)});g.gain.setValueAtTime(.9,t);rel=.3}
 let ended=false;const stop=(t2)=>{if(ended)return;ended=true;t2=Math.max(t2??AC.currentTime,t+.02);g.gain.cancelScheduledValues(t2);g.gain.setValueAtTime(g.gain.value||.0001,t2);g.gain.setTargetAtTime(0,t2,rel/3);nodes.forEach(n=>{try{n.stop(t2+rel*2.5)}catch(e){}})};
 if(!sus&&!S0){nodes.forEach(n=>{try{n.stop(t+6)}catch(e){}})}else if(S0&&!sus){nodes.forEach(n=>{try{n.stop(t+Math.min(8,S0.b.duration/n.playbackRate.value+.1))}catch(e){}})}
 return {stop,m}};
const note=(kind,m,t,dur,vel,out)=>{const v=voice(kind,m,t,vel,out);v.stop(t+dur);return v};
/* bateria: samples com reserva sintetizada */
const DRB0='https://tonejs.github.io/audio/drum-samples/acoustic-kit/',DRB={};let DRL=false;
const drLoad=()=>{if(!FX.real||DRL)return;audio();DRL=true;['kick','snare','hihat'].forEach(n=>getBuf(DRB0+n+'.mp3').then(b=>DRB[n]=b).catch(()=>{}))};
const drum=(n,t,v=.8)=>{audio();const b=DRB[n],g=AC.createGain();g.connect(BUSD);
 if(FX.real&&b){const s=AC.createBufferSource();s.buffer=b;g.gain.value=v*(n==='hihat'?.5:1);s.connect(g);s.start(t);return}
 if(n==='kick'){const o=AC.createOscillator();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g);o.start(t);o.stop(t+.4);return}
 const len=n==='snare'?.18:.05,nb=AC.createBuffer(1,Math.floor(AC.sampleRate*len),AC.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=nb;f.type=n==='snare'?'bandpass':'highpass';f.frequency.value=n==='snare'?1800:7000;
 g.gain.setValueAtTime(v*(n==='snare'?.6:.25),t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(f);f.connect(g);s.start(t)};

/* ========== sequenciador ========== */
let SEQ=null;
const stopSeq=()=>{if(!SEQ)return;clearInterval(SEQ.iv);SEQ.to.forEach(clearTimeout);SEQ.voices.forEach(v=>v.stop());const cb=SEQ.cb,btn=SEQ.btn,lab=SEQ.lab;SEQ=null;cb&&cb(-1);if(btn&&btn.isConnected)btn.textContent=lab};
/* items: [{c:acorde,d:tempos}] · mel: [{s:meio-tempos,d,m}] */
const playSeq=(items,o={})=>{stopSeq();audio();const bpm=o.bpm||84,e8=60/bpm/2,bar=(o.meter||4)*2,style=o.style||'bloco',dE=items.map(x=>Math.max(1,Math.round(x.d*2))),cum=[0];dE.forEach(d=>cum.push(cum[cum.length-1]+d));const L=cum[cum.length-1];
 if(o.drums)drLoad();let g=-Math.round((o.pk||0)*2),t=AC.currentTime+.12;const to=[],voices=[];
 SEQ={iv:0,to,voices,cb:o.cb,btn:o.btn,lab:o.btn?o.btn.textContent:'',owner:o.owner};if(o.btn)o.btn.textContent='■ Parar';
 const at=loc=>{let i=0;while(cum[i+1]<=loc)i++;return i};
 SEQ.iv=setInterval(()=>{while(SEQ&&t<AC.currentTime+.25){
  if(g>=L){if(o.loop){g=0}else{to.push(setTimeout(stopSeq,(t-AC.currentTime)*1000+600));clearInterval(SEQ.iv);return}}
  const loc=g,step=((g%bar)+bar)%bar,d=Math.max(0,(t-AC.currentTime)*1000);
  (o.mel||[]).forEach(ev=>{if(ev.s===g&&ev.m!=null){const v=INST.melody(ev.m,t,ev.d*e8);if(v)voices.push(v)}});
  if(o.drums&&g>=0)drumStep(style,step,bar,t);
  if(g>=0){const ci=at(loc),pos=loc-cum[ci],c=items[ci].c,nx=items[(ci+1)%items.length].c;
   if(pos===0){to.push(setTimeout(()=>{if(!SEQ)return;o.cb&&o.cb(ci);INST.show(c,{quiet:true});if(o.pop!==false){if(CPOP)cpopFollow(c);else cpopOpen(c)}},d))}
   const vs=INST.comp(c,{style,step,bar,pos,len:dE[ci],t,e8,nx,first:pos===0,mel:!!(o.mel&&o.mel.length)});if(vs)vs.forEach(v=>voices.push(v))}
  if(voices.length>80)voices.splice(0,voices.length-80);
  t+=e8;g++}},30)};
const drumStep=(style,step,bar,t)=>{const v=.75;if(bar===6){if(step===0)drum('kick',t,v);if(step===2||step===4)drum('snare',t,v*.45);if(step%2===0)drum('hihat',t,.35);return}
 if(style==='bloco'){if(step===0)drum('kick',t,v*.7);if(step%2===0)drum('hihat',t,.3);return}
 if(step===0||(style==='pop'&&step===5)||(style!=='hino'&&step===3&&style==='balada'))drum('kick',t,v);if(step===4&&style!=='hino')drum('kick',t,v*.8);if(step===2||step===6)drum('snare',t,v*.6);drum('hihat',t,step%2?.22:.32)};
const STYLES={bloco:'Um toque por acorde',balada:'Balada',hino:'Hino (marcha)',valsa:'Valsa 3/4',pop:'Pop'};

/* ========== popup do acorde ========== */
let CPOP=null,CPOPT=0;
const cpopHTML=c=>{const tones=c.names.map((n,k)=>`<span><b>${n}</b> ${ivl(c.q,k)}</span>`).join('');
 return `<div class="cph"><div><div class="cpn">${c.name}</div><div class="cpr">${c.rom}${c.f?' · '+FLAB[c.f]:''} · ${QN[c.q]}</div></div><button class="xbtn" data-cp="x" aria-label="Fechar">✕</button></div>
 <div class="cpb"><div class="cpd">${INST.diagram(c)}</div><div>${c.f?`<p class="cpt">${FDESC[c.f]}</p>`:''}<p class="cpt">Som: ${QSOM[c.q]||'—'}. Fórmula: ${QI[c.q].map((_,k)=>ivl(c.q,k)).join(' – ')}.</p>
 <div class="cpl">Notas e intervalos</div><div class="cpi">${tones}</div>${INST.tip?`<p class="cpt">${INST.tip(c)}</p>`:''}</div></div>
 <div class="row"><button class="btn sm" data-cp="play">▶ Tocar</button><button class="btn sm" data-cp="arp">▶ Nota por nota</button><button class="btn sm" data-cp="up">Ver no ${INST.simName} ↑</button></div>`};
const cpopOpen=c=>{const el=document.getElementById('cpop');CPOP=c;el.innerHTML=cpopHTML(c);el.hidden=false;CPOPT=performance.now()};
const cpopClose=()=>{const el=document.getElementById('cpop');if(el)el.hidden=true;CPOP=null};
const cpopFollow=c=>{if(CPOP&&CPOP.name!==c.name)cpopOpen(c)};
const pick=c=>{stopSeq();INST.show(c);cpopOpen(c);try{INST.play(c)}catch(e){}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(b){const k=b.dataset.cp;if(k==='x')cpopClose();else if(k==='play'&&CPOP){try{INST.play(CPOP)}catch(_){}}else if(k==='arp'&&CPOP){try{INST.arp(CPOP)}catch(_){}}else if(k==='up'){cpopClose();const n=document.getElementById('sim');window.scrollTo({top:n.getBoundingClientRect().top+scrollY-70,behavior:'smooth'})}return}
 if(CPOP&&!e.target.closest('#cpop')&&CPOPT<e.timeStamp&&!e.target.closest('[data-ri],[data-hold]'))cpopClose()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&CPOP)cpopClose()});

/* ========== componentes de aula ========== */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const chip=(ri,q,lab,cls='',dl)=>`<button class="chip ${cls}" data-ri="${ri}" data-q="${q}"${dl!=null?` data-dl="${dl}"`:''}>${chName(ri,q,dl)}<small>${lab??roman(ri,q)}</small></button>`;
const goal=t=>`<div class="goal"><b>Objetivo</b>${t}</div>`;
const tip=(t,b)=>`<div class="tip"><b>${t}</b>${b}</div>`;
const prat=list=>`<div class="prat"><h3>Pratique</h3><ol>${list.map(x=>`<li>${x}</li>`).join('')}</ol></div>`;
const scaleStrip=(names,act)=>`<div class="sstrip">${names.map((n,k)=>`<button data-act="${act||'snote'}" data-k="${k}"><b>${n}</b><small>${k+1}</small></button>`).join('')}</div>`;
const fieldCards=(home=HOME())=>`<div class="field">${home.map(h=>{const c=ch(h.ri,h.q);return `<button class="fc f${h.f}" data-ri="${h.ri}" data-q="${h.q}"><span class="r">${roman(h.ri,h.q)}</span><b>${c.name}</b><span class="nt">${c.names.join(' ')}</span><span class="fn">${FLAB[h.f]}</span></button>`}).join('')}</div>`;
const modeSeg=()=>`<div class="seg" role="group" aria-label="Tom maior ou menor"><button data-x="mode" data-v="maior" aria-pressed="${S.mode==='maior'}">${KEYN[S.key]} maior</button><button data-x="mode" data-v="menor" aria-pressed="${S.mode==='menor'}">${MINN[S.key]} menor</button></div>`;

/* progressões prontas (graus) */
const PROGS={maior:[['I – IV – V – I',[[0,''],[5,''],[7,''],[0,'']],'A base de quase todo hino.'],['I – V – VIm – IV',[[0,''],[7,''],[9,'m'],[5,'']],'A progressão do pop e do louvor.'],['I – VIm – IIm – V',[[0,''],[9,'m'],[2,'m'],[7,'']],'O "ciclo": cada acorde puxa o próximo.'],['IIm – V – I',[[2,'m'],[7,''],[0,''],[0,'']],'A cadência mais forte: o II–V–I.']],
 menor:[['Im – IVm – V – Im',[[0,'m'],[5,'m'],[7,''],[0,'m']],'Com o V maior (da menor harmônica).'],['Im – ♭VI – ♭VII – Im',[[0,'m'],[8,''],[10,''],[0,'m']],'O final épico do tom menor.'],['Im – ♭VII – ♭VI – V',[[0,'m'],[10,''],[8,''],[7,'']],'A "descida andaluza".'],['II° – V – Im',[[2,'°'],[7,''],[0,'m'],[0,'m']],'O II–V–I menor.']]};
const tetQ=(ri,q)=>S.tet?({'':ri===7||(S.mode==='menor'&&ri===7)?'7':'7M',m:'m7','°':'m7b5'}[q]??q):q;
const progBlock=(id,list,styles)=>`<div class="pgrid">${list.map(([n,p,d],k)=>`<div class="pcard"><b>${n}</b><div class="seq" data-seq="${id}${k}">${p.map(([r,q])=>`<span data-ri="${r}" data-q="${tetQ(r,q)}">${chName(r,tetQ(r,q))}<i>${roman(r,tetQ(r,q))}</i></span>`).join('')}</div><p>${d}</p><button class="btn pri sm" data-act="pplay" data-id="${id}" data-k="${k}">▶ Tocar</button></div>`).join('')}</div>`;
const progStyleCtl=(sty,opts)=>`<div class="ctl"><label>Estilo <select data-x="style">${Object.entries(opts||STYLES).map(([k,n])=>`<option value="${k}" ${k===sty?'selected':''}>${n}</option>`).join('')}</select></label><label>Andamento <input type="range" min="50" max="140" value="${S.bpm||80}" data-x="bpm"> <span id="bpmv">${S.bpm||80}</span> bpm</label><label class="ck"><input type="checkbox" data-x="drums" ${S.drums?'checked':''}> Bateria</label></div>`;
S.bpm=+(ls('bpm')||80);S.drums=ls('drums')==='1';S.style=ls('style')||null;
const playProg=(id,p,btn,meter=4)=>{if(SEQ&&SEQ.owner===id+btn.dataset.k){stopSeq();return}const items=p.map(([r,q])=>({c:ch(r,tetQ(r,q)),d:meter}));
 playSeq(items,{bpm:S.bpm,meter,style:S.style||INST.defStyle,drums:S.drums,btn,owner:id+btn.dataset.k,cb:ci=>document.querySelectorAll(`[data-seq="${id}${btn.dataset.k}"] span`).forEach((s,k)=>s.classList.toggle('play',k===ci))})};

/* ========== mapa de graus ========== */
const GPOS={maior:[[0,'',110,175,44,'T','1º'],[5,'',380,62,40,'S','4º'],[7,'',340,292,40,'D','5º'],[2,'m',235,78,28,'S','2º'],[9,'m',330,140,28,'T','6º'],[4,'m',420,205,28,'T','3º'],[11,'°',470,292,24,'D','7º']],
 menor:[[0,'m',110,175,44,'T','1º'],[5,'m',380,62,40,'S','4º'],[7,'',340,292,40,'D','5º'],[2,'°',235,78,28,'S','2º'],[8,'',330,140,28,'S','♭6º'],[3,'',420,205,28,'T','♭3º'],[10,'',470,292,24,'D','♭7º']]};
const GCOM={maior:[[1,2],[2,0],[3,2],[4,3],[4,1],[5,4],[1,0]],menor:[[1,2],[2,0],[3,2],[4,6],[6,0],[5,4],[1,0]]};
const FC={T:'#22201c',S:'#4f6d7a',D:'#b0664a'};
S.gp=[];
const gq=(ri,q)=>S.tet?({'':ri===7||(S.mode==='menor'&&ri===10)?'7':'7M',m:'m7','°':'m7b5'}[q]??q):q;
const gmapSVG=()=>{const N=GPOS[S.mode],p=S.gp;let s=`<svg viewBox="0 -10 560 370" class="gmap" role="img" aria-label="Mapa dos graus"><defs><marker id="ga" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#a69d8f"/></marker><marker id="gb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#5b3f86"/></marker></defs>`;
 s+=`<line x1="110" y1="175" x2="540" y2="175" stroke="#e2dbcf" stroke-width="2"/>`;[[0,1],[0,2]].forEach(([a,b])=>s+=`<line x1="${N[a][2]}" y1="${N[a][3]}" x2="${N[b][2]}" y2="${N[b][3]}" stroke="#d9d0c2" stroke-width="3"/>`);
 const arc=(a,b,col,mk,w)=>{const A=N[a],B=N[b],dx=B[2]-A[2],dy=B[3]-A[3],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,x1=A[2]+ux*(A[4]+4),y1=A[3]+uy*(A[4]+4),x2=B[2]-ux*(B[4]+7),y2=B[3]-uy*(B[4]+7),cx=(x1+x2)/2-uy*26,cy=(y1+y2)/2+ux*26;return `<path d="M${x1},${y1} Q${cx},${cy} ${x2},${y2}" fill="none" stroke="${col}" stroke-width="${w}" ${col==='#bdb3a4'?'stroke-dasharray="5 5"':''} marker-end="url(#${mk})"/>`};
 GCOM[S.mode].forEach(([a,b])=>s+=arc(a,b,'#bdb3a4','ga',1.5));for(let k=1;k<p.length;k++)s+=arc(p[k-1],p[k],'#5b3f86','gb',3.2);
 N.forEach(([ri,q,x,y,r,f,d],i)=>{const c=ch(ri,gq(ri,q)),on=p[p.length-1]===i,big=r>35;s+=`<g class="gn" data-act="gnode" data-i="${i}" tabindex="0" role="button" aria-label="${d} grau, ${c.name}"><circle cx="${x}" cy="${y}" r="${r}" fill="${on?FC[f]:'#fff'}" stroke="${FC[f]}" stroke-width="${big?3.5:2.2}" ${q==='°'?'stroke-dasharray="5 4"':''}/><text x="${x}" y="${y-(big?4:2)}" text-anchor="middle" font-size="${big?22:15}" font-weight="800" fill="${on?'#fff':FC[f]}">${d}</text><text x="${x}" y="${y+(big?18:15)}" text-anchor="middle" font-size="${big?15:12}" font-weight="700" fill="${on?'#fff':'#3a362f'}">${c.name}</text></g>`});
 s+=`<text x="58" y="171" text-anchor="end" font-size="13" font-weight="800" fill="#22201c">TÔNICA</text><text x="58" y="187" text-anchor="end" font-size="11" fill="#8f877a">repouso</text><text x="430" y="66" font-size="13" font-weight="800" fill="${FC.S}">▲ SOBE</text><text x="390" y="296" font-size="13" font-weight="800" fill="${FC.D}">▼ CAI</text>`;
 return s+'</svg>'};
const gmapBlock=()=>`<h3>Mapa dos graus: quem vai para onde</h3><p class="note">Cada grau tem uma <b>função</b>: <b style="color:${FC.T}">repouso</b> (tônica), <b style="color:${FC.S}">afastamento</b> (subdominante) ou <b style="color:${FC.D}">tensão</b> (dominante). Clique nos círculos para ouvir e montar um caminho. As setas tracejadas são os caminhos mais comuns.</p>
 <div class="gsvg" id="gmap">${gmapSVG()}</div><div class="gpath" id="gpath">${gpathHTML()}</div>`;
const gpathHTML=()=>{const N=GPOS[S.mode];return `<b>Seu caminho:</b> ${S.gp.length?S.gp.map(i=>chName(N[i][0],gq(N[i][0],N[i][1]))).join(' → '):'<span class="note">clique nos círculos em ordem</span>'} <span class="row" style="display:inline-flex;margin-left:6px"><button class="btn pri sm" data-act="gplay" ${S.gp.length?'':'disabled'}>▶ Tocar o caminho</button><button class="btn sm" data-act="gclr">Limpar</button></span>`};
const gOn={gnode:b=>{const N=GPOS[S.mode],i=+b.dataset.i;S.gp.push(i);if(S.gp.length>12)S.gp.shift();pick(ch(N[i][0],gq(N[i][0],N[i][1])));document.getElementById('gmap').innerHTML=gmapSVG();document.getElementById('gpath').innerHTML=gpathHTML()},
 gclr:()=>{stopSeq();S.gp=[];document.getElementById('gmap').innerHTML=gmapSVG();document.getElementById('gpath').innerHTML=gpathHTML()},
 gplay:b=>{if(SEQ&&SEQ.owner==='gmap'){stopSeq();return}const N=GPOS[S.mode];playSeq(S.gp.map(i=>({c:ch(N[i][0],gq(N[i][0],N[i][1])),d:4})),{bpm:S.bpm,style:INST.defStyle,drums:S.drums,btn:b,owner:'gmap'})}};

/* ========== acordes de passagem ========== */
S.pf=0;S.pt=3;
const pasFor=i=>{const T=HOME()[i],tr=T.ri,tt=triOf(T.q);if(tt==='°')return null;const tm=tt==='m',of=x=>i===0?x:x+'/'+roman(tr,tt);
 const tL=LETS.indexOf(ch(tr,T.q).name[0]),tonL=LETS.indexOf(tonicName()[0]),rel=d=>((tL-tonL+d)%7+7)%7;
 return {tm,V:{ri:tr+7,q:'7',dl:rel(4),lab:of('V7')},II:{ri:tr+2,q:tm?(S.tet?'m7b5':'°'):(S.tet?'m7':'m'),dl:rel(1),lab:of(tm?'II°':'IIm')},D:{ri:tr+11,q:'dim7',dl:rel(6),lab:'°7'},SB:{ri:tr+1,q:'7',dl:rel(1),lab:of('SubV7')}}};
const pasList=(fi,ti)=>{const H=HOME(),F=H[fi],T=H[ti],X=pasFor(ti),a=c=>({ri:c.ri,q:c.q,lab:roman(c.ri,c.q),anc:1}),f=a(F),t=a(T),N=c=>ch(c.ri,c.q,c.dl),fN=N(f).name,tN=N(t).name,out=[];
 const up=(ti-fi+7)%7,dn=(fi-ti+7)%7,dir=up<=dn?1:-1,steps=Math.min(up,dn);
 if(X){const V=N(X.V);out.push({k:'v',t:'Dominante do alvo (V7)',tag:'o mais usado',seq:[f,X.V,t],d:`O V7 de ${tN} é <b>${V.name}</b>. A nota <b>${V.names[1]}</b> fica meio tom abaixo de ${N(t).names[0]} e sobe até ele: é a sensação de chegada.${ti?` Como prepara outro acorde que não é o I, chama-se <b>dominante secundária</b>.`:''}`});
  out.push({k:'25',t:'II–V do alvo ("2-5-1")',tag:'jazz, MPB e louvor',seq:[f,X.II,X.V,t],d:`<b>${N(X.II).name} → ${V.name}</b> são o II e o V ${ti?`do tom de ${tN}`:'do próprio tom'}. A música "visita" ${tN} e chega com mais força.`});
  out.push({k:'dim',t:'Diminuto de passagem',tag:'hinos e choro',seq:[f,X.D,t],d:`<b>${N(X.D).name}</b> fica meio tom abaixo de ${tN} e sobe até ele. É quase um ${V.name} sem a fundamental.`});
  out.push({k:'sub',t:'Trítono (jazz)',tag:'sofisticado',seq:[f,X.SB,t],d:`<b>${N(X.SB).name}</b> fica meio tom acima de ${tN} e desce até ele. Tem as mesmas notas tensas de ${V.name}.`});
  if(ti===0&&S.mode==='maior')out.push({k:'emp',t:'Empréstimo antes do I',tag:'"amém"',seq:[f,{ri:5,q:S.tet?'m7':'m',lab:'IVm'},{ri:10,q:'7',lab:'♭VII7'},t],d:`<b>${chName(5,'m')}</b> (o "amém triste") e <b>${chName(10,'7')}</b> vêm do modo menor e chegam no ${tN} sem usar o V.`})}
 else out.push({k:'cd',t:'Diminuto cromático',tag:'desliza',seq:[f,{ri:T.ri-1,q:'dim7',lab:'°7'},t],d:`${tN} é diminuto: chegue nele deslizando outro diminuto meio tom abaixo. Depois ele pede o I.`});
 if(steps>=2){const mids=[];for(let k=1;k<steps;k++)mids.push(a(H[(fi+dir*k+7)%7]));out.push({k:'walk',t:'Baixo caminhando',tag:'o mais simples',seq:[f,...mids,t],d:`O baixo ${dir>0?'sobe':'desce'} pela escala: <b>${[f,...mids,t].map(c=>N(c).names[0]).join(' → ')}</b>, com o acorde do campo em cada nota.`})}
 return out};
const pasBlock=()=>{const H=HOME(),deg=(act,sel)=>`<div class="pdeg">${H.map((c,i)=>`<button data-act="${act}" data-i="${i}" aria-pressed="${i===sel}"><small>${roman(c.ri,c.q)}</small><b>${chName(c.ri,c.q)}</b></button>`).join('')}</div>`;const O=S.pf===S.pt?[]:pasList(S.pf,S.pt);
 return `<div class="plbl">Sai de</div>${deg('pfrom',S.pf)}<div class="plbl">Vai para</div>${deg('pto',S.pt)}
 ${S.pf===S.pt?'<p class="note">Escolha dois acordes diferentes.</p>':`<div class="pcards">${O.map((o,k)=>`<div class="pcard"><div class="ph3"><b>${o.t}</b><span class="ptag">${o.tag}</span></div><div class="seq pseq" data-seq="ps${k}">${o.seq.map(c=>`<span class="${c.anc?'':'bw'}" data-ri="${c.ri}" data-q="${c.q}" ${c.dl!=null?`data-dl="${c.dl}"`:''}>${chName(c.ri,c.q,c.dl)}<i>${c.lab}</i></span>`).join('<em>→</em>')}</div><p>${o.d}</p><div class="row"><button class="btn sm" data-act="prun" data-k="${k}" data-m="a">▶ Sem passagem</button><button class="btn pri sm" data-act="prun" data-k="${k}" data-m="b">▶ Com passagem</button></div></div>`).join('')}</div>`}`};
const pOn={pfrom:b=>{S.pf=+b.dataset.i;keepY(render);const H=HOME();pick(ch(H[S.pf].ri,H[S.pf].q))},pto:b=>{S.pt=+b.dataset.i;keepY(render);const H=HOME();pick(ch(H[S.pt].ri,H[S.pt].q))},
 prun:b=>{const o=pasList(S.pf,S.pt)[+b.dataset.k],own='pr'+b.dataset.k+b.dataset.m;if(SEQ&&SEQ.owner===own){stopSeq();return}const sq=b.dataset.m==='a'?[o.seq[0],o.seq[o.seq.length-1]]:o.seq,n=sq.length-2,du=b.dataset.m==='a'?[4,4]:n===1?[2,2,4]:n===2?[2,1,1,4]:[1,...Array(n).fill(1),4],mp=b.dataset.m==='a'?[0,o.seq.length-1]:sq.map((_,i)=>i);
  playSeq(sq.map((c,i)=>({c:ch(c.ri,c.q,c.dl),d:du[i]})),{bpm:84,style:'bloco',btn:b,owner:own,cb:ci=>document.querySelectorAll(`[data-seq="ps${b.dataset.k}"] span`).forEach((s,k)=>s.classList.toggle('play',ci>=0&&k===mp[ci]))})}};

/* ========== hinos ========== */
const HINOS=[{"n":"Mais Perto Quero Estar","num":187,"key":7,"meter":"3/4","bpm":107,"pk":0},{"n":"Alvo Mais Que a Neve","num":39,"key":9,"meter":"3/4","bpm":80,"pk":1},{"n":"Rude Cruz","key":10,"meter":"3/4","bpm":93,"pk":1},{"n":"Sou Feliz com Jesus","key":1,"meter":"4/4","bpm":100,"pk":1},{"n":"Santo! Santo! Santo!","key":2,"meter":"4/4","bpm":110,"pk":0},{"n":"Que Amigo Temos em Jesus","key":5,"meter":"4/4","bpm":100,"pk":0},{"n":"Rocha Eterna","key":10,"meter":"3/4","bpm":113,"pk":2},{"n":"Preciso de Ti","key":8,"meter":"3/4","bpm":80,"pk":1},{"n":"Graça Excelsa","key":7,"meter":"3/4","bpm":100,"pk":1}];
const melParse=txt=>{const ev=[];let pos=0;txt.split(/\s+/).filter(Boolean).forEach(tok=>{const[n,d]=tok.split(':'),ds=Math.max(1,Math.round(parseFloat(d)*2));if(n==='-'){pos+=ds;return}const m=n.match(/^([A-G])([#b]?)(\d)$/);if(!m){pos+=ds;return}ev.push({s:pos,d:ds,m:12*(+m[3]+1)+NATPC[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)});pos+=ds});return ev};
S.hy=0;S.hmel=true;
const hymnBlock=(styles)=>{const h=HINOS[S.hy],D=HDATA[S.hy];return `<div class="ctl"><label>Hino <select data-x="hymn">${HINOS.map((x,k)=>`<option value="${k}" ${k===S.hy?'selected':''}>${x.num?x.num+' · ':''}${x.n}</option>`).join('')}</select></label>${styles||''}<label class="ck"><input type="checkbox" data-x="hmel" ${S.hmel?'checked':''}> Melodia</label><label class="ck"><input type="checkbox" data-x="drums" ${S.drums?'checked':''}> Bateria</label></div>
 <p class="note">Tom original: <b>${KEYN[h.key]} maior</b> · compasso ${h.meter} · ${h.bpm} bpm. Ao escolher o hino, o tom do site muda para o tom dele.</p>
 <div class="seq hseq" data-seq="hy">${D.o.map(([r,q],k)=>`<span data-ri="${r}" data-q="${tetQ(r,q)}">${chName(r,tetQ(r,q))}<i>${D.od[k]}</i></span>`).join('')}</div>
 <div class="row"><button class="btn pri" data-act="hplay">▶ Tocar o hino</button></div>`};
const hymnPlay=(b,style)=>{if(SEQ&&SEQ.owner==='hy'){stopSeq();return}const h=HINOS[S.hy],D=HDATA[S.hy],mt=h.meter==='4/4'?4:3;if(S.key!==h.key||S.mode!=='maior'){S.key=h.key;S.mode='maior';saveKey();renderBar();keepY(render);b=document.querySelector('[data-act="hplay"]')}
 const mel=S.hmel?melParse(D.mel).map(e=>({...e,s:e.s-Math.round(h.pk*2)})):null;
 playSeq(D.o.map(([r,q],k)=>({c:ch(r,tetQ(r,q)),d:D.od[k]})),{bpm:h.bpm,meter:mt,style:style(mt),drums:S.drums,mel,pk:mel?h.pk:0,btn:b,owner:'hy',cb:ci=>document.querySelectorAll('[data-seq="hy"] span').forEach((s,k)=>{s.classList.toggle('play',k===ci);if(k===ci&&ci>=0&&s.offsetParent)s.scrollIntoView({block:'nearest',inline:'nearest'})})})};

/* ========== teste rápido e resumo ========== */
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const mq=(q,ok,bad,why='')=>({q,ok,why,opts:shuf([ok,...[...new Set(bad)].filter(x=>x!==ok).slice(0,3)])});
let QZ=null;const QP=new Set();try{JSON.parse(ls('quiz')||'[]').forEach(x=>QP.add(x))}catch(e){}
const quizEnsure=()=>{const P=PH[S.phase];if(QZ&&QZ.p===S.phase&&QZ.k===S.key+S.mode)return QZ;const pool=P.quiz?P.quiz():[];QZ={p:S.phase,k:S.key+S.mode,items:shuf(pool).slice(0,4),ans:[]};return QZ};
const quizHTML=()=>{const z=quizEnsure();if(!z.items.length)return '';const n=z.ans.filter(a=>a!=null).length,ok=z.ans.filter((a,i)=>a===z.items[i].ok).length,need=Math.ceil(z.items.length*.75);
 return `<div class="quiz" id="quiz"><h3>✍️ Teste rápido</h3><p class="note">Acerte ${need} de ${z.items.length} para liberar "Fase concluída".</p>${z.items.map((it,i)=>`<div class="qz"><b>${i+1}. ${it.q}</b><div class="qzo">${it.opts.map(o=>{const a=z.ans[i],cls=a==null?'':o===it.ok?'ok':o===a?'bad':'';return `<button class="btn ${cls}" data-act="qa" data-i="${i}" data-o="${esc(o)}" ${a!=null?'disabled':''}>${o}</button>`}).join('')}</div>${z.ans[i]!=null?`<p class="qzw">${z.ans[i]===it.ok?'✔ Certo!':'✘ Resposta: '+it.ok+'.'} ${it.why}</p>`:''}</div>`).join('')}
 ${n===z.items.length?`<div class="qzr">${ok>=need?`✔ ${ok} de ${z.items.length}. Fase liberada!`:`${ok} de ${z.items.length}. Revise e tente de novo.`}<button class="btn sm" data-act="qnew">Novas perguntas</button></div>`:''}</div>`};
const qOn={qa:b=>{const z=quizEnsure(),i=+b.dataset.i;z.ans[i]=b.dataset.o;const need=Math.ceil(z.items.length*.75);if(z.ans.filter(a=>a!=null).length===z.items.length&&z.ans.filter((a,k)=>a===z.items[k].ok).length>=need){QP.add(S.phase);ls('quiz',JSON.stringify([...QP]))}const y=scrollY;document.getElementById('quiz').outerHTML=quizHTML();document.getElementById('navb').outerHTML=navHTML();scrollTo(0,y)},
 qnew:()=>{QZ=null;const y=scrollY;document.getElementById('quiz').outerHTML=quizHTML();scrollTo(0,y)},
 qskip:()=>{QP.add(S.phase);ls('quiz',JSON.stringify([...QP]));document.getElementById('navb').outerHTML=navHTML()},
 done:()=>{S.done.has(S.phase)?S.done.delete(S.phase):S.done.add(S.phase);ls('done',JSON.stringify([...S.done]));keepY(render)}};
const navHTML=()=>{const can=!PH[S.phase].quiz||QP.has(S.phase);return `<div class="navb" id="navb">${S.phase>0?`<button class="btn" data-go="${S.phase-1}">← ${PH[S.phase-1].t}</button>`:'<span></span>'}<span class="row"><button class="btn ${S.done.has(S.phase)?'ok':''}" data-act="done" ${can?'':'disabled'}>${S.done.has(S.phase)?'✓ Fase concluída':'Marcar como concluída'}</button>${can?'':'<button class="lnk" data-act="qskip">pular o teste</button>'}</span>${S.phase<PH.length-1?`<button class="btn pri" data-go="${S.phase+1}">${PH[S.phase+1].t} →</button>`:'<span></span>'}</div>`};
const navBtns=()=>{const P=PH[S.phase],sum=P.sum?P.sum():null;return `${sum?`<div class="recap"><h3>📌 O que lembrar</h3><ul>${sum.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}${P.quiz?quizHTML():''}${navHTML()}`};

/* ========== montagem da página ========== */
let PH=[],LEVELS=[];
const keepY=fn=>{const y=scrollY;fn();const k=()=>{if(Math.abs(scrollY-y)>2)scrollTo(0,y)};k();requestAnimationFrame(()=>{k();requestAnimationFrame(k)});setTimeout(k,80);setTimeout(k,250)};
const saveKey=()=>{ls('key',S.key);ls('mode',S.mode);ls('tet',S.tet)};
const renderBar=()=>{document.getElementById('keys').innerHTML=KEYN.map((n,k)=>`<button class="key" data-k="${k}" aria-pressed="${S.key===k}">${S.mode==='menor'?MINN[k]:n}</button>`).join('');
 document.querySelectorAll('[data-x="mode"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.mode));document.querySelectorAll('.tog button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.t===S.tet))};
const renderTrack=()=>{document.getElementById('track').innerHTML=LEVELS.map(([n,ids])=>`<div class="lvl"><span>${n}</span>${ids.map(i=>`<button class="ph ${S.done.has(i)?'done':''}" data-go="${i}" aria-current="${i===S.phase}"><em>${S.done.has(i)?'✓':i+1}</em>${PH[i].t}</button>`).join('')}</div>`).join('')};
const render=()=>{const P=PH[S.phase];document.getElementById('stage').innerHTML=`<div class="kick">Fase ${S.phase+1} · ${P.lvl}</div>`+P.r();renderTrack();if(P.after)P.after();if(INST.afterRender)INST.afterRender()};
const go=i=>{stopSeq();cpopClose();S.phase=i;ls('last',i);QZ=null;render();const st=document.getElementById('track');window.scrollTo({top:st.getBoundingClientRect().top+scrollY-60,behavior:'smooth'})};
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){go(+g.dataset.go);return}
 const k=e.target.closest('.key[data-k]');if(k){stopSeq();S.key=+k.dataset.k;saveKey();renderBar();keepY(render);if(INST.onKey)INST.onKey();return}
 const t=e.target.closest('.tog button');if(t){S.tet=+t.dataset.t;saveKey();renderBar();keepY(render);return}
 const x=e.target.closest('[data-x]');if(x&&x.tagName==='BUTTON'){const v=x.dataset.x;if(v==='mode'){stopSeq();S.mode=x.dataset.v;S.gp=[];saveKey();renderBar();keepY(render);if(INST.onKey)INST.onKey();return}}
 const a=e.target.closest('[data-act]');if(a){const fn=(PH[S.phase].on||{})[a.dataset.act]||gOn[a.dataset.act]||pOn[a.dataset.act]||qOn[a.dataset.act]||(INST.on||{})[a.dataset.act];if(fn){fn(a,e);return}}
 const c=e.target.closest('[data-ri][data-q]');if(c){pick(ch(+c.dataset.ri,c.dataset.q,c.dataset.dl!=null?+c.dataset.dl:undefined));return}});
document.addEventListener('change',e=>{const x=e.target.closest('[data-x]');if(!x)return;const v=x.dataset.x;
 if(v==='style'){S.style=x.value;ls('style',x.value)}else if(v==='drums'){S.drums=x.checked;ls('drums',x.checked?'1':'0');document.querySelectorAll('[data-x="drums"]').forEach(y=>y.checked=S.drums)}
 else if(v==='hymn'){stopSeq();S.hy=+x.value;keepY(render)}else if(v==='hmel'){S.hmel=x.checked}
 else if(INST.change)INST.change(v,x)});
document.addEventListener('input',e=>{const x=e.target.closest('[data-x="bpm"]');if(x){S.bpm=+x.value;ls('bpm',x.value);const s=document.getElementById('bpmv');if(s)s.textContent=x.value}});
document.addEventListener('mousedown',e=>{if(e.target.closest('.gmap [tabindex],.pdeg button,.seg button'))e.preventDefault()});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('g[tabindex]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
let HDATA=[];
const boot=cfg=>{PH=cfg.phases;LEVELS=cfg.levels;HDATA=cfg.hymns||[];if(S.phase>=PH.length)S.phase=0;
 document.getElementById('app').innerHTML=`<div class="wrap"><header><nav class="env" aria-label="Instrumento"><a href="index.html">🎸 Violão e guitarra</a><a href="teclado.html" ${PAGE.id==='kb'?'aria-current="page"':''}>🎹 Teclado</a><a href="baixo.html" ${PAGE.id==='bx'?'aria-current="page"':''}>Baixo</a></nav><h1>${cfg.title}</h1><p class="lead">${cfg.lead}</p></header></div>
 <div class="bar"><div class="wrap barin"><span class="lb">Tom</span><div class="keys" id="keys"></div><div class="seg" role="group" aria-label="Maior ou menor"><button data-x="mode" data-v="maior">Maior</button><button data-x="mode" data-v="menor">Menor</button></div><div class="tog seg" role="group" aria-label="Tipo de acorde"><button data-t="0">Tríades</button><button data-t="1">Tétrades</button></div></div></div>
 <div class="wrap"><section class="sim" id="sim">${INST.top()}</section><nav class="track" id="track" aria-label="Fases"></nav><main class="stage" id="stage"></main></div>
 <div id="cpop" class="cpop" role="dialog" aria-label="Acorde" hidden></div>`;
 renderBar();INST.init();render()};
