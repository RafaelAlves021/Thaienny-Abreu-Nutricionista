/* Edite os dados públicos aqui. Veja no README como manter os fallbacks HTML sincronizados. */
window.ThaiConfig = Object.freeze({
  professional: 'Thaienny Abreu',
  commercialName: 'Thaienny Abreu Nutricionista | Emagrecimento e Nutrição Clínica',
  phone: '(21) 99628-7828',
  phoneHref: 'tel:+5521996287828',
  whatsappListed: '(35) 99175-3876',
  bookingUrl: 'https://wa.link/cazmjt',
  // Preencha apenas após confirmação, com código do país e DDD, sem pontuação.
  confirmedWhatsApp: '',
  instagram: 'https://www.instagram.com/thaiabreu.nutri/',
  instagramHandle: '@thaiabreu.nutri',
  address: 'Av. das Américas, 13651 - Recreio dos Bandeirantes, Rio de Janeiro - RJ, 22790-701.',
  mapsQuery: 'Av. das Américas, 13651, Recreio dos Bandeirantes, Rio de Janeiro - RJ, 22790-701',
  get mapsUrl() {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(this.mapsQuery);
  },
  reviewsUrl: 'https://www.google.com/search?q=Thaienny+Abreu+Nutricionista+Recreio+dos+Bandeirantes+avalia%C3%A7%C3%B5es',
  rating: '5,0',
  reviewCount: 27,
  since: 2022,
  modality: 'Atendimento online com horário marcado',
  crn: '',
  messages: Object.freeze({
    general: 'Olá, Thai! Conheci seu site e gostaria de saber mais sobre o acompanhamento nutricional.',
    online: 'Olá, Thai! Gostaria de informações sobre a consulta nutricional online.',
    followup: 'Olá, Thai! Gostaria de conhecer melhor as modalidades de acompanhamento nutricional.',
    schedule: 'Olá, Thai! Gostaria de informações para agendar uma consulta.'
  })
});
