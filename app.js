(function(){
  var d=document.documentElement,q=new URLSearchParams(location.search).get('lang'),l=q||localStorage.getItem('cpl')||'es';
  function set(x){d.lang=x;try{localStorage.setItem('cpl',x)}catch(e){}}
  set(l==='en'?'en':'es');
  var b=document.getElementById('langbtn');
  if(b)b.addEventListener('click',function(){set(d.lang==='es'?'en':'es')});
  document.querySelectorAll('a[href]').forEach(function(a){ /* keep language on internal links via localStorage */ });
})();
function sendForm(e){e.preventDefault();var n=document.getElementById('fn').value,m=document.getElementById('fm').value,c=document.getElementById('fc').value;
 var b=encodeURIComponent('Nombre / Name: '+n+'\n\n'+m+'\n\nContacto / Contact: '+c);
 location.href='mailto:carolinanotary@hotmail.com?subject='+encodeURIComponent('Cita / Appointment')+'&body='+b;return false}
