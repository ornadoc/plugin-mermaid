// securityLevel strict: diagram text cannot add HTML, scripts or click handlers.
(function(){
  var m=window.mermaid;if(!m)return;
  var dark=getComputedStyle(document.documentElement).colorScheme==="dark";
  m.initialize({startOnLoad:false,securityLevel:"strict",theme:dark?"dark":"default"});
  m.run({querySelector:".mermaid pre"});
})();
