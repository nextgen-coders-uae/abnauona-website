'use strict';
const c = require('../components');
const { waLink } = require('../layout');

/** Parents' follow-up app: why it exists, what it does, how to start, screenshots, download. */
module.exports = (ctx) => {
  const { t, raw, icon, img, esc, data } = ctx;
  const screens = ['app-splash', 'app-login', 'app-home', 'app-results', 'app-schedule', 'app-stats'];

  const features = raw('app.features').map((f, i) => `
  <article class="app-feature${i % 2 ? ' app-feature--flip' : ''}" aria-labelledby="feat-${i}">
    <div class="phone phone--solo reveal">${img(f.image, { alt: raw(`app.screens.${f.image}`), sizes: '280px' })}</div>
    <div class="app-feature-text reveal" style="--d:100ms">
      <span class="app-feature-icon" aria-hidden="true">${icon(f.icon)}</span>
      <h3 id="feat-${i}">${esc(f.title)}</h3>
      <p>${esc(f.text)}</p>
      <ul class="check-list">${f.points.map((p) => `<li>${icon('check')}${esc(p)}</li>`).join('')}</ul>
    </div>
  </article>`).join('');

  const body = `
${c.pageHero(ctx, { title: t('app.title'), lead: t('app.lead'), extra: c.storeButtons(ctx, 'store-buttons--center') })}

<section class="section" aria-labelledby="app-intro-title">
  <div class="container split split--center">
    <div class="split-text">
      ${c.sectionHead(ctx, { kicker: t('app.introKicker'), title: t('app.introTitle'), align: 'start', id: 'app-intro-title' })}
      <p class="prose-lead">${t('app.introText')}</p>
      <ul class="check-list">${raw('app.introPoints').map((p) => `<li>${icon('check')}${esc(p)}</li>`).join('')}</ul>
      <p class="app-name">${icon('smartphone')}<span>${t('app.appName')}</span></p>
    </div>
    ${c.phonePair(ctx, 'app-home', 'app-splash')}
  </div>
</section>

<section class="section section--alt bg-glyphs" aria-labelledby="app-features-title">
  <div class="container">
    ${c.sectionHead(ctx, { kicker: t('app.featuresKicker'), title: t('app.featuresTitle'), id: 'app-features-title' })}
    <div class="app-features">${features}</div>
  </div>
</section>

<section class="section" aria-labelledby="app-steps-title">
  <div class="container split split--center">
    <div class="phone phone--solo reveal">${img('app-login', { alt: raw('app.screens.app-login'), sizes: '280px' })}</div>
    <div class="split-text">
      ${c.sectionHead(ctx, { kicker: t('app.stepsKicker'), title: t('app.stepsTitle'), align: 'start', id: 'app-steps-title' })}
      <ol class="steps-list">
        ${raw('app.steps').map((s, i) => `<li class="reveal" style="--d:${i * 70}ms"><span class="steps-num">${i + 1}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join('')}
      </ol>
      ${c.storeButtons(ctx)}
      <p class="note">${icon('info')}${t('app.stepsNote')}</p>
      ${c.btn(ctx, { href: waLink(ctx, raw('common.waGreeting')), label: t('common.chatWhatsapp'), variant: 'wa', icon: 'whatsapp', size: 'sm', attrs: 'target="_blank" rel="noopener"' })}
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="app-gallery-title">
  <div class="container">
    ${c.sectionHead(ctx, { kicker: t('app.galleryKicker'), title: t('app.galleryTitle'), id: 'app-gallery-title' })}
    <ul class="screen-strip" role="list">
      ${screens.map((s) => `
      <li>
        <a class="phone phone--thumb" href="${ctx.imgLarge(s)}" data-lightbox="app" data-caption="${esc(raw(`app.screens.${s}`))}">
          ${img(s, { alt: raw(`app.screens.${s}`), sizes: '200px' })}
        </a>
        <span class="screen-cap" aria-hidden="true">${t(`app.screens.${s}`)}</span>
      </li>`).join('')}
    </ul>
  </div>
</section>

<section class="cta-band bg-glyphs-dark" aria-labelledby="app-cta-title">
  <div class="container cta-inner reveal">
    <span class="app-cta-icon" aria-hidden="true">${icon('smartphone')}</span>
    <h2 id="app-cta-title" class="cta-title">${t('app.ctaTitle')}</h2>
    <p class="cta-text">${t('app.ctaText')}</p>
    ${c.storeButtons(ctx, 'store-buttons--center')}
  </div>
</section>`;

  return {
    body,
    jsonLd: [{
      '@type': 'MobileApplication',
      name: raw('app.appName'),
      operatingSystem: 'iOS, Android',
      applicationCategory: 'EducationalApplication',
      description: raw('pages.app.description'),
      installUrl: [data.app.appStore, data.app.googlePlay],
      screenshot: screens.map((s) => ctx.abs(ctx.imgLarge(s))),
      publisher: { '@id': ctx.abs('/#organization') },
    }],
  };
};
