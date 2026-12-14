'use strict';
// A small original electric-piano loop with brushed percussion. No audio files needed.
const Sound=(()=>{
 let ac,master,music,noise,next=0,step=0,sfx=true,bgm=true,urgent=false,paused=true;
 const freq=n=>440*2**((n-69)/12);
 function unlock(){
   if(!ac){
     const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
     ac=new C();
     master=ac.createGain();master.gain.value=.46;master.connect(ac.destination);
     music=ac.createGain();music.connect(master);
     noise=ac.createBuffer(1,ac.sampleRate*.25,ac.sampleRate);
     let data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
     setInterval(schedule,45);
   }
   if(ac.state==='suspended')ac.resume().catch(()=>{});
   volume()
 }
 function volume(){if(ac)music.gain.setTargetAtTime(bgm&&!paused?.72:0,ac.currentTime,.035)}
 function configure(settings,stop){
   sfx=settings.sfx;bgm=settings.music;paused=stop;volume()
 }
 function note(f,delay,len,gain,type='sine',to=0,bus=master){
   if(!ac||(!sfx&&bus===master))return;
   let o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime+delay;
   o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len*.78);
   a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(gain,t+.011);
   a.gain.exponentialRampToValueAtTime(.0001,t+len);
   o.connect(a);a.connect(bus);o.start(t);o.stop(t+len+.02)
 }
 function brush(delay,cut,gain,length,bus){
   let o=ac.createBufferSource(),filter=ac.createBiquadFilter(),a=ac.createGain(),t=ac.currentTime+delay;
   o.buffer=noise;filter.type='bandpass';filter.frequency.value=cut;
   a.gain.setValueAtTime(gain,t);a.gain.exponentialRampToValueAtTime(.0001,t+length);
   o.connect(filter);filter.connect(a);a.connect(bus);o.start(t);o.stop(t+length)
 }
 const chords=[[50,57,60,65,69],[43,55,59,62,69],[48,55,59,64,67],[45,55,60,64,71]];
 const tune=[76,0,0,72,0,69,0,0,0,71,74,0,69,0,67,0,64,0,0,67,0,71,0,0,0,72,0,71,69,0,0,0];
 function schedule(){
   if(!ac||paused||!bgm||ac.state!=='running')return;
   if(next<ac.currentTime)next=ac.currentTime+.02;
   while(next<ac.currentTime+.12){
     let d=next-ac.currentTime,beat=step%8,ch=chords[Math.floor(step/8)%4];
     if(urgent){
       note(beat%2?147:110,d,.19,.17,'triangle',90,music);
       note(beat%2?233:220,d,.2,.065,'sine',0,music)
     }else{
       if(beat===0||beat===5){
         ch.slice(1).forEach((n,j)=>note(freq(n),d+.036*j,beat===0?2.4:1.25,.085,'sine',0,music));
         note(freq(ch[0]-12),d,1.75,.22,'triangle',0,music)
       }
       let n=tune[(step+(Math.floor(step/32)%2)*8)%32];
       if(n)note(freq(n),d+.019,.86,.063,'sine',0,music);
       if(!beat||beat===4)note(120,d,.33,.21,'sine',38,music);
       if(beat%4===2)brush(d,1200,.09,.19,music);
       if(beat%2)brush(d,6200,.021,.08,music)
     }
     next+=urgent?.19:beat%2?.365:.42;step++
   }
 }
 function fx(id,n=0){
   if(!ac||!sfx)return;
   const chime=(notes,spacing=.085,vol=.15)=>notes.forEach((f,i)=>note(freq(f),i*spacing,.35,vol,'triangle'));
   switch(id){
     case 'click':note(590,0,.082,.13,'sine',810);break;
     case 'start':chime([60,64,67,72]);break;
     case 'pop':note(380+n*12,0,.14,.24,'sine',960+n*32);note(770,.07,.13,.11,'sine',1340);chime([79+n%5,84+n%5],.1,.08);break;
     case 'splash':note(340,0,.12,.1,'sine',590);brush(0,1850,.072,.13,master);break;
     case 'koi':chime([79,83,88],.085,.07);break;
     case 'rare':chime([72,76,79,83,86,91],.062);break;
     case 'alarm':note(590,0,.22,.16,'triangle',700);note(590,.21,.22,.14,'triangle',740);break;
     case 'step':note(115,0,.21,.28,'sine',39);brush(.02,370,.46,.18,master);break;
     case 'safe':chime([67,72]);break;
     case 'bad':chime([54,52,49,41],.13,.25);break;
     case 'end':chime([60,64,67,71,72,79],.14);break;
     case 'item':chime([74,78,81]);break
   }
 }
 return {unlock,configure,fx,tension:flag=>{urgent=flag}};
})();
