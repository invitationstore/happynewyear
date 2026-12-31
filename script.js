const $=s=>document.querySelector(s),pages=[...document.querySelectorAll('.page')];let cur=0,fw;
function show(n){cur=n;pages.forEach((p,i)=>p.classList.toggle('on',i===n));scrollTo(0,0);$('#vid').pause();clearInterval(fw);if(n===4){burst();fw=setInterval(burst,1100)}}
document.querySelectorAll('.next').forEach(b=>b.onclick=()=>{show(cur+1);if(cur===1&&!started)music()});
$('#again').onclick=()=>show(1);
$('#env').onclick=e=>{const v=e.currentTarget;v.classList.add('open');setTimeout(()=>{v.hidden=true;pages[1].querySelectorAll('.card,.next').forEach(x=>x.hidden=false)},1100)};
function burst(){const x=15+Math.random()*70,y=10+Math.random()*40,c=['#ff6fa8','#b695ea','#e0a080','#ffd36e'][Math.random()*4|0];for(let i=0;i<18;i++){const s=document.createElement('i'),a=i/18*6.283;s.className='spark';s.style.cssText=`left:${x}vw;top:${y}vh;background:${c}`;document.body.append(s);s.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*80}px,${Math.sin(a)*80+25}px)`,opacity:0}],{duration:1000,easing:'ease-out'}).onfinish=()=>s.remove()}}
[['rise','💗',8],['fall','',10],['star','✦',16]].forEach(([c,t,n])=>{for(let i=0;i<n;i++){const s=document.createElement('span');s.className='fx '+c;s.textContent=t;const d=c==='star'?1+Math.random()*2:8+Math.random()*8;s.style.cssText=`left:${Math.random()*95}%;animation-duration:${d}s;animation-delay:-${Math.random()*d}s;opacity:.7`;if(c==='star')s.style.top=Math.random()*95+'%';$('#sky').append(s)}});
// music: your mp3 if present, otherwise a soft built-in melody
const song=new Audio();song.loop=true;let started=false,playing=false,muted=false,useSynth=false,ctx,gain,timer,k=0;
const notes=[523,659,784,659,587,698,880,698,494,587,784,587,523,659,1047,784];
function note(){const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.frequency.value=notes[k++%notes.length];g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+1.2);o.connect(g).connect(gain);o.start(t);o.stop(t+1.3)}
function synth(){useSynth=true;clearInterval(timer);if(playing){ctx.resume();timer=setInterval(note,480)}}
function music(){started=true;playing=!playing;$('#mplay').textContent=playing?'⏸':'🎵';
if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.connect(ctx.destination)}ctx.resume();
if(useSynth)return synth();
if(playing)song.play().catch(()=>{if(playing&&song.error)synth()});else song.pause()}
song.onerror=()=>{if(playing)synth();else useSynth=true};
$('#mplay').onclick=music;
$('#mute').onclick=()=>{muted=!muted;song.muted=muted;if(gain)gain.gain.value=muted?0:1;$('#mute').textContent=muted?'🔇':'🔊'};
const v=$('#vid'),pb=$('#play');
pb.onclick=v.onclick=()=>v.paused?v.play().catch(()=>{}):v.pause();
v.onplay=()=>{pb.textContent='⏸ Pause';if(playing)music()};v.onpause=()=>pb.textContent='▶ Play';
v.onerror=()=>$('#novid').hidden=false;
const big=$('#big');big.querySelector('button').onclick=()=>big.close();
const fallback={photos:['My favourite person','Us ❤️','That smile','Mge manika','Still together','More to come'].map((c,i)=>({src:`assets/photo${i+1}.jpg`,caption:c})),video:'assets/video.mp4',music:'assets/music.mp3'};
function load(d){song.src=d.music;v.src=d.video;d.photos.forEach((p,i)=>{const f=document.createElement('figure'),im=new Image(),c=document.createElement('figcaption');f.tabIndex=0;f.style.animationDelay=i*.15+'s';im.alt=c.textContent=p.caption;
im.onerror=()=>{im.onerror=null;im.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#f8dce8"/><text x="200" y="270" font-size="60" text-anchor="middle" fill="#a8456a">photo ${i+1} ♥</text></svg>`)};im.src=p.src;
f.append(im,c);f.onclick=f.onkeydown=e=>{if(e.key&&e.key!=='Enter')return;big.querySelector('img').src=im.src;big.querySelector('p').textContent=p.caption;big.showModal()};$('#gallery').append(f)})}
fetch('content.json').then(r=>r.json()).catch(()=>fallback).then(load);
