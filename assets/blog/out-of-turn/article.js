(() => {
  const button = document.getElementById('reading-theme');
  const root = document.documentElement;
  const sync = () => {
    const dark = root.dataset.theme === 'dark';
    button.textContent = dark ? 'Light mode' : 'Dark mode';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#161d20' : '#fffefb';
  };
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (_) {}
    sync();
  });
  sync();
  button.hidden = false;
})();
(()=>{"use strict";
const render = (function(){const module={exports:{}};
function renderPlate(spec,t=1,scale=1,video=false) {
 const W=720,H=spec.h,INK='#142b36',BLUE='#20579b',INDIGO='#173f76',RUST='#af4525',RED='#d4542c',PALE='#faf8f2',MUTED='#52646b',RULE='#c9c9c1',LIGHT='#e8e5dd',SCRIPT='Baskerville',TYPE='Avenir Next',MONO='Menlo';
 const clamp=x=>Math.min(1,Math.max(0,x)),ramp=(x,a,b)=>clamp((x-a)/(b-a)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
 const f=x=>Math.round(x*100)/100,xml=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 let a=[],n=0,svg=x=>a.push(x);
 function path(d,c=INK,w=1.8,o=1,extra=''){svg('<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+f(o)+'" '+extra+'/>')}
 function line(x,y,b,v,c=RULE,w=1,o=1,dash=''){path('M'+f(x)+' '+f(y)+'L'+f(b)+' '+f(v),c,w,o,dash?'stroke-dasharray="'+dash+'"':'')}
 function dot(x,y,r,c=INK,edge='none',w=1){svg('<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+w+'"/>')}
 function family(font){return font===TYPE?"Avenir Next, Avenir, Helvetica Neue, Arial, sans-serif":font===SCRIPT?"Baskerville, Georgia, serif":font===MONO?"Menlo, Consolas, monospace":font}
 function txt(x,y,s,size=22,weight=500,col=INK,anchor='start',font=TYPE,style='normal',space=0){svg('<text x="'+f(x)+'" y="'+f(y)+'" fill="'+col+'" text-anchor="'+anchor+'" font-family="'+family(font)+'" font-weight="'+weight+'" font-size="'+size+'" font-style="'+style+'" letter-spacing="'+space+'">'+xml(s)+'</text>')}
 function it(x,y,s,size=26,col=INK,anchor='start'){txt(x,y,s,size,400,col,anchor,SCRIPT,'italic')}
 function tag(x,y,s,col=MUTED,size=16,anchor='start'){txt(x,y,s,size,650,col,anchor,TYPE,'normal',.9)}
 function arrow(x,y,deg,c=INK,s=9){svg('<path transform="translate('+f(x)+' '+f(y)+') rotate('+f(deg)+')" d="M0 0L-'+s+' -'+s*.52+' L-'+s+' '+s*.52+'Z" fill="'+c+'"/>')}
 function pulse(x,y,r=5,c=BLUE){dot(x,y,r+2.4,PALE);dot(x,y,r,c)}
 function hollow(x,y,r=5,c=BLUE){dot(x,y,r+1,PALE,c,2.4)}
 function box(x,y,w,h,fill=PALE,stroke=RULE,sw=1.5,rx=9,op=1){svg('<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(Math.max(0,w))+'" height="'+f(Math.max(0,h))+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'" opacity="'+f(op)+'"/>')}
 function group(o,fn){if(o<=0)return;svg('<g opacity="'+f(clamp(o))+'">');fn();svg('</g>')}
 function clip(x,y,w,h,fn){if(w<=0||h<=0)return;const id='oo-'+spec.id+'-'+(++n);svg('<defs><clipPath id="'+id+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/></clipPath></defs><g clip-path="url(#'+id+')">');fn();svg('</g>')}
 function travel(x1,y1,x2,y2,u,c=BLUE,r=5){if(u>=0&&u<1)pulse(x1+(x2-x1)*u,y1+(y2-y1)*u,r,c)}
 function wave(x1,x2,y,amp=19,c=BLUE,progress=1,seed=0){
 const {sin,cos,PI}=Math;let steps=Math.floor((x2-x1)/3.6);if(steps<1)return;
 let d='';for(let j=0;j<=steps*clamp(progress);j++){let u=j/steps,x=f(x1+u*(x2-x1)),h=amp*Math.pow(Math.sin(u*PI),.56)*(.20+.48*(.5+.5*sin(j*.41+seed))+.32*(.5+.5*cos(j*1.77+seed*.3)));d+='M'+x+' '+f(y-h)+'V'+f(y+h)}
 if(d)path(d,c,2.2)}
 if(!video)svg('<svg viewBox="0 0 720 '+H+'" xmlns="http://www.w3.org/2000/svg" width="'+Math.round(720*scale)+'" height="'+Math.round(H*scale)+'">')
 box(0,0,W,H,PALE,'none',0,0);
 svg('<text x="33" y="56" fill="'+INK+'" font-family="'+family(SCRIPT)+'" font-weight="bold" font-size="'+(Math.min(spec.size||38,38))+'" letter-spacing="-.55">'+xml(spec.title)+'<tspan font-weight="normal" font-style="italic">'+xml(spec.italic||'')+'</tspan></text>');
 line(34,80,686,80,RULE,1.15);
 spec.draw({W,H,INK,BLUE,INDIGO,RUST,RED,PALE,MUTED,RULE,LIGHT,SCRIPT,TYPE,MONO,t,txt,it,tag,box,svg,xml,arrow,dot,pulse,hollow,path,line,clip,group,clamp,smooth,ramp,travel,wave},t);
 if(!video)svg('</svg>');return a.join('')
}
module.exports=renderPlate;

return module.exports})();
const items=[(function(){const module={exports:{}};
const updates={
 id:'updates',label:'One turn',title:'One turn, ',italic:'two missed updates',h:388,seconds:10,size:38,
 steps:['The agent reads the request and the page.','It starts working from v1.','The user asks for v2.','The page refreshes independently.','The agent is still working from v1.','It sends the outdated report.'],
 draw(k,t){
  const {BLUE,PALE,RUST,RED,MUTED,INK,RULE,LIGHT,txt,it,box,line,dot,pulse,hollow,path,group,clip,ramp,arrow,travel,smooth}=k;
  const z=t*6,progress=(a,b)=>smooth(ramp(z,a,b)),start=158,x=start+406*ramp(z,.65,4.98);
  for(const [label,y] of [['User',150],['Agent',230],['Page',310]]){
   txt(34,y+7,label,21,600,INK);if(y!==230)line(128,y,685,y,RULE,1.25);
  }
  it(144,127,'“Email the report.”',26,INK);
  txt(144,351,'Version 1',21,500,INK);
  for(const d of [1,-1]){
   const y=230-d*80;
   line(start,y+d*6,start,y+d*32,BLUE,1.85);
   arrow(start,y+d*34,d*90,BLUE,9);
   dot(start,y,5,BLUE);travel(start,y+d*3,start,y+d*30,progress(0,.65),BLUE,4.5)
  }
  box(128,196,434,68,BLUE,'none',0,6,.07);
  clip(128,195,x-127,70,()=>box(128,196,434,68,BLUE,'none',0,6,.08));
  for(const [xx,word] of [[193,'Read'],[341,'Reason'],[490,'Write']])txt(xx,238,word,22,600,BLUE,'middle');
  for(const xx of [258,421])path('M'+(xx-4)+' 222 l8 8 -8 8',BLUE,1.6,.64);
  if(z>.65&&z<4.99){line(143,263,x,263,BLUE,2.8);pulse(x,263,5,BLUE)}
  function missed(xx,d,a){
   const yy=230-d*80,amount=progress(a,a+.53);
   group(.16+.84*progress(a,a+.22),()=>{
    if(d===1)it(xx-12,127,'“Use v2 instead.”',26,RUST);else txt(xx,351,'Version 2',21,550,RUST,'middle');
    dot(xx,yy,5.5,RUST);
    line(xx,yy+5*d,xx,yy+d*(5+27*amount),RUST,1.8,1,'3 4');
    const edge=yy+d*34;
    if(amount<1&&amount>0)pulse(xx,yy+d*(5+27*amount),4,RUST);
    group(progress(a+.4,a+.66),()=>{dot(xx,edge,11,PALE);
     for(const j of [-1,1])line(xx-5.4,edge+5.4*j,xx+5.4,edge-5.4*j,RED,2.8);
    });
   })
  }
  missed(388,1,2);missed(485,-1,3);
  group(.20+.8*progress(4.78,5.21),()=>{
   line(562,230,585,230,RUST,1.8);arrow(588,230,0,RUST,8);
   box(594,196,92,68,RUST,'none',0,6);
   txt(640,237,'Send v1',20,600,PALE,'middle')
  })
 }
};
const scene={
 id:'scene',label:'Conversation',title:'Higgs ',italic:'under interruption',h:534,seconds:12,
 steps:['The camera samples once every six steps.','Higgs acknowledges the speaker.','A search begins while the user speaks.','Higgs starts to answer as results arrive.','The user interrupts. Higgs revises its plan.','Speech resumes before the back model replies.'],
 draw(k,t){
  const {txt,it,box,line,dot,pulse,hollow,arrow,group,clip,wave,path,BLUE,RUST,RED,INDIGO,INK,PALE,MUTED,LIGHT,RULE,ramp}=k;
  const l=167,dx=21.6,x=a=>l+a*dx,z=24*t;
  const row=(label,y)=>{txt(34,y+7,label,20,520,INK);for(let n=0;n<24;n++)box(x(n)+1,y-11,dx-2,22,LIGHT,'none',0,3)};
  const blocks=(i,n,y,c,style)=>{
   for(let j=i;j<i+n;j++)group(.23+.77*ramp(z,j-.25,j+.2),()=>{
    box(x(j)+1,y-11,dx-2,22,c,'none',0,3);
    if(style==='speech'){for(let a=-1;a<=1;a++){const h=2+4.8*Math.abs(Math.sin(j*1.77+a*4));line(x(j+.5)+a*4,y-h,x(j+.5)+a*4,y+h,PALE,1.5)}}
    if(style==='frame'){box(x(j)+4,y-5,dx-8,10,'none',PALE,1.35,1);dot(x(j+.5),y,2.2,PALE)}
   })
  };
  txt(34,125,'160 ms / step',18,500,MUTED);
  for(const a of [0,6,12,18,24]){
   const text=a===0?'0 s':(a*.16).toFixed(2)+' s';
   txt(x(a),125,text,17.5,500,MUTED,a===0?'start':a===24?'end':'middle');
   line(x(a),137,x(a),260,RULE,1,.76,'2 5');line(x(a),305,x(a),498,RULE,1,.76,'2 5')
  }
  row('User',166);blocks(0,12,166,RUST,'speech');blocks(15,4,166,RUST,'speech');
  row('Camera',205);for(const j of [0,6,12,18])blocks(j,1,205,RUST,'frame');
  row('Results',244);blocks(11,3,244,RUST);blocks(21,3,244,RUST);
  txt(x(12.5),280,'Search',18,550,RUST,'middle');txt(684,280,'Back model',18,550,RUST,'end');
  line(34,297,686,297,RULE,1.25);
  row('Higgs',323);blocks(3,3,323,BLUE,'speech');blocks(12,5,323,BLUE,'speech');blocks(20,4,323,BLUE,'speech');
  row('Face',362);for(let j=0;j<24;j++){group(.23+.77*ramp(z,j-.25,j+.2),()=>{const a=x(j+.5);dot(a,362,5.1,BLUE)})}
  row('Reasoning',401);for(let [a,n] of [[6,6],[15,3],[20,4]])blocks(a,n,401,BLUE);
  row('Tool call',440);blocks(9,2,440,INDIGO);
  row('Delegation',479);blocks(19,1,479,INDIGO);
  const c=x(15);
  group(.44+.56*ramp(z,14,15),()=>{line(c,146,c,497,RED,1.4,.85,'3 4');arrow(c,155,90,RED,8);it(c+11,281,'Cut-in',21,RUST)});
  if(t<.995){const b=x(z);line(b,137,b,259,INK,1.4,.76);line(b,305,b,500,INK,1.4,.76);pulse(b,138,4,INK);pulse(b,500,4,INK)}
 }};
module.exports=[updates,scene];

return module.exports})(),
(function(){const module={exports:{}};
'use strict';
// The first two traces share a schematic time axis. Only the duplex trace
// has a fixed cadence, with one input frame and one output frame per step.
function plate(mode,k,t){
 const {txt,box,line,arrow,wave,svg,travel,INK,RUST,MUTED,BLUE,RULE}=k;
 let y=mode===2?158:187;
 const p=(a,v,s,w=18,c=INK)=>txt(a,v,s,w,600,c,'middle');
 const link=(l,r,col)=>{line(l,y,r-6,y,col,1.6);arrow(r-4,y,0,col,7)};
 const block=(a,b,s,label)=>{
 box(a,y-25,b-a,50,'#e3eaf0','none',0,5);
 p((a+b)/2,y+6,s,18,BLUE);p((a+b)/2,y+49,label,15.5,MUTED);
 };
 wave(33,105,y,18,RUST);wave(612,686,y,18,BLUE,1,2);
 p(72,y+46,'User audio',15.5,RUST);p(648,y+46,'Reply',16,BLUE);
 if(mode!==2){
 box(273,96,174,40,'#f4e6db','none',0,5);p(360,122,'Turn detector',18,RUST);
 line(113,y,113,116,RUST,1.5);line(113,116,270,116,RUST,1.5);arrow(271,116,0,RUST,7);
 line(448,116,597,116,RUST,1.5);line(597,116,597,y-6,RUST,1.5);arrow(597,y-4,90,RUST,7);
 p(189,107,'End of turn',14,RUST);p(525,107,'Barge-in',14,RUST);
 if(!mode){block(136,292,'Speech to text','Audio → text');block(315,398,'LLM','Text → text');block(421,580,'Text to speech','Text → audio');link(295,315,BLUE);link(401,421,BLUE)}
 else {block(137,373,'Speech-language model','Audio → text');block(405,581,'Text to speech','Text + context → audio');link(375,405,BLUE)}
 link(105,136,RUST);link(582,612,BLUE);
 }else{
 block(192,528,'Full-duplex model','80 ms per step · speech or silence');link(105,192,RUST);link(530,612,BLUE);
 if(t<1){travel(110,y,182,y,12*t%1,RUST,4);travel(533,y,603,y,12*t%1,BLUE,4)}
 }
 line(34,258,686,258,RULE,1);svg('<g transform="translate(0 178)">');
 timeline(mode,k,t);svg('</g>')
}
function timeline(mode,k,t){
  const {INK,BLUE,RUST,MUTED,RULE,txt,line,pulse,arrow,box,group,clamp,smooth,wave}=k;
  const pipe=mode===0, fused=mode===1, duplex=mode===2;
  const L=204,R=684,top=174,bot=450;
  const frame=i=>L+12*i;
  const end=frame(9),turn=378,transcript=432,token=pipe?486:432,voice=pipe?540:486;
  const tv=573,stop=614,start=frame(11),cue=frame(20),yieldAt=frame(33);
  const seq=[
    [L,end,turn,transcript,token,voice,R],
    [L,end,turn,token,voice,tv,R],
    [L,end,frame(15),frame(20),frame(29),frame(35),R]
  ][mode];
  const step=Math.min(5,Math.floor(6*t)),u=clamp((6*t-step)/(step===5?.76:1));
  const x=seq[step]+(seq[step+1]-seq[step])*u;
  const active=t>0&&x<R;
  const reveal=(a,fn)=>group(.32+.68*smooth((x-a+7)/7),fn);
  function sound(a,b,y,c,h=32){
    if(x<b)group(.18,()=>wave(a,b,y,h,c,1,a));
    if(x>a)wave(a,b,y,h,c,(x-a)/(b-a),a)
  }
  function rail(label,y,c=INK,until=R){
    txt(34,y+7,label,20,600,c);
    line(L,y,until,y,RULE,1.3)
  }
  function drop(a,y1,y2,c){
    reveal(a,()=>{
      line(a,y1,a,y2-6,c,1.65,.8);
      arrow(a,y2,90,c,8)
    })
  }
  function span(a,b,y,c){
    line(a,y,b,y,c,8,.18);
    if(x>a)line(a,y,Math.min(x,b),y,c,8);
    reveal(b,()=>pulse(b,y,5.6,c))
  }
  function event(a,b,y,word,c=BLUE){
    span(a,b,y,c);
    reveal(b,()=>txt(b+16,y+7,word,20,550,c))
  }
  if(duplex){
    // The same step clock runs through pauses and through overlapping speech.
    const mid=289, out=401;
    const mm=frame(17),wait=frame(30);
    rail('Your voice',top,RUST);
    rail('Model steps',mid);
    txt(34,mid+32,'80 ms each',18,500,MUTED);
    rail('Reply',out,BLUE);
    for(const [a,b,label] of [[L,end,'Question'],[mm,frame(23),'“mm-hmm”'],[wait,frame(38),'“wait”']]){
      txt((a+b)/2,125,label,22,550,RUST,'middle');
      sound(a,b,top,RUST,35)
    }
    sound(start,yieldAt,out,BLUE,39);
    for(let i=0;i<40;i++){
      const p=frame(i);
      const now=active&&x>=p&&x<p+12;
      line(p,mid-(now?16:12),p,mid+(now?16:12),now?INK:p<=x?BLUE:RULE,now?5.5:3.6)
    }
    for(const [a,b,label] of [[end,start,'Starts'],[mm,cue,'Continues'],[wait,yieldAt,'Yields']]){
      drop(a,top+24,mid-23,RUST);
      group(.24+.76*smooth((x-a+4)/5),()=>{
        line(a,mid-21,b,mid-21,RUST,2);
        if(x>a)line(a,mid-21,Math.min(b,x),mid-21,RUST,3)
      });
      drop(b,mid+21,out-41,BLUE);
      reveal(b,()=>{
        pulse(b,out,6,BLUE);
        txt(b,462,label,22,600,BLUE,'middle')
      })
    }
    return
  }
  const h=(bot-top)/(pipe?5:4);
  const detect=top+h, lm=bot-2*h, synth=bot-h;
  // The left edge follows the last word. The right edge follows first audio.
  box(end,141,voice-end,339,BLUE,'none',0,0,.052);
  line(end,141,voice,141,BLUE,1.8);
  txt((end+voice)/2,124,'Response gap',22,600,BLUE,'middle');
  rail(fused?'Microphone':'Your voice',top,RUST);
  rail('Turn detector',detect,INK,end);
  if(pipe)rail('Recognizer',detect+h,INK,turn);
  rail(pipe?'Language model':'Speech model',lm,INK,pipe?transcript:turn);
  rail('Synthesis',synth,INK,token);
  rail('Reply',bot,BLUE);
  sound(L,end,top,RUST,30);
  // Recognition can start before the turn detector releases the reply.
  const read=pipe?detect+h:lm;
  line(L,read,turn-8,read,BLUE,2.8,.20,'2 6');
  if(x>L)line(L,read,Math.min(x,turn-8),read,BLUE,2.8,.72,'2 6');
  drop(end,top+9,detect-9,RUST);
  drop(turn,detect+9,read-9,RUST);
  if(pipe)drop(transcript,read+9,lm-9,BLUE);
  drop(token,lm+9,synth-9,BLUE);
  drop(voice,synth+9,bot-10,BLUE);
  event(end,turn,detect,'End of turn',RUST);
  if(pipe)event(turn,transcript,read,'Final transcript');
  event(pipe?transcript:turn,token,lm,'First token');
  event(token,voice,synth,'First audio');
  sound(voice,fused?stop:R,bot,BLUE,32);
  if(fused){
    txt((tv+R)/2,124,'TV voice',21,600,RUST,'middle');
    sound(tv,R,top,RUST,27);
    drop(tv,top+9,detect-9,RUST);
    span(tv,stop,detect,RUST);
    group(.20,()=>wave(stop,R,bot,28,BLUE,1,31));
    reveal(stop,()=>{
      txt(stop+13,detect+7,'Stop',20,600,RUST);
      line(stop,detect+10,stop,bot-19,RUST,1.65,.9,'4 5');
      line(stop,bot-15,stop,bot+15,RUST,4)
    })
  }
  if(active){
    const track=pipe?[top,detect,read,lm,synth,bot]:[top,detect,lm,synth,bot,x<stop?detect:top];
    pulse(x,track[step],5.3,(step<2||fused&&step===5)?RUST:BLUE)
  }
}
module.exports=[
  {id:'pipeline',label:'Pipeline',title:'Speech ',italic:'pipeline',size:38,h:686,seconds:10,
   steps:['The recognizer and detector hear the question.','The detector waits for a pause.','The recognizer finishes the transcript.','The language model writes its first token.','Synthesis produces the first audio.','Playback begins.'],draw(k,t){plate(0,k,t)}},
  {id:'fused',label:'Fused',title:'Fused ',italic:'speech model',size:38,h:686,seconds:10,
   steps:['The speech model takes audio directly.','The turn detector waits for a pause.','The model writes its first token.','Synthesis produces the first audio.','The reply begins.','A TV voice triggers a false stop.'],draw(k,t){plate(1,k,t)}},
  {id:'duplex',label:'Full duplex',title:'Full-duplex ',italic:'speech',size:38,h:686,seconds:10,
   steps:['The model reads and emits a frame every 80 ms.','The speaker pauses and the reply starts.','The listener says “mm-hmm.”','The model keeps talking.','The listener says “wait” and the model yields.','The model keeps listening in silence.'],draw(k,t){plate(2,k,t)}}
];

return module.exports})(),
(function(){const module={exports:{}};
// The user and conversation path stay in place as the delegation route changes.
const left=98,front=358,right=606,top=181,bottom=371;
const base={h:462,size:38,seconds:10};
function sheet(k,t) {
  const {txt,svg,path,group,arrow,dot,line,pulse,clamp,BLUE,RED,RUST,INDIGO,INK,PALE}=k;
  const {cos,sin,PI}=Math, F=x=>+x.toFixed(2), TAU=2*PI;
  const label=(x,y,s,col=RUST,align='middle')=>txt(x,y,s,20,500,col,align);
  function node(name,x,y,title,live,windows=[]){
    const col=live?BLUE:RED;
    const focus=windows.reduce((v,[a,b])=>Math.max(v,sin(PI*clamp((t-a)/(b-a)))),0);
    txt(x,y+(y===top?-56:62),title,22,650,live?INDIGO:RUST,'middle');
    svg('<g transform="translate('+x+' '+y+') scale('+F(.95+focus*.09)+')">');
    if(name==='user'){
      // Contours of the listening profile.
      for(let j=0;j<7;j++){
        const z=j/6;
        path('M'+(-23+z*21)+' 32 C'+(-35+z*12)+' 11 '+(-35+z*18)+' -37 '+(z*9)+' -33 Q'+(22-z*6)+' -31 '+(22-z*7)+' -14 L'+(29-z*8)+' -3 L'+(22-z*7)+' 1 Q'+(24-z*8)+' 23 '+(7-z*5)+' 18 L'+(7-z*5)+' 32',col,1.4)
      }
    }else if(name==='model'){
      for(let j=0;j<10;j++) svg('<ellipse rx="15" ry="33" transform="rotate('+(j*18)+')" fill="none" stroke="'+col+'" stroke-width="1.5" />');
      dot(0,0,4+focus*4,col);
    }else if(name==='media'){
      for(let j=-7;j<=7;j++){
        const h=6+26*cos(j*1.16+t*TAU*3)**2*cos(j*.12)**2;
        line(j*4.8,-h,j*4.8,h,col,2.8)
      }
    }else if(name==='server'){
      for(let j=0;j<6;j++)path('M-34 '+(j*8-20)+' l34 -12 34 12 -34 12 z',col,1.7)
    }else {
      for(let j=0;j<8;j++){
        const a=j*TAU/8;
        line(8*cos(a),8*sin(a),27*cos(a),27*sin(a),col,2);
        dot(29*cos(a),29*sin(a),4.8,j%2?PALE:col,col,1.8);
      }
      dot(0,0,9,PALE,col,2.3);
      if(focus>0)dot(0,0,7.9*focus,col)
    }
    svg('</g>');
  }

  // Equal distances per frame along the drawn path, including tight bends.
  function link(points,windows,col=RED,phase=0){
    const [x,y,s,d,ax=x+(s-x)/3,ay=y+(d-y)/3,bx=s-(s-x)/3,by=d-(d-y)/3]=points;
    const at=p=>{
      const r=1-p;
      return [r**3*x+3*r*r*p*ax+3*r*p*p*bx+p**3*s,r**3*y+3*r*r*p*ay+3*r*p*p*by+p**3*d]
    };
    const stream=col===BLUE;
    const packets=stream?[(8*t+phase)%1]:windows.map(([a,b])=>(t-a)/(b-a)).filter(p=>p>=0&&p<1);
    path('M'+x+' '+y+' C'+[ax,ay,bx,by,s,d].join(' '),col,2,stream||packets.length?1:.74);
    arrow(s,d,Math.atan2(d-by,s-bx)*180/PI,col,10);
    if(!packets.length)return;
    const length=[0],n=40;
    let [u,v]=[x,y];
    for(let j=1;j<=n;j++){
      const [a,b]=at(j/n);
      length.push(length[j-1]+Math.hypot(a-u,b-v));
      u=a;v=b
    }
    for(const p of packets){
      const distance=6+p*(length[n]-25),j=length.findIndex(l=>l>=distance);
      const pos=(j-1+(distance-length[j-1])/(length[j]-length[j-1]))/n;
      group(clamp(Math.min(p,1-p)*10),()=>pulse(...at(pos),stream?5:6.5,col))
    }
  }
  function audio(a,b,phase=0){
    link([a,top-11,b,top-11],[],BLUE,.28+phase);
    link([b,top+11,a,top+11],[],BLUE,.48+phase)
  }
  function rpc(a,b,y,out,incoming){
    link([a,y-11,b,y-11],[out]);
    link([b,y+11,a,y+11],[incoming])
  }
  node('user',left,top,'User',true);
  audio(left+46,front-49);
  return {node,label,link,audio,rpc};
}
module.exports=[
 {...base,id:'live',label:'GPT-Live',title:'OpenAI ',italic:'GPT-Live',
 steps:['The frontend carries audio both ways.',
        'The frontend sends a task to the app server.',
        'GPT-5.5 calls a tool.',
        'The result returns to the app server.',
        'GPT-Live-1 decides how to use the guidance.'],
 draw(k,t){
   const {node,label,link,audio,rpc}=sheet(k,t);
   node('media',front,top,'Media frontend',true,[[.14,.23],[.91,.979]]);
   node('model',right,top,'GPT-Live-1',true,[[.929,.999]]);
   node('server',left,bottom,'App server',false,[[.33,.41],[.75,.82]]);
   node('model',front,bottom,'GPT-5.5',false,[[.45,.54],[.65,.74]]);
   node('tools',right,bottom,'Tools',false,[[.54,.66]]);
   audio(front+48,right-48,.36);
   label(225,152,'Audio',k.BLUE);
   link([333,222,79,327,316,272,93,264],[[.20,.365]]);
   link([117,327,373,222,132,282,356,290],[[.8,.95]]);
   label(153,249,'Task');
   label(301,315,'Guidance');
   rpc(left+48,front-48,bottom,[.38,.48],[.70,.79]);
   rpc(front+48,right-48,bottom,[.51,.58],[.62,.69]);
 }},
 {...base,id:'tml',label:'Thinking Machines',title:'Thinking ',italic:'Machines',
 steps:['The model listens in 200 ms micro-turns.',
        'It shares the full conversation.',
        'The background model calls a tool.',
        'Partial results stream back.',
        'The interaction model decides when to speak.'],
 draw(k,t){
   const {node,label,link,rpc}=sheet(k,t);
   node('model',front,top,'TML-Interaction-Small',true,[[.16,.24],[.71,.78],[.79,.86],[.88,.95]]);
   node('model',front,bottom,'Background model',false,[[.34,.45],[.55,.78]]);
   node('tools',right,bottom,'Web & tools',false,[[.46,.56]]);
   label(225,152,'Audio',k.BLUE);
   label(578,154,'200 ms micro-turns',k.BLUE);
   const current=Math.min(49.5,50*t)%10;
   for(let i=0;i<10;i++){
     const x=488+20*i,beat=k.clamp(1-Math.abs(current-i-.5)),h=11+7*beat;
     k.line(x,top-h,x,top+h,k.BLUE,2+2*beat,.6+.4*beat)
   }
   link([337,222,337,330,237,235,237,317],[[.20,.38]]);
   link([379,330,379,222,479,317,479,235],[[.6,.748],[.68,.83],[.76,.912]]);
   label(239,282,'Full conversation',k.RUST,'end');
   label(477,282,'Partial results',k.RUST,'start');
   rpc(front+48,right-48,bottom,[.405,.48],[.52,.595]);
 }},
 {...base,id:'higgs',label:'Higgs',title:'Higgs ',italic:'Realtime Duplex',
 steps:['Higgs processes audio in 160 ms steps.',
        'It reasons while the user speaks.',
        'The front model calls a tool directly.',
        'It can send the full context to a larger model.',
        'The reply arrives while audio continues.'],
 draw(k,t){
   const {node,label,link,rpc}=sheet(k,t);
   node('model',front,top,'45B MoE front model',true,[[.15,.23],[.56,.66],[.89,.986]]);
   node('tools',right,top,'Tools',false,[[.45,.55]]);
   node('model',right,bottom,'Larger model',false,[[.72,.84]]);
   label(225,152,'Audio & video',k.BLUE);
   label(225,228,'160 ms steps',k.BLUE);
   rpc(front+48,right-48,top,[.4,.49],[.51,.59]);
   label(481,152,'Direct call');
   link([330,216,355,225,104,339,333,455],[[.20,.39],[.34,.53],[.48,.67]],k.INK);
   label(256,399,'Private reasoning',k.INK);
   link([400,208,559,355,445,299,490,351],[[.61,.75]]);
   link([557,381,382,222,457,377,416,303],[[.80,.95]]);
   label(533,271,'Full context');
   label(445,392,'Answer');
 }}
];

return module.exports})(),
(function(){const module={exports:{}};
'use strict';
const higgs={
  id:'chunks',label:'Eight steps',title:'Higgs ',italic:'in eight steps',size:38,h:556,seconds:12,
  steps:[
    'Higgs says “mm-hm” as the user speaks.',
    'Higgs starts reasoning while it listens.',
    'The face updates during silence.',
    'Higgs starts a search request.',
    'The next step completes the request.',
    'The first part of the result arrives.',
    'More results and a camera frame arrive.',
    'Higgs speaks while it continues to reason.'
  ],
  draw(k,t){
    const {txt,line,path,dot,box,arrow,group,travel,ramp,smooth,wave,
           INK,BLUE,RUST,RULE,MUTED,PALE}=k;
    // A single numbered axis joins each observation to its output.
    const x=i=>192+i*66, left=x(0)-26, right=x(7)+26;
    const user=132,cameraY=184,result=236,axis=300,reply=360,faceY=411,reason=461,call=512;
    const beats=8*t,idx=Math.min(7,Math.floor(beats)),u=beats-idx;
    const cursor=x(idx+(idx<7?smooth(ramp(u,.68,1)):0));
    const on=(i,offset=0)=>.23+.77*smooth(ramp(beats,i+offset,i+offset+.22));
    const camera=(px,y)=>{
      box(px-18,y-13,36,26,PALE,RUST,2,4);
      path('M'+(px-17)+' '+(y+7)+'l11 -10 10 9 5 -5 8 7',RUST,1.7);
      dot(px+8,y-6,2.8,RUST)
    };
    const face=(px,y,i)=>{
      dot(px,y,14,PALE,BLUE,1.7);
      dot(px-5,y-3,1.7,BLUE); dot(px+5,y-3,1.7,BLUE);
      path('M'+(px-5)+' '+(y+4)+'q5 '+(i===0||i===7?6:i===6?3:0)+' 10 0',BLUE,1.9)
    };
    group(1-smooth(ramp(t,.96,1)),()=>{
      box(cursor-30,102,60,431,INK,'none',0,0,.052)
    });
    for(const [label,y,end] of [
      ['Your voice',user,right],['Camera',cameraY,right],['Tool result',result,x(5)-32],
      ['Reply',reply,right],['Face',faceY,right],['Reasoning',reason,right],['Tool call',call,x(3)-32]
    ]){
      txt(34,y+7,label,21,600,y<axis?RUST:BLUE);
      if(y!==cameraY)line(left,y,end,y,RULE,1.25)
    }
    txt(34,axis-2,'Step',21,600,INK);
    txt(34,axis+21,'160 ms each',18,500,MUTED);
    // The camera updates six steps after its previous frame.
    const mid=x(3);
    for(const side of [-1,1]){
      const a=mid+side*51,b=mid+side*(3*66-27);
      line(a,cameraY,b,cameraY,RUST,1.5);
      arrow(b,cameraY,side<0?180:0,RUST,8)
    }
    line(left,cameraY,x(0)-18,cameraY,RULE,1.25);
    line(x(6)+18,cameraY,right,cameraY,RULE,1.25);
    txt(mid,cameraY+7,'960 ms',20,550,RUST,'middle');
    for(let i=0;i<8;i++){
      const xx=x(i);
      group(on(i),()=>{
        if(i<7)wave(xx-26,xx+26,user,21+3*Math.cos(i*3.5),RUST,1,i+21);
        if(i===0||i===6)camera(xx,cameraY);
        if(i>=5)txt(xx,result+7,(i-4)+'/3',20,600,RUST,'middle')
      });
      const active=i===idx&&t<.97;
      txt(xx,axis+8,String(i+1),24,active?700:600,active?BLUE:INK,'middle');
      if(i<7)line(xx+17,axis,xx+49,axis,RULE,1.7);
      if(active&&u<.68){
        if(u<.34)travel(xx,259,xx,axis-17,u/.34,RUST,5);
        else travel(xx,axis+17,xx,337,(u-.34)/.34,BLUE,5)
      }
      group(on(i,.36),()=>{
        if(i===0||i===7)wave(xx-26,xx+26,reply,23,BLUE,1,15+i);
        face(xx,faceY,i)
      })
    }
    const start=x(1)-24,end=x(7)+21;
    const head=start+(end-start)*ramp(beats,1.35,7.68);
    line(start,reason,end,reason,BLUE,7,.16);
    if(head>start)line(start,reason,head,reason,BLUE,7);
    if(t>.95)arrow(end+10,reason,0,BLUE,14);
    // The request spans steps 4 and 5. The three results occupy steps 6–8.
    line(x(4)+32,call,right,call,RULE,1.25);
    const center=(x(3)+x(4))/2;
    group(on(3,.32),()=>txt(center,call,'Search',20,600,BLUE,'middle'));
    for(let i of [3,4]){
      const a=x(i)-26,b=x(i)+26,work=smooth(ramp(beats,i+.33,i+.92));
      line(a,call+12,b,call+12,BLUE,5,.20);
      if(work>0)line(a,call+12,a+work*(b-a),call+12,BLUE,5)
    }
  }
};

const omni={
  id:'omni',label:'MiniCPM-o',title:'MiniCPM-o 4.5',italic:'',size:38,h:584,seconds:12,
  steps:[
    'Each unit starts with a frame and 1 s of audio.',
    'The v2 file is offscreen. Qwen3 listens.',
    'The next frame shows v2.',
    'Qwen3 chooses to speak and writes “There it is.”',
    'Embeddings and hidden states feed the decoder.',
    'Flow matching turns speech tokens into sound.'
  ],
  draw(k,t){
    const {txt,line,dot,arrow,group,travel,ramp,smooth,wave,
           INK,BLUE,RUST,MUTED,RULE,MONO}=k;
    const centers=[314,570],phase=6*t;
    const show=begin=>.22+.78*smooth(ramp(phase,begin,begin+.24));
    const label=(y,a,b)=>{
      txt(34,y+(b?-3:7),a,21,600,INK);
      if(b)txt(34,y+21,b,18,500,MUTED)
    };
    const drop=(x,from,to,c,a,duration=.35)=>{
      group(show(a-.15),()=>{line(x,from,x,to-4,c,1.7);arrow(x,to,90,c,8)});
      travel(x,from,x,to,(phase-a)/duration,c,5)
    };
    label(175,'SigLIP 2','64 visual tokens');
    label(246,'Whisper','10 audio tokens');
    label(315,'Qwen3-8B');
    label(386,'Text');
    label(463,'Speech decoder','0.3B · 25 tokens/s');
    label(536,'Flow matching');
    for(let n=0;n<2;n++){
      const a=2*n,x=centers[n],vision=x-75,audio=x+32;
      const active=smooth(ramp(phase,a,a+.14))*(1-smooth(ramp(phase,n?5.6:1.86,n?5.84:2.02)));
      txt(x,123,n?'1–2 s':'0–1 s',23,600,INK,'middle');
      group(active,()=>line(x-36,133,x+36,133,RUST,2.5));
      // Each column sends 64 image tokens and 10 audio tokens into Qwen3.
      group(show(a),()=>{
        for(let i=0;i<64;i++){
          const col=i%8,row=Math.floor(i/8);
          const alpha=.3+.7*ramp(phase,a+i*.005,a+.2+i*.005);
          group(alpha,()=>dot(vision+(col-3.5)*6.2,175+(row-3.5)*6.2,2.3,RUST))
        }
        txt(audio,182,n?'v2 visible':'v2 offscreen',21,550,RUST,'middle');
        for(let i=0;i<10;i++){
          const xx=audio-63+i*14,h=8+10*(.5+.5*Math.cos(i*3.7+n+1));
          group(.3+.7*ramp(phase,a+i*.035,a+.2+i*.035),()=>line(xx,245-h,xx,245+h,RUST,7))
        }
      });
      drop(vision,209,291,RUST,a+.45,.45);
      drop(audio,272,291,RUST,a+.45,.45);
      group(show(a+1),()=>txt(x,322,n?'<|speak|>':'<|listen|>',24,650,BLUE,'middle',MONO));
      drop(x,336,359,BLUE,a+1.23,.21)
    }
    const [first,second]=centers;
    group(show(1.36),()=>{
      txt(first,393,'Silence',21,500,MUTED,'middle');
      line(first,410,first,519,RULE,1.6,1,'3 6');
      line(first-94,536,first+94,536,BLUE,2.5,.24);
      const silent=smooth(ramp(phase,1.46,1.96));
      if(silent>0)line(first-94,536,first-94+188*silent,536,BLUE,2.5)
    });
    group(show(3.36),()=>{
      txt(second,393,'“There it is.”',23,600,BLUE,'middle');
      txt(second,418,'+ hidden states',18,500,MUTED,'middle')
    });
    drop(second,426,444,BLUE,3.86,.21);
    group(show(4.12),()=>{
      for(let i=0;i<25;i++){
        const x=second-96+i*8;
        group(.22+.78*ramp(phase,4.08+i*.025,4.24+i*.025),()=>line(x,454,x,471,BLUE,5))
      }
    });
    drop(second,481,505,BLUE,4.78,.24);
    group(.19,()=>wave(second-98,second+98,536,27,BLUE,1,3));
    if(phase>5.01)wave(second-98,second+98,536,27,BLUE,smooth(ramp(phase,5.01,5.73)),3)
  }
};
module.exports=[higgs,omni];

return module.exports})(),
(function(){const module={exports:{}};
// Every route carries a request and its response. The middle row offers both paths.
module.exports = [{
 id:'routes',label:'Tool use',title:'Tool routing',italic:'',size:38,h:520,seconds:13,
 steps:[
  'The front model turns down the music.',
  'Volume control goes straight to the tool.',
  'The back model finds a charger along the route.',
  'With full delegation, the back model calls tools.'
 ],
 draw(k,t){
  const {txt,svg,dot,line,path,pulse,arrow,wave,ramp,smooth,BLUE,RUST,MUTED,INK,PALE}=k;
  const u=t*4,F=282,B=460,T=638;
  const mid=(x,y,s,c)=>txt(x,y,s,21,600,c,'middle');
  mid(F,123,'Front model',BLUE);
  mid(B,123,'Back model',RUST);
  mid(T,123,'Tools',INK);
  function row(y,label,first,second){
    txt(34,y-21,label,23,650,INK);
    txt(34,y+7,first,18,500,MUTED);
    txt(34,y+31,second,18,500,MUTED);
  }
  function ends(y,phase){
    wave(F-25,F+25,y,26,BLUE,1,8*Math.PI*ramp(phase,0,1));
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4,x=Math.cos(a),v=Math.sin(a);
      line(T+6*x,y+6*v,T+18*x,y+18*v,INK,1.8);
      dot(T+19*x,y+19*v,3.4,j%2?PALE:INK,INK,1.5);
    }
    dot(T,y,6.4,PALE,INK,1.8);
  }
  function model(y,phase){
    svg('<g transform="translate('+B+' '+y+') rotate('+(45*ramp(phase,0,1))+')">');
    for(let j=0;j<8;j++)svg('<ellipse rx="10" ry="22" transform="rotate('+(j*22.5)+')" fill="none" stroke="'+RUST+'" stroke-width="1.25"/>');
    dot(0,0,3.6,RUST);
    svg('</g>');
  }
  // A shallow bend leaves the direct connection visible above the optional back model.
  function link(a,b,y,dy,c,p){
    const pos=v=>[a+(b-a)*v,y+dy*smooth(v)];
    path('M'+a+' '+y+' C'+[(a*2+b)/3,y,(a+2*b)/3,y+dy,b,y+dy].join(' '),c,1.9);
    arrow(a,y,180,c,10);
    arrow(b,y+dy,0,c,10);
    if(p>0 && p<1){
      const gap=16/(b-a);
      pulse(...pos(gap+(1-2*gap)*p),6.5,c);
    }
  }
  function route(y,q,dy=null){
    const f=smooth(ramp(q,.03,.45))-smooth(ramp(q,.55,.97));
    if(dy===null)link(F+32,T-32,y,0,BLUE,f);
    else {
      link(F+32,B-32,y,dy,RUST,Math.min(1,2*f));
      link(B+32,T-32,y+dy,-dy,RUST,Math.max(0,2*f-1));
      model(y+dy,q);
    }
  }
  row(193,'Direct calls','Gemini Live','gpt-realtime');
  ends(193,u);
  route(193,u);
  row(322,'Selective','Higgs','Qwen-Audio-Agent');
  ends(304,(u-1)/2);
  route(294,u-1);
  route(314,u-2,54);
  txt(B,280,'Volume down',19,550,BLUE,'middle');
  txt(B,329,'Find a charger',18,550,RUST,'middle');
  row(453,'Full delegation','GPT-Live, TML','Realtime-Venus');
  ends(453,u-3);
  route(453,u-3,0);
 }
},{
 id:'gpu',label:'GPU schedule',title:'GPU work and reply delay',italic:'',size:38,h:532,seconds:12,
 steps:[
  'The microphone records the first second.',
  'The full-duplex model reads the first chunk.',
  'Speech ends at 2.2 s, partway through a chunk.',
  'At 3 s the model chooses to keep listening.',
  'At 4 s the model can start generating a reply.'
 ],
 draw(k,t){
  const {txt,box,line,pulse,group,wave,clip,BLUE,RUST,MUTED,INK,RULE,PALE}=k;
  const scale=126,x=s=>44+s*scale,sec=t*5,cur=x(sec);
  const heading=(y,s)=>txt(34,y,s,22,650,INK);
  heading(124,'Speech');
  box(438,109,22,15,BLUE,'none',0,1);
  txt(469,124,'Prefill',20,550,INK);
  for(let i=0;i<3;i++)box(558+i*8,109,6,15,RUST,'none',0,1);
  txt(590,124,'Decode',20,550,INK);
  const bands=[[137,195],[246,276],[335,365]];
  for(let j=0;j<=5;j++){
    for(const [a,b] of bands)line(x(j),a,x(j),b,RULE,1.2,1,'3 5');
    txt(x(j),397,j+' s',18,500,MUTED,'middle');
  }
  for(const [a,b] of bands)line(x(0),(a+b)/2,x(5),(a+b)/2,RULE,1.2);
  line(x(2.2),140,x(2.2),192,INK,1.7);
  heading(231,'Turn-based');
  heading(320,'Full-duplex');
  txt(674,320,'1 s chunks',19,500,MUTED,'end');
  function schedule(){
    [[.05,.48],[.53,1.11],[1.16,1.49],[1.58,1.84],[1.89,2.2]].forEach(([a,b],i)=>
      wave(x(a),x(b),166,23+(i%2)*7,INK,1,i*.43));
    box(x(2.42),247,.62*scale,28,BLUE,'none',0,2);
    for(let i=0;i<17;i++)box(x(3.065+i*.1),247,9.8,28,RUST,'none',0,1.5);
    for(let j=1;j<5;j++){
      box(x(j),336,.156*scale,28,BLUE,'none',0,2);
      for(let i=0;i<(j===4?5:1);i++)box(x(j+.17+i*.065),336,6.4,28,RUST,'none',0,1);
    }
  }
  group(.22,schedule);
  clip(x(0),132,cur-x(0),240,schedule);
  if(t<.985)for(const [a,b] of bands){
    line(cur,a,cur,b,INK,1.6);
    pulse(cur,b,3.4,INK);
  }
  box(x(2.2)+6,134,133,26,PALE,'none',0,0);
  txt(x(2.2)+11,155,'Ends at 2.2 s',19,550,INK);
  // Both intervals use the schedule's time axis. Neither represents GPU time.
  const wait=Math.max(0,Math.min(sec,4)-2.2);
  heading(454,'Wait to generate');
  txt(34,490,wait.toFixed(1)+' s',29,650,BLUE);
  line(x(2.2),456,x(4),456,RULE,3);
  if(wait>0)line(x(2.2),456,x(2.2+wait),456,BLUE,4);
  for(const s of [2.2,3,4])line(x(s),448,x(s),464,sec>=s?BLUE:MUTED,2);
  for(const [s,d,n] of [[2.6,'0.8 s','To boundary'],[3.5,'1.0 s','Silence']]){
    txt(x(s),438,d,21,600,INK,'middle');
    txt(x(s),491,n,18,500,MUTED,'middle');
  }
 }
}];

return module.exports})(),
(function(){const module={exports:{}};
module.exports=[
{
 id:'venus',label:'Architecture',title:'Realtime-Venus',italic:'',size:38,h:526,seconds:14,
 steps:[
  'The voice model reads one second at a time.',
  'The harness saves context as the task opens.',
  'The harness sends the task to a tool agent.',
  'The voice model keeps listening during the lookup.',
  'Private text returns at a chunk boundary.',
  'Playback confirms delivery of the spoken reply.'
 ],
 draw(k,t){
  const {txt,box,group,wave,clip,arrow,path,hollow,pulse,line,travel,ramp,INK,BLUE,MUTED,RULE,RUST}=k;
  const u=t*6,mid=(x,y,s,z=21,c=INK,w=550)=>txt(x,y,s,z,w,c,'middle');
  // Live audio continues in parallel with the private request below.
  box(62,144,22,37,'none',BLUE,2.8,11);
  path('M53 167 A20 20 0 0 0 93 167 M73 187 V197 M64 197 H82',BLUE,2.7);
  mid(73,231,'User',22,INK,600);
  mid(563,157,'Voice model',25,BLUE,650);
  mid(563,188,'Omni or Audio · 9B',20,MUTED,500);
  mid(563,216,'Video on Omni only',18,MUTED,500);
  mid(275,122,'Audio and text · 1 s chunks',20,BLUE);
  mid(275,244,'Speech',20,BLUE);
  line(119,156,431,156,BLUE,1.7);
  arrow(431,156,0,BLUE,10);
  const speak=ramp(u,5.02,5.72);
  line(431,205,119,205,BLUE,1.7,.32+.68*speak);
  arrow(119,205,180,BLUE,10);
  const output=()=>{for(let i=0;i<3;i++)wave(159+i*87,216+i*87,205,16,BLUE,1,2+i)};
  group(.16,output);
  clip(431-312*speak,180,312*speak,47,output);
  travel(426,205,127,205,(u-5.02)/.7,BLUE,6);
  for(let i=0;i<3;i++)wave(159+i*87,216+i*87,156,17,BLUE,1,i+2*Math.PI*u);
  if(t<.97)for(let i=0;i<2;i++)travel(123,156,416,156,(u+i/2)%1,BLUE,4.5);
  // Trace the harness path in order, with dispatch after context capture.
  function route(d,length,begin,end,at){
    let p=ramp(u,begin,end);
    path(d,RUST,2,.28);
    if(p>0)path(d,RUST,2.3,1,'stroke-dasharray="'+(length*p)+' '+(length+20)+'"');
    if(p>0&&p<1)pulse(...at(length*p),5.8,RUST);
  }
  function knee(dx,dy,a){
    return [dx-20+20*Math.cos(a/20),dy-20+20*Math.sin(a/20)];
  }
  const bend=10*Math.PI;
  route('M480 237 V304 A20 20 0 0 1 460 324 H89',67+bend+371,1,2.95,d=>
    d<67?[480,237+d]:d<67+bend?knee(480,324,d-67):[460-(d-67-bend),324]);
  arrow(89,324,180,RUST,10);
  mid(524,268,'Task',20,RUST);
  for(const [x,s,a] of [[383,'Save context',1.72],[217,'Dispatch',2.42],[79,'Tool agent',2.95]]){
    mid(x,305,s,20,u>=a?RUST:MUTED,600);
    if(u>=a)pulse(x,324,5.5,RUST);
    else hollow(x,324,4,MUTED);
  }
  const back='M79 333 V370 A20 20 0 0 0 99 390 H620 A20 20 0 0 0 640 370 V237';
  route(back,37+2*bend+521+133,3.65,4.98,d=>{
    if(d<37)return [79,333+d];
    d-=37;
    if(d<bend)return [99-20*Math.cos(d/20),370+20*Math.sin(d/20)];
    d-=bend;
    if(d<521)return [99+d,390];
    d-=521;
    if(d<bend)return knee(640,390,bend-d);
    return [640,370-d+bend];
  });
  arrow(640,237,-90,RUST,10);
  mid(345,373,'Private result at a chunk boundary',20,RUST);
  // An answer is delivered only after its audio has played.
  const states=[['Queued',77,1.93],['Running',204,2.95],['Completed',350,4.66],['Delivering',505,5.02],['Delivered',639,5.72]];
  line(77,453,639,453,RULE,2);
  for(let i=0;i<states.length;i++){
    const [s,x,a]=states[i],next=states[i+1],c=i>=3?BLUE:RUST;
    if(next&&u>a)line(x,453,x+(next[1]-x)*ramp(u,a,next[2]),453,c,2.7);
    if(u>=a)pulse(x,453,next&&u<next[2]?7:5,c);
    else hollow(x,453,3.5,MUTED);
    mid(x,490,s,19,u>=a?c:MUTED);
  }
 }
},{
 id:'handoff',label:'Charging stop',title:'Finding a charger',italic:'',size:38,h:592,seconds:16,
 steps:[
  'The driver asks for a charger on the way to the airport.',
  'The voice model acknowledges the request.',
  'The harness saves context and queues the lookup.',
  'The agent checks the route while Venus listens.',
  'Venus listens for three one-second chunks.',
  'The result arrives at a chunk boundary.',
  'The voice model reads the answer aloud.',
  'The player confirms every audio chunk has played.'
 ],
 draw(k,t){
  const {txt,group,arrow,path,dot,hollow,pulse,line,travel,ramp,smooth,INK,BLUE,MUTED,RULE,RUST,PALE,MONO,SCRIPT}=k;
  const u=t*8,x=74,m=366,z=606;
  const mid=(a,y,s,r=21,c=INK,w=550)=>txt(a,y,s,r,w,c,'middle');
  mid(x,125,'Driver',22,INK,650);
  mid(m,125,'Voice model',22,BLUE,650);
  mid(z,125,'Harness + agent',20,RUST,650);
  for(const a of [x,m,z])line(a,144,a,a===m?494:550,RULE,1.5,1,'3 6');
  function msg(from,to,y,s,stage,priv=false){
    const p=smooth(ramp(u,stage+.08,stage+.87)),q=to>from?1:-1,c=priv?RUST:BLUE;
    group(.48+.52*ramp(u,stage,stage+.26),()=>{
      txt((to+from)/2,y-13,s,priv?19:23,priv?550:400,c,'middle',priv?MONO:SCRIPT);
      line(from,y,to,y,c,1.8,.8,priv?'6 6':'');
      arrow(to,y,q>0?0:180,c,10);
      dot(from,y,3.5,c);
      if(p>0&&p<1){
        line(from,y,from+(to-from)*p,y,c,2.6,1,priv?'6 6':'');
        travel(from,y,to,y,p,c,5.4);
      }
    });
  }
  msg(x,m,185,'“Find a charger.”',0);
  msg(m,x,236,'“Let me check.”',1);
  msg(m,z,287,'<delegate>',2,true);
  group(.46+.54*ramp(u,2,2.32),()=>txt(m-22,279,'Save context',19,500,MUTED,'end'));
  group(.46+.54*ramp(u,3,3.32),()=>{
    txt(m-22,345,'Listening',21,550,BLUE,'end');
    txt(m-22,372,'3 × 1 s',19,500,MUTED,'end');
    txt(z-22,358,'Checking the route',20,550,RUST,'end');
  });
  for(let i=0;i<3;i++){
    const y=307+31*i,p=ramp(u,3+i*2/3,3+(i+1)*2/3);
    line(m,y,m,y+22,RULE,6);
    if(p>0)line(m,y,m,y+22*p,BLUE,6);
  }
  const phase=ramp(u,3,5);
  line(z,307,z,391,RUST,3,.26);
  if(phase>0)line(z,307,z,307+84*phase,RUST,3.5);
  if(phase>0&&phase<1)pulse(z,307+84*phase,5,RUST);
  msg(z,m,438,'<backend>',5,true);
  group(.46+.54*ramp(u,5,5.45),()=>txt(m-22,429,'Private result',19,500,MUTED,'end'));
  msg(m,x,494,'“Here is a stop.”',6);
  group(.45+.55*ramp(u,7,7.24),()=>{
    const h=smooth(ramp(u,7.03,7.74));
    line(x,550,z,550,BLUE,1.5,.48,'3 5');
    if(h>0)line(x,550,x+(z-x)*h,550,BLUE,2.1);
    if(h>0&&h<1)pulse(x+(z-x)*h,550,5,BLUE);
    mid((x+z)/2,537,'Playback confirmed',20,BLUE);
    if(h>=1){
      dot(z,550,11,BLUE);
      path('M'+(z-6)+' 550 l4 4 l8 -9',PALE,2.4);
    }else hollow(z,550,6,BLUE);
  });
 }
}];

return module.exports})(),
(function(){const module={exports:{}};
// The eight-state illustration in the talk is conceptual. Relative positions
// reproduce the state boundaries and the re-observations in slide 44.
function hatch(k,lo,hi,y,xNow){
  const {line,clamp,MUTED}=k;
  let n=Math.max(1,Math.floor((hi-lo)/6.3));
  for(let j=0;j<n;j++){
    const x=lo+(j+.5)*(hi-lo)/n;
    const u=clamp((xNow-x+5)/6);
    if (u>0)line(x-2,y+7,x-2+4*u,y+7-14*u,MUTED,2.25,.79);
  }
}
function observe(k,x,y,age){
  const {clamp,dot,PALE,BLUE,group}=k;
  let a=clamp(age/.35);
  if(age<0)return;
  if(a<1)group(.75*(1-a),()=>dot(x,y,8+a*11,'none',BLUE,2));
  dot(x,y,7.8,BLUE,PALE,2);
}
function action(k,x,y,age){
  const {RUST,RED,svg,PALE,clamp,group,dot}=k;
  if(age<0)return;
  let a=clamp(age/.52);
  if(a<1)group(.6*(1-a),()=>dot(x,y,10+a*8,'none',RED,2));
  let r=10+Math.sin(Math.PI*a)*3;
  svg('<path d="M'+x+' '+(y-r)+' l'+r+' '+r+' l-'+r+' '+r+' l-'+r+' -'+r+' Z" fill="'+RUST+'" stroke="'+PALE+'" stroke-width="1.7"/>')
}
const win={
 id:'window',label:'Action window',title:'The target is ',italic:'state 5',size:38,h:438,seconds:12,
 steps:[
   'All three agents see state 1.',
   'The fast reactor acts in state 2.',
   'The deep thinker still relies on state 1.',
   'The real-time agent checks each new state.',
   'The real-time agent acts in state 5.',
   'State 6 arrives before the deep thinker acts.',
   'The deep thinker acts in state 7.',
   'Only the agent that kept checking acted in time.'
 ],
 draw(k,t){
   const {line,txt,box,group,smooth,arrow,BLUE,RUST,INK,MUTED,RULE}=k;
   const start=220,step=58,end=start+8*step,pos=s=>start+step*s;
   const curr=t*8,x=pos(curr),band=pos(4),active=curr>=4&&curr<5;
   const cursor=smooth((.98-t)/.04);
   // The same state boundaries apply to all three rows.
   box(band,102,step,215,BLUE,'none',0,0,active?.21:.105);
   txt(34,130,'State',21,550,MUTED);
   for(let i=0;i<8;i++){
     const current=Math.floor(curr)===i&&cursor>0;
     txt(pos(i+.5),130,i+1,23,i===4||current?700:500,i===4?BLUE:current?INK:MUTED,'middle');
   }
   group(cursor,()=>arrow(x,149,90,INK,9));
   const rows=[
     ['Deep thinker','Too late',175,[.22],6.17],
     ['Fast reactor','Too early',240,[.22],1.37],
     ['Real-time agent','On time',305,[.22,1.22,2.22,3.22,4.15],4.69]
   ];
   rows.forEach(([name,result,y,obs,act],idx)=>{
     txt(34,y+7,name,22,600,INK);
     line(start,y,end,y,RULE,1.4);
     for(let i=0;i<=8;i++)if(i===0||i>=Math.min(act,curr))line(pos(i),y-5,pos(i),y+5,RULE,1.4);
     group(cursor,()=>line(x,y-15,x,y+15,INK,1.5,.75));
     obs.forEach((a,i)=>{
       hatch(k,pos(a)+9,pos(obs[i+1]||act)-9,y,x);
       observe(k,pos(a),y,curr-a);
     });
     action(k,pos(act),y,curr-act);
     group(smooth((curr-act)/.09),()=>txt(pos(act),y+34,result,20,600,idx===2?BLUE:RUST,'middle'));
   });
   observe(k,43,399,1);txt(63,406,'Observe',21,550,BLUE);
   hatch(k,304,338,399,350);txt(352,406,'Think',21,550,MUTED);
   action(k,626,399,1);txt(646,406,'Act',21,550,RUST);
 }
};

module.exports=[win];

return module.exports})()].flat();
const additions=[
{id:'gaps',label:'Response gaps',title:'Waiting for ',italic:'the first sound',h:394,seconds:8,
 steps:['The user finishes speaking.','The pipelined system completes each stage.','Fusion shortens the path to speech.','The duplex model can reply at a step boundary.'],
 draw(k,t){
 let {line,tag,txt,box,wave,group,ramp,arrow,BLUE,RUST,MUTED,INK,RULE}=k;
 txt(34,120,'User finishes',19,600,INK);
 line(217,110,217,330,INK,1.3,1,'4 4');arrow(213,114,0,INK,7);
 txt(685,120,'First audio →',19,600,BLUE,'end');
 let p=t*4;
 [['Pipelined',536,'Detector + STT + LLM + TTS'],['Fused',412,'Turn detector + speech LM'],['Full-duplex',280,'One or two steps']].forEach(([label,x,note],i)=>{
 let y=167+i*73,z=ramp(p,i+.05,i+.86);txt(34,y+6,label,21,600,INK);
 line(180,y,685,y,RULE,1);wave(174,211,y,13,MUTED);
 line(218,y,x,y,RUST,7,.16);if(z>0)line(218,y,218+(x-218)*z,y,RUST,7);
 group(.24+.76*z,()=>{wave(x+9,685,y,19,BLUE,1,i);txt(218,y+30,note,17,550,MUTED)});
 });line(35,370,66,370,RUST,6);txt(81,376,'Response gap',18,600,RUST);txt(686,376,'Schematic · not to scale',17,500,MUTED,'end')
 }},
{id:'arch',label:'Omni-Flow',title:'MiniCPM-o 4.5 ',italic:'architecture',h:435,seconds:9,
 steps:['A frame enters the vision encoder.','Whisper encodes the incoming audio.','Qwen3-8B reads the interleaved streams and chooses whether to speak.','Generated text and hidden states feed the speech decoder.'],
 draw(k,t){
 const {box,txt,line,arrow,dot,path,wave,group,ramp,travel,BLUE,RUST,INK,MUTED,RULE,PALE}=k;
 const mid=(x,y,s,z=20,c=INK,w=600)=>txt(x,y,s,z,w,c,'middle');
 const stage=t*4;
 const conn=(x,y,b,v,z,c)=>{line(x,y,b,v,c,1.8);arrow(b,v,Math.atan2(v-y,b-x)*180/Math.PI,c,8);travel(x,y,b,v,ramp(stage,z,z+.82),c)};
 for(let i=0;i<2;i++){
 let x=191+338*i;group(.31+.69*ramp(stage,i,i+.24),()=>{
 if(i===0){box(x-41,103,82,44,'none',RUST,2,4);path('M154 140 L177 117 L190 130 L198 122 L225 142',RUST,2);dot(210,114,4,RUST)}
 else wave(x-57,x+57,125,23,RUST,1,5);
 mid(x,172,i?'1 s of audio':'Video frame',18,RUST);conn(x,182,x,201,i,RUST);
 box(x-124,206,248,43,'#f1e9df','none');mid(x,234,i?'Whisper':'SigLIP 2');conn(x,250,x,277,1.54,RUST)
 })}
 box(67,281,586,54,'#e0e9f1','none');mid(360,315,'Qwen3-8B  ·  interleaved tokens',22,BLUE);
 conn(191,335,191,362,2.1,BLUE);conn(529,335,529,362,2.1,BLUE);
 mid(191,390,'Text',21,BLUE);box(405,365,248,40,'#e0e9f1','none');mid(529,391,'Speech decoder',19,BLUE);
 conn(653,385,678,385,3.05,BLUE);wave(681,706,385,16,BLUE)
 }},
{id:'embodiments',label:'Embodiments',title:'One question, ',italic:'four embodiments',h:426,seconds:9,
 steps:['A voice assistant listens while speaking.','A computer-use agent sees the screen and operates the keyboard and mouse.','A game-playing agent reacts to changes in the game.','A robot sees and acts in the physical world.'],
 draw(k,t){
 const {line,txt,box,dot,path,wave,arrow,group,ramp,BLUE,RUST,INK,RULE,MUTED,PALE}=k;
 const col=(x,s)=>txt(x,119,s,17,650,MUTED);
 col(100,'Agent');col(285,'Perceives');col(502,'Acts through');
 const data=[['Voice assistant','Audio','Speech'],['Computer use','Screen','Mouse and keys'],['Game playing','Game state','Game controls'],['Robot','Physical world','Motors']];
 for(let i=0;i<4;i++){
 let y=168+69*i;line(34,y-31,685,y-31,RULE);
 group(.27+.73*ramp(t*4,i,i+.52),()=>{
 txt(100,y+7,data[i][0],20,600,INK);txt(285,y+7,data[i][1],19,500,RUST);txt(502,y+7,data[i][2],19,500,BLUE);
 line(432,y-4,473,y-4,RUST,1.8);arrow(473,y-4,0,RUST,7);line(473,y+5,432,y+5,BLUE,1.8);arrow(432,y+5,180,BLUE,7);
 if(i===0)wave(35,78,y,20,BLUE,1,2);
 if(i===1){box(35,y-16,44,29,'none',BLUE,2,3);path('M56 '+(y+14)+' v6 m-11 0 h22',BLUE,2);path('M60 '+y+'l13 7 -7 1 -3 6z',RUST,1.8)}
 if(i===2){path('M34 '+(y+10)+' q2 -28 10 -25 h25 q8 -3 12 25 q0 12 -12 -2 h-24 q-11 14 -11 2Z',BLUE,2);line(42,y-3,52,y-3,BLUE,2);line(47,y-8,47,y+2,BLUE,2);dot(65,y-2,2.5,RUST);dot(72,y-6,2.5,RUST)}
 if(i===3){path('M34 393h31 M47 391 L41 368 L62 359 L75 372',BLUE,5);for(let [x,v] of [[41,368],[62,359]])dot(x,v,4,PALE,BLUE,2);path('M69 377l7 7 M80 367l7 7',RUST,2)}
 })}}},
{id:'concurrent',label:'Parallel activity',title:'A thought ',italic:'continues',h:414,seconds:10,
 steps:['You work through a research problem while washing dishes.','The plate begins to slip.','You adjust your grip immediately.','The same line of reasoning continues.'],
 draw(k,t){
 const {txt,line,dot,box,ramp,group,pulse,arrow,path,BLUE,RUST,INK,MUTED,RULE}=k;
 const x=190+t*491;const focus=417;const w=ramp(t,.44,.51);
 box(407,133,57,209,RUST,'none',0,1,.09);txt(focus,118,'Plate slips',19,650,RUST,'middle');line(focus,126,focus,175,RUST,1.6);arrow(focus,178,90,RUST,7);
 for(let [str,y] of [['Perception',190],['Action',263],['Reasoning',338]])txt(32,y+6,str,21,600,INK);
 for(let i=0;i<27;i++){let v=190+i*18.9;dot(v,190,i==12?6:3.7,v<x||t===1?i==12?RUST:BLUE:RULE)}
 for(let [a,b,c,s] of [[190,397,BLUE,'Wash'],[407,469,RUST,'Grip'],[479,681,BLUE,'Wash']]){
 box(a,243,b-a,41,c,'none',0,4,.12);txt((a+b)/2,270,s,18,650,c,'middle');if(x>a)line(a,284,Math.min(x,b),284,c,3)
 }
 line(190,338,681,338,RULE,4);line(190,338,x,338,BLUE,4);arrow(687,338,0,BLUE,9);
 if(t<1){line(x,157,x,355,INK,1,.5,'4 4');pulse(x,338,5,BLUE)}
 txt(190,378,'One research problem',20,600,BLUE);txt(686,378,'Time →',17,500,MUTED,'end')
 }},
{id:'practice2',label:'Learning',title:'From effort ',italic:'to intuition',h:402,seconds:9,
 steps:['In a new application the agent reads and explores.','Practice makes familiar actions fast.','A changed interface is a reason to slow down again.'],
 draw(k,t){
 let {txt,line,box,arrow,group,ramp,travel,dot,BLUE,RUST,INK,MUTED,RULE}=k;
 let rows=[['First encounter',['Read docs','Explore','Act']],['After practice',['Recognize','Act']],['After an update',['Notice change','Recheck','Act']]];
 rows.forEach(([title,cells],i)=>{let y=148+87*i;let x=227;let z=t*3-i;
 line(34,y-42,686,y-42,RULE);txt(34,y+6,title,20,600,INK);let widths=[[126,111,68],[137,68],[155,115,68]][i];
 for(let j=0;j<cells.length;j++){
 let w=widths[j],c=i===2&&j<2?RUST:BLUE;
 group(.30+.70*ramp(z,j/cells.length,(j+.9)/cells.length),()=>{box(x,y-23,w,46,c,'none',0,5,.11);txt(x+w/2,y+6,cells[j],18,600,c,'middle');if(j){line(x-36,y,x-6,y,MUTED,1.5);arrow(x-5,y,0,MUTED,7)}});x+=w+41}
 });txt(685,378,'Same task · different reasoning effort',17,500,MUTED,'end')
 }}];
items.push(...additions);
const diagrams=Object.fromEntries(items.map(d=>[d.id,d]));

const create=(tag,cl,parent,text)=>{
 const v=document.createElement(tag);v.className=cl;if(text!==undefined)v.textContent=text;parent.appendChild(v);return v
};
const icons={play:'M6 4 L19 12 L6 20 Z', pause:'M8 5V19M16 5V19',prev:'M6 5V19M18 5L9 12L18 19',next:'M18 5V19M6 5L15 12L6 19',replay:'M4 11A8 8 0 1 1 6 18M4 4V11H11',open:'M4 10V4H10 M14 4H20V10 M20 14V20H14 M10 20H4V14',close:'M5 5L19 19M19 5L5 19'};
const icon=(button,key,label)=>{
 button.title=label;button.setAttribute('aria-label',label);
 button.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[key]+'" fill="'+(key==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(key==='pause'?3.7:2)+'" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
const quiet=window.matchMedia('(prefers-reduced-motion: reduce)');
let nowPlaying,over;
const viewers=[];
function player(frame){
 const ids=frame.dataset.systems.split(' '),list=ids.map(id=>diagrams[id]);
 if(!list.length||list.some(d=>!d))return;
 const posters=frame.querySelector('.ot-posters');
 const wrap=document.createElement('div');wrap.className='ot-player';
 const pick=create('div','ot-pick',wrap);pick.setAttribute('role','group');pick.setAttribute('aria-label','Choose a diagram');
 const screen=create('div','ot-screen',wrap);const board=create('div','ot-board',screen);board.setAttribute('role','img');
 const controls=create('div','ot-controls',wrap);
 function button(key,name,action){
  const b=create('button','ot-btn',controls);b.type='button';icon(b,key,name);b.addEventListener('click',action);return b
 }
 let sel=0,s=list[0],fraction=1,step=-1,playing=false,speed=1,seen=false,start=0,req=0,last=0,dialog=null,wasPlaying=false,mark='';
 const play=button('play','Play',()=>playing?stop():go());
 const back=button('prev','Previous step',()=>jump(-1));
 const next=button('next','Next step',()=>jump(1));
 const bar=create('input','ot-seek',controls);bar.type='range';bar.min=0;bar.max=1000;bar.step=1;bar.value=1000;bar.setAttribute('aria-label','Scrub animation');
 const rate=create('button','ot-rate',controls,'1×');rate.type='button';rate.title='Playback speed';rate.setAttribute('aria-label','Playback speed, normal');
 const cc=create('button','ot-cc',controls);cc.type='button';cc.setAttribute('aria-label','Show step captions');cc.title='Show step captions';cc.setAttribute('aria-pressed','false');
 cc.innerHTML='<svg viewBox="0 0 24 22" aria-hidden="true" width="21" height="20"><rect x="1" y="3" width="22" height="16" fill="none" stroke="currentColor" stroke-width="1.6" rx="3"/><path d="M10 8.4a3.45 3.45 0 1 0 0 5.2 M19 8.4a3.45 3.45 0 1 0 0 5.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
 const zoom=button('open','Enlarge diagram',()=>dialog?dialog.close():enlarge());
 const read=create('div','ot-read',wrap);
 read.hidden=true;
 cc.onclick=()=>{read.hidden=!read.hidden;cc.setAttribute('aria-pressed',String(!read.hidden));cc.title=read.hidden?'Show step captions':'Hide step captions';cc.setAttribute('aria-label',cc.title)};
 const counter=create('span','ot-count',read);const spoken=create('span','ot-say',read);
 const tabs=list.map((d,i)=>{
   const b=create('button','ot-tab',pick,d.label);b.type='button';b.onclick=()=>choose(i,!quiet.matches);return b
 });
 if(tabs.length===1)pick.hidden=true;
 function sync(){
  const desired=playing?'pause':fraction>=1&&seen?'replay':'play';
  if(mark!==desired){icon(play,desired,desired==='pause'?'Pause':desired==='replay'?'Replay':'Play');mark=desired}
  wrap.dataset.state=playing?'playing':fraction===1?'complete':'paused';
 }
 function paint(p){
  fraction=Math.min(1,Math.max(0,p));const n=s.steps.length;
  board.innerHTML=render(s,fraction);
  bar.value=String(Math.round(1000*fraction));
  bar.style.setProperty('--pos',(100*fraction)+'%');
  const active=Math.min(n-1,Math.floor(fraction*n));if(active!==step){
   step=active;counter.textContent=(step+1)+' / '+n;spoken.textContent=s.steps[step];
   bar.setAttribute('aria-valuetext','Step '+(step+1)+' of '+n+'. '+s.steps[step])
  }
  back.disabled=fraction<.001;next.disabled=fraction>=1;
 }
 function stop(){
  playing=false;cancelAnimationFrame(req);sync();if(nowPlaying===stop)nowPlaying=null
 }
 function tick(ts){
  if(!playing)return;
  const p=(ts-start)*speed/(1000*s.seconds);
  if(p>=1){paint(1);stop();return}
  if(ts-last>=32){paint(p);last=ts}
  req=requestAnimationFrame(tick)
 }
 function go(){
  if(nowPlaying)nowPlaying();seen=true;if(fraction>=.999)paint(0);
  playing=true;nowPlaying=stop;start=performance.now()-fraction*1000*s.seconds/speed;
  sync();req=requestAnimationFrame(tick)
 }
 function jump(dir){
  seen=true;stop();
  const target=step+dir;
  if(target<0)paint(0);else if(target>=s.steps.length)paint(1);else paint((target+.72)/s.steps.length);
  sync()
 }
 function choose(i,auto){
  stop();sel=i;s=list[i];step=-1;seen=false;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  board.setAttribute('aria-label',(s.title+(s.italic||'')).replace(/[.?!]$/,'')+'. '+s.steps.join(' '));
  wrap.dataset.diagram=s.id;screen.scrollLeft=0;paint(1);sync();if(auto)go()
 }
 function enlarge(){
  const detail = makeZoomToggle();
  if(!HTMLDialogElement.prototype.showModal)return;
  let d=document.createElement('dialog');d.className='ot-dialog';d.setAttribute('aria-label','Diagram viewer');const topBefore=frame.getBoundingClientRect().top;frame.style.minHeight=frame.offsetHeight+'px';document.body.appendChild(d);d.appendChild(wrap);dialog=d;over=wrap;
  controls.insertBefore(detail, zoom);icon(zoom,'close','Close enlarged diagram');d.showModal();zoom.focus({preventScroll:true});
  d.onclose=()=>{detail.remove();dialog=null;over=null;icon(zoom,'open','Enlarge diagram');frame.insertBefore(wrap,posters);frame.style.minHeight='';d.remove();zoom.focus({preventScroll:true});window.scrollBy(0,frame.getBoundingClientRect().top-topBefore)};
  d.onclick=e=>{if(e.target===d)d.close()}
 }
 bar.oninput=()=>{seen=true;stop();paint(Number(bar.value)/1000);sync()};
 rate.onclick=()=>{speed=speed===1?.5:speed===.5?1.5:1;rate.textContent=speed+'×';rate.setAttribute('aria-label','Playback speed '+speed+' times');if(playing)start=performance.now()-fraction*1000*s.seconds/speed};
 choose(0,false);
 posters.before(wrap);frame.classList.add('ot-alive');
 if(!window.HTMLDialogElement||!window.HTMLDialogElement.prototype.showModal)zoom.hidden=true;
 if('IntersectionObserver' in window){
  const obs=new IntersectionObserver(entries=>{for(const e of entries){
    if(dialog)continue;
    if(e.intersectionRatio>=.46&&!seen&&!quiet.matches&&!over&&!document.hidden){
     requestAnimationFrame(()=>{
       if(seen||quiet.matches||over||document.hidden)return;
       const r=frame.getBoundingClientRect(),v=Math.min(r.bottom,innerHeight)-Math.max(0,r.top);
       if(v>=.45*r.height)go()
     })
    }
    else if(!e.isIntersecting&&playing)stop()
  }},{threshold:[0,.46]});
  obs.observe(frame)
 }
 const ctl={frame,stop,go,choose,specs:list,get state(){return {id:s.id,t:fraction,playing}}};viewers.push(ctl);return ctl
}
document.querySelectorAll('figure[data-systems]').forEach(f=>{try{player(f)}catch(e){console.error('Unable to draw diagram',e)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&nowPlaying)nowPlaying()});
if(quiet.addEventListener)quiet.addEventListener('change',()=>{if(quiet.matches&&nowPlaying)nowPlaying()});

function makeZoomToggle(){
 const toggle=document.createElement('button');
 toggle.className='ot-detail';
 toggle.type='button';
 toggle.textContent='Zoom in';
 toggle.onclick=()=>{
  const dialog=toggle.closest('dialog');
  const active=dialog.classList.toggle('ot-magnified');
  toggle.textContent=active?'Fit view':'Zoom in';
  const pane=dialog.querySelector('.ot-screen, .static-drawing');
  pane.scrollTo(0,0);
 };
 return toggle;
}
if(typeof HTMLDialogElement!=='undefined' && HTMLDialogElement.prototype.showModal){
 document.querySelectorAll('figure .static-drawing').forEach(pic=>{
 const b=document.createElement('button');b.type='button';b.className='zoom';b.textContent='Enlarge ↗';b.setAttribute('aria-label','Enlarge '+pic.closest('figure').id.replace('-',' '));pic.after(b);
 b.onclick=()=>{const d=document.createElement('dialog');d.className='ot-static-view';d.setAttribute('aria-label',b.getAttribute('aria-label'));
 const close=document.createElement('button');close.type='button';close.textContent='Close ×';close.onclick=()=>d.close();
 d.append(close,makeZoomToggle(),pic.cloneNode(true));document.body.appendChild(d);d.onclose=()=>{d.remove();b.focus({preventScroll:true})};d.onclick=e=>{if(e.target===d)d.close()};d.showModal();close.focus()}
 });
}
})();

// When a work appears more than once, return to the particular sentence just read.
(() => {
  const refs = document.querySelector('.ot-bib');
  if (!refs) return;
  document.addEventListener('click', event => {
    const link = event.target.closest('.ot-cite a');
    if (!link || !link.id || !link.hash) return;
    const entry = document.getElementById(link.hash.slice(1));
    if (!entry || !refs.contains(entry)) return;
    const source = document.getElementById(link.dataset.loc);
    const previous = entry.querySelector('.ot-selected');
    if (previous) previous.classList.remove('ot-selected');
    if (source && entry.contains(source)) source.classList.add('ot-selected');
    const back = entry.querySelector('.ot-return');
    if (back) back.setAttribute('href', '#' + link.id);
  });
})();
