document.addEventListener('DOMContentLoaded', function(){
  const form = document.querySelector('form');
  if(form){form.addEventListener('submit', function(e){e.preventDefault();alert('Merci! Votre message a été envoyé.');form.reset();});}
  const btns = document.querySelectorAll('.btn');
  btns.forEach(btn => {btn.addEventListener('mouseenter', ()=>btn.style.background='#1565c0');btn.addEventListener('mouseleave', ()=>btn.style.background='#0d47a1');});
  const searchInput = document.getElementById('searchInput');
  if(searchInput){searchInput.addEventListener('input', function(){console.log('Recherche: '+this.value);});}
});