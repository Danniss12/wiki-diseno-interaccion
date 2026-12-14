'use strict';

const sendButton = document.querySelector('#enviar');
const statusText = document.querySelector('#estado');
const animationButton = document.querySelector('#animar');
const animationPanel = document.querySelector('#animacion');

sendButton.hidden = false;
animationButton.hidden = false;

sendButton.addEventListener('click', () => {
  sendButton.disabled = true;
  statusText.textContent = 'Subiendo archivo…';

  window.setTimeout(() => {
    statusText.textContent = 'Entrega enviada.';
    sendButton.textContent = 'Repetir simulación';
    sendButton.disabled = false;
  }, 1300);
});

animationButton.addEventListener('click', () => {
  if (animationPanel.firstChild) {
    animationPanel.replaceChildren();
    animationButton.textContent = 'Reproducir animación';
    return;
  }

  const image = new Image(480, 270);
  image.alt = 'La pantalla pasa de Enviar archivo a Subiendo archivo y finalmente a Entrega enviada.';
  image.src = 'media/03_envio_de_tarea.gif';
  animationPanel.append(image);
  animationButton.textContent = 'Ocultar animación';
});

const viewer = document.querySelector('#visor');
const expandedImage = document.querySelector('#imagen-ampliada');
document.querySelectorAll('[data-ampliar]').forEach(link => {
  link.addEventListener('click', event => {
    if (typeof viewer.showModal !== 'function') return;
    event.preventDefault();
    expandedImage.src = link.getAttribute('href');
    expandedImage.alt = link.querySelector('img')?.alt || 'Secuencia de los tres estados del envío de una tarea.';
    viewer.showModal();
  });
});
document.querySelector('#cerrar-visor').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) {
    const bounds = viewer.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) viewer.close();
  }
});
