(function(){
  const svg=document.getElementById('map');
  const w=800,h=420; svg.setAttribute('width','100%'); svg.setAttribute('viewBox','0 0 '+w+' '+h);
  // simple grid-based rough regions
  const colors=["#cce6ff","#ffd9a8","#ffcdd2","#d1ffd6","#e0c3ff"];
  const data=[{x:40,y:60,r:70,label:'N'}, {x:180,y:120,r:60,label:'S'}, {x:320,y:90,r:90,label:'E'}, {x:470,y:180,r:80,label:'W'}, {x:610,y:110,r:75,label:'Mid'}];
  data.forEach((d,i)=>{
    const g=document.createElementNS('http://www.w3.org/2000/svg','g');
    const r=d.r; const cx=d.x; const cy=d.y;
    const circle=document.createElementNS('http://www.w3.org/2000/svg','circle');
    circle.setAttribute('cx',cx); circle.setAttribute('cy',cy); circle.setAttribute('r',r);
    circle.setAttribute('fill',colors[i%colors.length]);
    circle.setAttribute('stroke','#888'); circle.setAttribute('stroke-width','2');
    const text=document.createElementNS('http://www.w3.org/2000/svg','text');
    text.setAttribute('x',cx); text.setAttribute('y',cy+4); text.setAttribute('text-anchor','middle'); text.setAttribute('font-size','14'); text.textContent=d.label;
    g.appendChild(circle); g.appendChild(text);
    g.style.cursor='pointer';
    g.addEventListener('click', ()=>{ document.getElementById('note').textContent='Region '+d.label+': rate ~ '+(4.8+Math.random()*2.2).toFixed(2)+'%'});
    svg.appendChild(g);
  });
})();