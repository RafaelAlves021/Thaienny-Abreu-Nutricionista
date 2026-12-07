# Thaienny Abreu · Nutrição da vida real

Site institucional em português para apresentação comercial. A página oferece agendamento, guia de objetivos, diagrama de planejamento nutricional, áreas de atuação, formação, consulta online, conteúdos educativos breves, avaliações, FAQ e contato. O projeto inclui política de privacidade e página 404.

## Executar localmente

Abra **index.html** ou, na raiz da pasta, execute `python -m http.server 8000` e acesse [localhost:8000](http://localhost:8000/). O servidor é opcional para testar o comportamento HTTP. A entrega não precisa de compilação, instalação de pacotes, servidor de aplicação ou banco de dados.

A página usa HTML5, CSS com Grid, Flexbox e propriedades personalizadas, JavaScript Vanilla, Bootstrap 5.3.8, GSAP e ScrollTrigger 3.13.0, Lucide 0.468.0, Google Fonts e Intersection Observer. O carrossel usa a rolagem nativa com CSS Scroll Snap. O mapa carrega mediante clique. O Bootstrap Reboot, os ícones Lucide usados na página e os arquivos WOFF2 das fontes do Google Fonts estão hospedados localmente com suas licenças. Os scripts do GSAP usam CDN com versão fixada.

## Editar contatos e conteúdo

- Edite os dados em **assets/js/config.js**. Preserve também os valores correspondentes no HTML para navegação sem JavaScript e no JSON-LD para mecanismos de busca.
- **bookingUrl** guarda o link divulgado pela profissional. Enquanto **confirmedWhatsApp** estiver vazio, o formulário e os CTAs abrem esse link e os campos do formulário não são repassados.
- Após confirmação do número de agendamento, preencha **confirmedWhatsApp** com código do país e DDD, somente dígitos. O formulário passa a preparar um rascunho revisável. Os links de conversão usam mensagens genéricas por finalidade. As opções do guia e do diagrama nunca entram nessas mensagens.
- Edite **crn** somente depois de validar o registro. O rodapé reserva um espaço para o valor confirmado. Atualize também os dados de prova social após conferir a fonte.
- Os textos públicos estão em **index.html** e a política em **privacidade.html**. O formulário não armazena dados.

## Identidade e imagens

A assinatura provisória **thai.** está no HTML. As cores e famílias tipográficas ficam nas propriedades personalizadas de **assets/css/style.css**. A imagem temática usada no cartão de nutrição clínica foi recortada a partir da arte editorial original. O ícone está em **assets/icons/favicon.svg**.

A capa e a seção Sobre usam o retrato fornecido de Thaienny Abreu. A foto está em **assets/images/thai-hero.webp**, com variantes de 480 e 600 px. O enquadramento é ajustado no CSS para cada seção. Ao trocar uma foto, atualize o conjunto de imagens responsivas, as dimensões e o texto alternativo no HTML. Para a capa, atualize também o pré-carregamento, Open Graph e Twitter Cards.

Nomes previstos para fotos aprovadas pela cliente: `thai-hero.webp`, `thai-sobre.webp`, `thai-profissional.webp`, `thai-atendimento.webp`, `nutricao-clinica.webp`, `nutricao-esportiva.webp`, `atendimento-online.webp` e `saude-inclusiva.webp`. Prefira WebP, largura próxima ao tamanho de exibição e proporções compatíveis com o recorte. As imagens temáticas geradas são ilustrativas. A galeria do Instagram usa uma apresentação tipográfica com link ao perfil.

### Imagens da apresentação

As imagens complementares abaixo foram criadas com a ferramenta integrada de geração de imagens, a partir dos seguintes prompts.

- **assets/images/editorial.webp** — Photorealistic warm editorial food still life for a Brazilian clinical nutrition website, portrait 4:5. Overhead three quarter view of a real breakfast table in hard tropical late afternoon sunlight, dark forest-green glazed ceramic bowl with plain yogurt, oats, halved figs and blueberries, a ripe pear, brushed steel spoon, folded dark olive linen, soft cream limestone tabletop with shadows. Art directed luxury print magazine, natural grain, rich green and amber palette, beautifully simple, no people, no text, no logos. Main bowl centered slightly right, framed generously. This is a thematic visual, not a portrait.
- **assets/images/saude-inclusiva.webp** — Photorealistic Brazilian editorial lifestyle photograph, wide 3:2 crop, candid diverse group of three adult friends sharing a relaxed everyday meal at a sunlit home, a dark-skinned middle-aged person, a short-haired androgynous adult, a younger adult, a range of bodies, comfortable everyday clothing, quiet smiles, authentic unposed warmth, hands naturally busy with tableware, sage green and warm brown details, editorial film photography, no text, no logos, no clinic, no uniforms. Keep faces near middle of frame.
- **assets/images/nutricao-esportiva.webp** — Photorealistic quiet editorial still life for a Brazilian sports nutrition article, landscape 3:2 framing: well-used sage running shoes, rolled cream cotton towel and plain stainless steel water bottle on terracotta gym bench in warm sunlight. No people, no brands or logos, no lettering, no supplements. Honest natural light, warm analog film grain, contemporary wellness magazine.

## Publicar no GitHub Pages

1. Crie o repositório de destino e coloque **index.html**, **.nojekyll** e os demais arquivos na raiz da branch de publicação.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, selecione a branch e a pasta **/ (root)**.
3. Depois que a URL definitiva for conhecida, adicione a URL canônica absoluta em **index.html** e **privacidade.html**. Use a URL de produção em **og:url** e torne **og:image** e **twitter:image** absolutos.
4. Preencha o **sitemap.xml** com URLs HTTPS absolutas usando elementos como `<url><loc>URL da página</loc></url>`. O arquivo está preparado para configuração após definir o endereço. Adicione `Sitemap: URL-absoluta-de-sitemap.xml` no **robots.txt**.
5. Para domínio próprio, informe o domínio em **Settings → Pages → Custom domain** e configure o DNS seguindo os registros aplicáveis ao domínio. Habilite **Enforce HTTPS** depois de disponibilizado. Use o novo endereço nos metadados e confira o caminho do botão em **404.html**, especialmente se a publicação usar um prefixo próprio.

Consulte a [documentação do GitHub Pages](https://docs.github.com/pt/pages) para detalhes de branch, DNS e HTTPS.

## Confirmações antes da publicação definitiva

- Número oficial do WhatsApp de agendamento.
- CRN e forma de exibição do registro profissional.
- Disponibilidade de atendimento presencial e horários completos.
- Fotografias originais autorizadas e identidade visual oficial.
- Autorização para uso dos nomes e trechos de avaliações. Conferência da nota e da quantidade de avaliações no Google.
- Etapas reais do acompanhamento e revisão pela profissional dos textos institucionais e educativos.
- Endereço público definitivo para metadados, sitemap e compartilhamento.


## Verificação local

### Navegação desktop e mobile

Os menus, estados ativos, âncoras e páginas auxiliares foram exercitados no Chrome. O layout foi verificado em larguras de 320, 390, 768, 900, 1024, 1440 e 2560 px. A página permaneceu navegável sem JavaScript.

### Links, WhatsApp e formulário

Os destinos de agendamento, Instagram, busca de avaliações e mapa responderam ao teste HTTP. O link curto de agendamento redirecionou para (21) 99628-7828 na data do teste. O redirecionamento do formulário foi interceptado para verificar o endereço sem enviar uma mensagem. O carregamento do mapa só ocorreu após o clique.

### FAQ, painéis, carrossel e guias

Foram verificados os 11 itens do FAQ, os 10 painéis de especialidades, os controles e as setas de teclado do carrossel, as oito opções do guia e os seis elementos do diagrama.

### Acessibilidade

A auditoria com axe em 320, 390 e 1440 px não encontrou violações nas regras WCAG 2.2 AA selecionadas. O Lighthouse registrou 100 em acessibilidade.

### Desempenho

Na versão inicial da apresentação, uma execução do Lighthouse 12.6 em modo móvel simulado, com o site servido localmente com compressão, o site obteve 96 em desempenho e 100 em boas práticas e SEO. O LCP foi de 2,6 s, o CLS de 0 e o TBT de 120 ms. INP e Core Web Vitals em campo dependem de dados de uso após publicação.

### Console e GitHub Pages

Os fluxos testados não registraram erros no console. Os caminhos dos recursos e a página 404 foram verificados em subpasta simulada de GitHub Pages. O destino público ainda precisa ser definido para configurar as URLs canônicas e concluir o sitemap.

