var main = document.querySelector("#main");
var crsur = document.querySelector(".cursor");

main.addEventListener("mousemove", function(dets){
  crsur.style.left = dets.x+"px";
  crsur.style.top = dets.y+"px";
})