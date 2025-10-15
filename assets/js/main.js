
function coffeeSteam() {
  const emoji = document.createElement('div');
  emoji.textContent = '☕';
  emoji.style.position = 'fixed';
  emoji.style.left = Math.random() * window.innerWidth + 'px';
  emoji.style.bottom = '0';
  emoji.style.opacity = 0.8;
  emoji.style.transition = '3s';
  document.body.appendChild(emoji);
  setTimeout(() => {
    emoji.style.transform = 'translateY(-100vh)';
    emoji.style.opacity = 0;
  }, 100);
  setTimeout(() => emoji.remove(), 3000);
}
setInterval(coffeeSteam, 1500);
