(() => {
  'use strict';

  const config = window.ThaiConfig;
  if (!config) return;
  const confirmed = /^55[1-9]\d{9,10}$/.test(config.confirmedWhatsApp);
  const destination = message => confirmed
    ? 'https://wa.me/' + config.confirmedWhatsApp + '?text=' + encodeURIComponent(message)
    : config.bookingUrl;

  document.querySelectorAll('[data-wa]').forEach(link => {
    link.href = destination(config.messages[link.dataset.wa] ?? config.messages.general);
  });

  const form = document.getElementById('interest-form');
  if (!form) return;

  form.action = config.bookingUrl;
  const name = document.getElementById('interest-name');
  const topic = document.getElementById('interest-topic');
  const time = document.getElementById('interest-time');
  const status = document.getElementById('form-status');

  if (confirmed) {
    status.textContent = 'Você pode revisar a mensagem com os dados informados antes de enviá-la pelo WhatsApp.';
  }

  name.addEventListener('input', () => name.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!name.value.trim()) {
      name.setCustomValidity('Informe seu nome para continuar.');
      name.reportValidity();
      return;
    }

    let message = config.messages.general;
    if (confirmed) {
      message = 'Olá, Thai! Meu nome é ' + name.value.trim() + '. Gostaria de falar sobre: ' + topic.value + '.';
      if (time.value) message += ' Minha preferência de horário para contato é: ' + time.value + '.';
    }
    window.location.assign(destination(message));
  });
})();
