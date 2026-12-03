{
window.esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const s=document.querySelector('#line svg');
if(s){
const A='#e5484d';

const draw=()=>{
  const W=s.clientWidth,H=s.clientHeight;if(!W)return;
  const narrow=W<560,mx=W/2,my=H*.52,mw=Math.min(W*.24,220),mh=Math.min(H*.5,170);
  const belt=my+mh/2;
  let g=`<g style="color:var(--ink)">`;
  // grid
  for(let x=0;x<W;x+=40)g+=`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="var(--line)" stroke-width="1"/>`;
  for(let y=0;y<H;y+=40)g+=`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="var(--line)" stroke-width="1"/>`;
  // belt
  g+=`<line x1="16" y1="${belt}" x2="${W-16}" y2="${belt}" stroke="currentColor" stroke-width="3"/>`;
  for(let x=30;x<W-16;x+=46)g+=`<circle cx="${x}" cy="${belt+12}" r="8" fill="var(--bg)" stroke="currentColor" stroke-width="2"/>`;
  g+=`<line class="flow" x1="16" y1="${belt-6}" x2="${W-16}" y2="${belt-6}" stroke="${A}" stroke-width="3"/>`;
  // incoming messy papers
  const inN=narrow?2:4;
  for(let i=0;i<inN;i++){const w=46,h=58,x=30+i*((mx-mw/2-90)/Math.max(inN-1,1)),y=belt-h-8,rot=[-9,6,-4,10][i];
    g+=`<g transform="translate(${x} ${y}) rotate(${rot} ${w/2} ${h})"><path d="M0 0h${w-10}l10 10v${h-10}h-${w}z" fill="var(--bg)" stroke="currentColor" stroke-width="2"/>${[14,24,34,44].map((yy,j)=>`<line x1="8" y1="${yy}" x2="${8+(j%2?20:30)}" y2="${yy}" stroke="currentColor" stroke-opacity=".5" stroke-width="2"/>`).join('')}</g>`;}
  // machine
  const x0=mx-mw/2,y0=belt-mh;
  g+=`<rect x="${x0}" y="${y0}" width="${mw}" height="${mh}" fill="var(--bg)" stroke="currentColor" stroke-width="3"/>`;
  g+=`<rect x="${x0}" y="${y0}" width="${mw}" height="${mh*.22}" fill="${A}"/>`;
  g+=`<text x="${mx}" y="${y0+mh*.15}" text-anchor="middle" fill="#fff" font-size="${narrow?12:14}" font-weight="700" font-stretch="115%">AUTOMATE</text>`;
  const gr=Math.min(mw,mh)*.2,gx=mx,gy=y0+mh*.6;
  let teeth='';for(let k=0;k<8;k++){const a=k*Math.PI/4;teeth+=`<rect x="${gx-5}" y="${gy-gr-9}" width="10" height="12" fill="currentColor" transform="rotate(${k*45} ${gx} ${gy})"/>`;}
  g+=`<g>${teeth}<circle cx="${gx}" cy="${gy}" r="${gr}" fill="var(--bg)" stroke="currentColor" stroke-width="3"/><circle cx="${gx}" cy="${gy}" r="${gr*.35}" fill="currentColor"/></g>`;
  g+=`<rect x="${x0-14}" y="${belt-34}" width="14" height="34" fill="currentColor"/><rect x="${x0+mw}" y="${belt-34}" width="14" height="34" fill="currentColor"/>`;
  // outgoing tidy output: stacked files + spreadsheet
  const ox=x0+mw+40,ow=W-16-ox;
  if(ow>80){
    const fw=Math.min(ow*.38,90);
    for(let k=0;k<3;k++)g+=`<path d="M${ox+k*6} ${belt-70+k*6}h${fw*.4}l8 8h${fw*.6-8}v${56-k*6}h-${fw}z" fill="var(--bg)" stroke="currentColor" stroke-width="2"/>`;
    const tx=ox+fw+26,tw=Math.min(W-16-tx,200);
    if(tw>70){const rows=5,rh=14;for(let r=0;r<rows;r++){g+=`<rect x="${tx}" y="${belt-8-rh*(rows-r)}" width="${tw}" height="${rh}" fill="${r==0?A:'var(--bg)'}" stroke="currentColor" stroke-width="1.5"/>`;g+=`<line x1="${tx+tw*.4}" y1="${belt-8-rh*(rows-r)}" x2="${tx+tw*.4}" y2="${belt-8-rh*(rows-r-1)}" stroke="currentColor" stroke-width="1.5"/>`;}}
  }
  if(!narrow){g+=`<text x="30" y="${belt+44}" fill="currentColor" font-size="14" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">Scans, invoices, chats</text><text x="${W-30}" y="${belt+44}" text-anchor="end" fill="currentColor" font-size="14" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">Filed, checked, reported</text>`;}
  s.innerHTML=g+`</g>`;
};
const ro=new ResizeObserver(draw);ro.observe(s);draw();

}
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
  const out=b.closest('.fl').querySelector('.copied');
  try{await navigator.clipboard.writeText(b.dataset.copy);out.textContent='Email copied: '+b.dataset.copy;}
  catch(e){out.textContent='Email: '+b.dataset.copy;}
}));
}
