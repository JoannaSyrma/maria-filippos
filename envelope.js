
const artImages = [new Image(),new Image()];
const envelope = document.getElementById('envelope');
const layers = ['envelope-left','envelope-right','envelope-bottom','envelope-flap'].map(c=>envelope.querySelector('.'+c+' canvas'));
function drawEnvelope(){
 if(envelope.classList.contains('opening')||envelope.hidden)return;
 const portrait=matchMedia('(orientation:portrait)').matches;
 const im=artImages[portrait?1:0]; if(!im.complete||!im.naturalWidth)return;
 const W=envelope.clientWidth,H=envelope.clientHeight, dpr=Math.min(devicePixelRatio||1,2);
 const w=Math.round(W*dpr),h=Math.round(H*dpr);
 const s=Math.max(w/im.width,h/im.height), ox=(w-im.width*s)/2,oy=(h-im.height*s)/2;
 const xy=(x,y)=>[ox+x*im.width*s,oy+y*im.height*s];
 const [cx,cy]=xy(.5,portrait?.504:.545);
 const radius=(portrait?.218:.107)*im.width*s;
 const join=cy;
 const polys=[[[0,0],[cx,join],[0,h]],[[w,0],[cx,join],[w,h]],[[0,h],[cx,join],[w,h]],[[0,0],[w,0],[cx,join]]];
 const full=document.createElement('canvas');full.width=w;full.height=h;const fc=full.getContext('2d');fc.drawImage(im,ox,oy,im.width*s,im.height*s);
 // Remove the original embossed label. Keep the surrounding paper at native resolution.
 const badgeArt=document.createElement('canvas');badgeArt.width=im.width;badgeArt.height=im.height;
 const ac=badgeArt.getContext('2d',{willReadFrequently:true});ac.drawImage(im,0,0);
 const region=portrait?[42,1374,857,180]:[508,773,658,154];
 const sample=portrait?[205,1560,531,86]:[663,716,345,67];
 const [rx,ry,rw,rh]=region,[px0,py0,pw0,ph0]=sample;
 // Match the exact color of the neighboring paper with the source paper's fine-grain detail.
 const texture=ac.getImageData(px0,py0,pw0,ph0);
 const avg=(data)=>{let a=[0,0,0],n=data.length/4;for(let i=0;i<data.length;i+=4){a[0]+=data[i];a[1]+=data[i+1];a[2]+=data[i+2]}return a.map(v=>v/n)};
 const texMean=avg(texture.data);
 const stripsX=Math.round(im.width*.40),stripsW=Math.round(im.width*.20);
 const aTop=avg(ac.getImageData(stripsX,ry-15,stripsW,12).data);
 const aBottom=avg(ac.getImageData(stripsX,Math.min(im.height-12,ry+rh+2),stripsW,12).data);
 const dest=ac.getImageData(rx,ry,rw,rh);
 const mirror=(n,len)=>{const a=n%(2*len);return a<len?a:2*len-a-1};
 for(let yy=0;yy<rh;yy++)for(let xx=0;xx<rw;xx++){
  const alpha=Math.min(1,Math.min(xx,rw-1-xx,yy,rh-1-yy)/12);
  const si=(mirror(yy,ph0)*pw0+mirror(xx,pw0))*4,di=(yy*rw+xx)*4;
  for(let k=0;k<3;k++){
   const target=aTop[k]+(aBottom[k]-aTop[k])*yy/(rh-1);
   const v=target+texture.data[si+k]-texMean[k];
   dest.data[di+k]=dest.data[di+k]*(1-alpha)+v*alpha;
  }
 }
 ac.putImageData(dest,rx,ry);

 fc.clearRect(0,0,w,h);fc.drawImage(badgeArt,ox,oy,im.width*s,im.height*s);
 const closed=envelope.querySelector('.closed-art');closed.width=w;closed.height=h;closed.getContext('2d').drawImage(full,0,0);
 // A complete lower paper face underneath the seal; no transparent circular cutout.
 const repair=document.createElement('canvas');repair.width=w;repair.height=h;const rc=repair.getContext('2d');rc.drawImage(full,0,0);
 const patch=document.createElement('canvas');patch.width=w;patch.height=h;const pc=patch.getContext('2d');
 const rect=portrait?[.35,.735,.30,.087]:[.39,.735,.22,.102];
 const [px,py,pw,ph]=rect.map((n,i)=>n*(i%2?im.height:im.width));
 const tw=pw*s,th=ph*s;
 // Reuse the same paper at its native scale, mirror adjoining tiles to avoid hard joins.
 const n=radius*1.35;
 for(let row=0,y=cy-n;y<cy+n;y+=th,row++){
  for(let col=0,x=cx-n;x<cx+n;x+=tw,col++){
   pc.save();pc.translate(x+(col%2?tw:0),y+(row%2?th:0));pc.scale(col%2?-1:1,row%2?-1:1);
   pc.drawImage(im,px,py,pw,ph,0,0,tw,th);pc.restore();
  }
 }
 // Continue the paper folds underneath the wax with matching highlights and shadows.
 pc.save();pc.lineCap='round';pc.lineJoin='round';
 const seam=(color,width,offset)=>{pc.strokeStyle=color;pc.lineWidth=width;pc.beginPath();pc.moveTo(cx-n,join+n*(h-join)/Math.max(cx,1)+offset);pc.lineTo(cx,join+offset);pc.lineTo(cx+n,join+n*(h-join)/Math.max(cx,1)+offset);pc.stroke()};
 seam('rgba(105,86,67,.12)',Math.max(1.5,3*dpr),1.2*dpr);seam('rgba(255,251,242,.85)',Math.max(1,1.5*dpr),-1*dpr);
 pc.restore();
 // Feather only the reconstructed paper, not the artwork or the label.
 pc.globalCompositeOperation='destination-in';const g=pc.createRadialGradient(cx,cy,radius*1.02,cx,cy,radius*1.30);g.addColorStop(0,'black');g.addColorStop(1,'transparent');pc.fillStyle=g;pc.fillRect(0,0,w,h);pc.globalCompositeOperation='source-over';rc.drawImage(patch,0,0);
 layers.forEach((canvas,i)=>{
  canvas.width=w;canvas.height=h;const c=canvas.getContext('2d');
  c.save();c.beginPath();polys[i].forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();c.drawImage(i===3?full:repair,0,0);c.restore();
  if(i===3){c.save();c.beginPath();c.arc(cx,cy,radius,0,Math.PI*2);c.clip();c.drawImage(full,0,0);c.restore();}
 });
 // Cut out only the wax along its real, irregular gold outline.
 // Paths are traced from the two original source images (native pixel coordinates
 // relative to the square crop); no surrounding lace or paper is included.
 const hover=envelope.querySelector('.seal-hover-art');
 const crop=portrait?{x:235,y:608,size:470,path:
  'M235 46 C261 45 275 56 295 63 C316 71 341 77 359 93 C380 110 393 131 399 155 C406 183 420 203 420 229 C422 256 406 278 400 302 C394 329 381 350 359 369 C343 382 321 388 297 394 C276 402 258 413 235 410 C207 411 192 402 175 397 C150 391 126 379 108 364 C91 348 86 331 76 308 C68 286 49 258 50 231 C47 206 57 184 68 158 C75 132 85 112 105 96 C127 77 151 72 176 64 C199 54 212 46 235 46 Z'
 }:{x:627,y:304,size:418,path:
  'M209 54 C231 53 250 63 268 71 C289 78 312 85 327 100 C344 116 347 134 352 156 C359 177 365 187 364 209 C365 231 353 247 350 270 C346 293 339 310 321 323 C303 336 283 337 263 347 C242 357 224 360 207 359 C185 359 169 349 150 342 C126 334 105 327 89 310 C75 294 70 274 65 254 C58 233 52 220 54 198 C54 177 66 158 70 140 C76 117 85 103 104 90 C124 80 144 77 163 70 C178 62 192 54 209 54 Z'
 };
 hover.width=crop.size;hover.height=crop.size;
 const hc=hover.getContext('2d');
 hc.save();
 // Slight inner inset keeps the transparent anti-aliased edge completely on gold.
 hc.translate(crop.size/2,crop.size/2);
 hc.scale(.985,.985);
 hc.translate(-crop.size/2,-crop.size/2);
 hc.clip(new Path2D(crop.path));
 hc.setTransform(1,0,0,1,0,0);
 hc.drawImage(im,crop.x,crop.y,crop.size,crop.size,0,0,crop.size,crop.size);
 hc.restore();
 envelope.style.setProperty('--hover-sd',(crop.size*s/dpr)+'px');
 envelope.style.setProperty('--hover-x',((ox+(crop.x+crop.size/2)*s)/w*100)+'%');
 envelope.style.setProperty('--hover-y',((oy+(crop.y+crop.size/2)*s)/h*100)+'%');
 envelope.classList.add('art-ready');envelope.querySelector('#open').disabled=false;
 envelope.style.setProperty('--sx',(cx/w*100)+'%');envelope.style.setProperty('--sy',(cy/h*100)+'%');envelope.style.setProperty('--sd',(2*radius/dpr)+'px');
 envelope.style.setProperty('--hint-bottom',Math.max(3,100-(oy+im.height*s*.89)/h*100)+'%');
}
artImages.forEach(im=>im.onload=drawEnvelope);
artImages[0].src="assets/envelope-desktop.webp";artImages[1].src="assets/envelope-mobile.webp";
window.addEventListener('resize',drawEnvelope);
