document.querySelectorAll('.sub button').forEach(b=>b.addEventListener('click',()=>{const li=b.parentElement,o=li.classList.toggle('open');b.setAttribute('aria-expanded',o)}));
