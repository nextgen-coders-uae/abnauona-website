'use strict';
const c = require('../components');

/** About page — the institute's own words ("أهلًا بيك في بيتنا"), laid out as the rooms of a home. */
module.exports = (ctx) => {
  const { t, raw, icon, img, esc, url, data } = ctx;
  const founded = data.stats.find((s) => s.foundedYear);

  const body = `
${c.pageHero(ctx, { title: t('about.title'), lead: t('about.lead') })}

<section class="section" aria-labelledby="intro-title">
  <div class="container split">
    <div class="split-text">
      ${c.sectionHead(ctx, { kicker: t('about.introKicker'), title: t('about.introTitle'), align: 'start', id: 'intro-title' })}
      <div class="prose prose--warm">${raw('about.intro').map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </div>
    <div class="split-media collage reveal">
      <div class="collage-main">${img('facade-day', { alt: raw('about.imageAlt'), sizes: '(min-width: 960px) 520px, 92vw', maxWidth: 1280 })}</div>
      <div class="collage-small">${img('column-detail', { alt: raw('about.corridorAlt'), sizes: '160px' })}</div>
      ${founded ? `<span class="since-badge"><small>${t('about.sinceLabel')}</small><strong>${founded.foundedYear}</strong></span>` : ''}
    </div>
  </div>
</section>

<section class="section section--alt bg-glyphs" aria-labelledby="corners-title">
  <div class="container">
    ${c.sectionHead(ctx, { kicker: t('about.cornersKicker'), title: t('about.cornersTitle'), lead: t('about.cornersLead'), id: 'corners-title' })}
    <ul class="corner-grid" role="list">
      ${raw('about.corners').map((k, i) => `
      <li class="corner reveal" style="--d:${i * 90}ms">
        <span class="corner-frame" aria-hidden="true">${icon(k.icon)}</span>
        <h3>${esc(k.title)}</h3>
        <p>${esc(k.text)}</p>
      </li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--dark bg-glyphs-dark" aria-labelledby="proud-title">
  <div class="container split split--center">
    <figure class="framed-photo reveal">${img('graduation-2025', { alt: raw('about.graduationAlt'), sizes: '(min-width: 960px) 560px, 92vw' })}</figure>
    <div class="split-text">
      ${c.sectionHead(ctx, { kicker: t('about.proudKicker'), title: t('about.proudTitle'), align: 'start', id: 'proud-title', tone: 'dark' })}
      <p class="prose-lead">${t('about.proudText')}</p>
      <h3 class="proud-sub">${t('about.futureTitle')}</h3>
      <p class="prose-lead">${t('about.futureText')}</p>
      <ul class="pill-list">${raw('about.faculties').map((f) => `<li>${icon('cap')}${esc(f)}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="family-title">
  <div class="container container--narrow family reveal">
    <span class="family-icon" aria-hidden="true">${icon('users')}</span>
    <h2 class="section-title" id="family-title">${t('about.familyTitle')}</h2>
    <p class="prose-lead">${t('about.familyText')}</p>
    ${c.btn(ctx, { href: url('programs'), label: t('nav.programs'), variant: 'ghost', iconEnd: 'arrow' })}
  </div>
</section>

${c.ctaBand(ctx)}`;

  return { body };
};
