const canvas=document.querySelector('canvas'), c=canvas.getContext('2d');
const play=document.querySelector('#play'),stop=document.querySelector('#stop'),music=document.querySelector('#music');
const songStart=120;
let player,attempt=0,waitTimer,silent=false;
const assets={}, duration=42;
let time=0, previous=0, running=false, request=0;
function ease(start,end){let p=Math.min(1,Math.max(0,(time-start)/(end-start)));return p*p*(3-2*p)}
function sprite(name,x,y,h,alpha=1){const image=assets[name];c.save();c.globalAlpha=alpha;c.drawImage(image,x-h*image.width/image.height/2,y,h*image.width/image.height,h);c.restore()}
const shoeBaselines=[227, 227, 228, 229, 226, 228, 227, 228];
const memory=document.createElement('canvas');memory.width=1440;memory.height=1080;
const sea=memory.getContext('2d');sea.scale(3,3);
function future(){
 const elapsed=Math.max(0,time-19),travel=Math.min(1,Math.max(0,(time-22)/11));
 sea.clearRect(0,0,480,360);
 sea.drawImage(assets.shore,-10*travel,0,496,360);
 const cx=-70+620*travel,base=291+3*travel;
 const phase=elapsed*3.7,pose=Math.floor(phase)%4;
 const bob=1.1*Math.cos(phase*Math.PI);
 sea.fillStyle='rgba(85,48,42,.18)';sea.beginPath();sea.ellipse(cx,base,69,5,-.04,0,Math.PI*2);sea.fill();
 sea.drawImage(assets.together,pose*240,0,240,320,cx-70,base-181+bob,140,184);

}
function render(){
 const ratio=Math.max(2,Math.min(3,window.devicePixelRatio||1));
 if(canvas.width!==960*ratio){canvas.width=960*ratio;canvas.height=720*ratio}
 c.setTransform(ratio,0,0,ratio,0,0);c.imageSmoothingQuality='high';
 const gaze=ease(2.6,3.25),her=ease(6.6,9.2),his=ease(9.2,12.8);
 const head=ease(12.8,16.4), aim=ease(18.2,20.3)-ease(36,38), iris=ease(20.3,26.8)-ease(33,37.5);
 const unit=189*.92/550;
 const left=698-176*unit, top=381-550*unit;
 const px=189*.92/1516, detailX=698-(971/2-340)*px,detailY=top+106*px;
 const eyeX=detailX+46.2*px, eyeY=detailY+27.2*px;
 const faceX=left+147*unit, faceY=top+52*unit;
 const focusX=480+(195-480)*her+(faceX-195)*his+(eyeX-faceX)*aim;
 const focusY=360+(260-360)*her+(faceY-260)*his+(eyeY-faceY)*aim;
 const framing=(1+.13*ease(3.1,7.1))*(1+1.3*her)*Math.exp(Math.log(9)*head+Math.log(21)*iris);
 c.save();c.translate(480,360);c.scale(framing,framing);c.translate(-focusX,-focusY);
 c.drawImage(assets.classroom,0,0,960,720);
 c.save();c.globalAlpha=gaze;c.drawImage(assets['seat-glance'],104,209);c.restore();
 const walk=ease(.25,2.8),x=737-39*walk, floor=332+49*walk, h=128+61*walk;
 const frame=Math.floor(walk*12)%8;
 c.save();c.globalAlpha=ease(.22,.55);
 c.fillStyle='rgba(65,35,15,.18)';c.beginPath();c.ellipse(x,floor,h*.13,3,0,0,Math.PI*2);c.fill();
 const settle=ease(2.38,2.78);
 if(settle<1){c.save();c.globalAlpha*=1-settle;c.drawImage(assets.stride,frame*240,0,240,240,x-h/2,floor-h*shoeBaselines[frame]/240,h,h);c.restore()}
 if(settle>0)sprite('doorway-man',x,floor-h*.92,h*.92,settle);
 if(time>13){
  c.save();c.globalAlpha=ease(13,15.9);
  c.drawImage(assets['smile-detail'],left+124*unit,top+59*unit,31*unit,20*unit);c.restore();
 }
 if(time>14 && time<37.6){
  c.save();c.globalAlpha=ease(14,17)*(1-ease(36.6,37.6));
  c.drawImage(assets['eye-blend'],detailX,detailY,76*px,52*px);c.restore();
 }
 if(time>19 && time<35){
  future();c.save();c.translate(detailX,detailY);c.scale(px/10,px/10);
  sea.save();sea.globalCompositeOperation='destination-in';
  sea.drawImage(assets['iris-matte'],0,0,480,360);sea.restore();
  const strength=ease(20.3,25.6)*(1-ease(33,35));
  c.globalAlpha=.55*strength;c.drawImage(memory,400,230,120,720/7);
  c.globalCompositeOperation='screen';c.globalAlpha=.48*strength;
  c.drawImage(memory,400,230,120,720/7);c.restore()
 }
 if(time>37.4){
  const pixel=189*.92/1516;
  const dx=x-assets['doorway-man'].width*pixel/2+271*pixel, dy=top+52*pixel;
  c.save();c.globalAlpha=ease(37.4,38.15);c.drawImage(assets.lids,dx,dy,242*pixel,212*pixel);
  c.globalAlpha=ease(38.15,39.8);c.drawImage(assets['last-smile'],dx,dy,242*pixel,212*pixel);c.restore()
 }
 c.restore();
 const beat=ease(2.95,3.35)-ease(3.35,4.12)+.6*(ease(4.12,4.4)-ease(4.4,5.1));
 const light=c.createRadialGradient(448,245,5,448,245,490);light.addColorStop(0,'rgba(255,224,165,'+beat*.31+')');light.addColorStop(1,'transparent');c.fillStyle=light;c.fillRect(0,0,960,720);
 for(let i=0;i<24;i++){
  const phase=(time-3.18-i*.072)/2.6;
  if(phase<=0||phase>=1)continue;
  const px=205+(i*137%475)+14*Math.sin(phase*3+i);
  const py=236+(i*53%115)-64*phase;
  const r=1.2+2*Math.sin(phase*Math.PI);
  c.fillStyle='rgba(255,242,192,'+(.82*Math.sin(phase*Math.PI))+')';c.beginPath();c.moveTo(px,py-r*1.7);c.quadraticCurveTo(px,py,px+r,py);c.quadraticCurveTo(px,py,px,py+r*1.7);c.quadraticCurveTo(px,py,px-r,py);c.quadraticCurveTo(px,py,px,py-r*1.7);c.fill();
 }
 c.restore();

}
function finish(rewind){
 attempt++;clearTimeout(waitTimer);cancelAnimationFrame(request);running=false;
 if(player){player.destroy();player=null}
 music.hidden=true;music.innerHTML='<div id="song"></div>';play.disabled=false;stop.disabled=rewind;
 if(rewind)time=0;render()
}
function tick(now){
 if(!running)return;
 time=Math.min(duration,silent?time+(now-previous)/1000:Math.max(0,player.getCurrentTime()-songStart));previous=now;render();
 if(time>=duration){finish(false);return}request=requestAnimationFrame(tick)
}
function begin(muted){
 silent=muted;running=true;previous=performance.now();cancelAnimationFrame(request);request=requestAnimationFrame(tick)
}
function attach(token){
 if(token!==attempt)return;
 if(!window.YT?.Player){waitTimer=setTimeout(()=>attach(token),150);return}
 music.hidden=false;
 player=new YT.Player('song',{videoId:'iKzRIweSBLA',playerVars:{start:songStart,autoplay:1,playsinline:1,origin:location.origin},events:{
 onReady:e=>{if(token===attempt)e.target.playVideo()},
 onStateChange:({data})=>{if(token!==attempt)return;if(data===1)begin(false);if(data===2){running=false;cancelAnimationFrame(request)}},
 onError:()=>{if(token===attempt){music.hidden=true;begin(true)}}
 }})
}
play.onclick=()=>{time=0;render();play.disabled=true;stop.disabled=false;attach(++attempt);const token=attempt;setTimeout(()=>{if(token===attempt&&!player&&!running){clearTimeout(waitTimer);begin(true)}},8000)};
stop.onclick=()=>finish(true);
Promise.all(['classroom','seat-glance','stride','doorway-man','smile-detail','eye-blend','iris-matte','shore','together','lids','last-smile'].map(async name=>{let img=new Image();img.src=name+'.webp';await img.decode();assets[name]=img})).then(()=>{render();play.disabled=false});
