let i = 120;
function animation(){
  document.body.style.background("background: linear-gradient(${i}deg in oklch, #00cccc, #cc00cc);");
  i = (i + 1) % 360;
  requestAnimationFrame(animation);
}
animation();
