(function(){var s={f:'all',h:'all'};
function apply(){document.querySelectorAll('#cards article').forEach(function(c){
var okf=s.f==='all'||c.dataset.f.split(' ').indexOf(s.f)>-1,okh=s.h==='all'||c.dataset.h.split(' ').indexOf(s.h)>-1;c.hidden=!(okf&&okh)})}
document.querySelectorAll('.filters').forEach(function(g){g.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){
g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});s[g.dataset.k]=b.dataset.v;apply()})})})})();
