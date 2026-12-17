// Media coverage lists show a few outlets; "[+] more" reveals the rest in
// place and "[-] less" hides them again. Each list toggles on its own.
document.addEventListener('click', function (e) {
  var button = e.target.closest('.press-toggle');
  if (!button) return;
  var open = button.parentNode.classList.toggle('open');
  button.setAttribute('aria-expanded', open ? 'true' : 'false');
  button.textContent = open ? '[-] less' : '[+] more';
});
