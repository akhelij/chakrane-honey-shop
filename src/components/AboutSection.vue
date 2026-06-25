<script setup>
import SocialLinks from './SocialLinks.vue'

const highlights = [
  { value: '2017', label: 'سنةُ التأسيس' },
  { value: 'طنجة', label: 'المقرّ' },
  { value: '٥', label: 'أعضاءٌ مؤسِّسون' },
  { value: 'النحالة', label: 'خبرتُنا' }
]
</script>

<template>
  <section id="about" class="about">
    <div class="about__wrap">
      <header class="about__head">
        <p class="about__eyebrow">مَن نحن</p>
        <h2 class="about__title">حكايةُ التعاونية</h2>
      </header>

      <p class="about__story">
        في مدينةِ طنجة، رأت تعاونيةُ «شَكران بويرُوس» النورَ سنة 2017 بفضلِ إرادةِ خمسةِ
        أعضاءٍ شغوفين رغِبوا في تثمينِ النباتاتِ الطبّيةِ والعطريةِ المحلّية. ومنذ البداية،
        بادَروا إلى الاستعلامِ بنشاطٍ لدى مكتبِ تنميةِ التعاون لِفهمِ آلياتِ العملِ التعاونيِّ
        ومسؤولياتِ كلِّ فرد. وبعد تكوينٍ ومواكبةٍ من المكتب، اكتسبوا خبرةً متينةً، لا سيّما في
        تربيةِ النحل، وتعلّموا كيفيةَ تعبئةِ آلياتِ الدعمِ المتاحة. وبفضلِ دعمِ المبادرةِ الوطنيةِ
        للتنميةِ البشرية، لم تتجاوز التعاونيةُ تحدّياتِها الأولى فحسب، بل عزّزت حضورَها ووسّعت
        نفوذَها في الأسواقِ المحلّيةِ والجِهوية، لتُواصِلَ بذلك مسيرةَ نموِّها بثقةٍ وطموح.
      </p>

      <ul class="about__stats">
        <li v-for="h in highlights" :key="h.label" class="about__stat">
          <span class="about__stat-val">{{ h.value }}</span>
          <span class="about__stat-label">{{ h.label }}</span>
        </li>
      </ul>

      <div class="about__cert">
        <span class="about__cert-seal" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M12 2.5l2.4 1.7 2.9-.2 1 2.7 2.4 1.6-.8 2.8.8 2.8-2.4 1.6-1 2.7-2.9-.2L12 21.5l-2.4-1.7-2.9.2-1-2.7L3.3 15.7l.8-2.8-.8-2.8 2.4-1.6 1-2.7 2.9.2z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
            <path d="M8.6 12.2l2.3 2.3 4.5-4.7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <div class="about__cert-text">
          <span class="about__cert-label">الشهاداتُ المتوفّرة</span>
          <span class="about__cert-name">معتمَدة من ONSSA</span>
          <span class="about__cert-sub">المكتب الوطني للسلامة الصحية للمنتجات الغذائية</span>
        </div>
      </div>

      <div class="about__follow">
        <span class="about__follow-label">تابِعونا</span>
        <SocialLinks class="about__social" />
      </div>
    </div>

    <footer class="about__foot">
      <img src="/chakrane-logo.png" alt="Chakrane" class="about__sign brandmark" />
      <p class="about__copy">عسلٌ مغربيٌّ فاخر · تعاونية شَكران بويرُوس · طنجة</p>
      <SocialLinks class="about__foot-social" />
    </footer>
  </section>
</template>

<style scoped>
.about {
  position: relative;
  padding: clamp(4rem, 9vw, 8rem) clamp(1.2rem, 5vw, 4rem) clamp(2.5rem, 5vw, 4rem);
  background: radial-gradient(130% 70% at 50% 0%, var(--cream-100) 0%, var(--cream-200) 55%, var(--cream-300) 100%);
}
.about__wrap {
  max-width: 60ch;
  margin: 0 auto;
  text-align: center;
}

.about__eyebrow {
  margin: 0 0 0.5rem;
  font-family: var(--font-ar);
  font-size: 1.02rem;
  color: var(--amber-700);
}
.about__title {
  margin: 0 0 1.8rem;
  font-family: var(--font-ar-display);
  font-weight: 700;
  font-size: clamp(2rem, 5.5vw, 3.4rem);
  line-height: 1.4;
  color: transparent;
  background: linear-gradient(180deg, #a9701a 0%, #7a4c12 100%);
  -webkit-background-clip: text;
  background-clip: text;
}
.about__story {
  margin: 0 auto;
  font-family: var(--font-ar);
  font-size: clamp(1.1rem, 2.1vw, 1.4rem);
  line-height: 2.3;
  color: var(--ink);
}

.about__stats {
  list-style: none;
  margin: clamp(2.4rem, 5vw, 3.6rem) auto 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}
.about__stat {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 1.1rem 0.5rem;
  background: linear-gradient(180deg, #fffaf0, #f5e8cf);
  border: 1px solid rgba(169, 110, 24, 0.16);
  border-radius: 18px;
}
.about__stat-val {
  font-family: var(--font-ar-display);
  font-weight: 700;
  font-size: clamp(1.3rem, 3vw, 1.9rem);
  color: var(--amber-700);
}
.about__stat-label {
  font-family: var(--font-ar);
  font-size: 0.9rem;
  color: var(--ink-soft);
}

.about__cert {
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  margin-top: clamp(2.4rem, 5vw, 3.6rem);
  padding: 1rem 1.6rem;
  background: linear-gradient(180deg, #fffaf0, #f5e8cf);
  border: 1px solid rgba(169, 110, 24, 0.2);
  border-radius: 999px;
  box-shadow: 0 16px 36px -24px rgba(90, 56, 18, 0.5);
  text-align: start;
}
.about__cert-seal {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  flex: none;
  color: var(--honey-600);
}
.about__cert-seal svg { width: 100%; height: 100%; }
.about__cert-text { display: flex; flex-direction: column; gap: 0.05rem; }
.about__cert-label {
  font-family: var(--font-latin);
  text-transform: uppercase;
  letter-spacing: 0.18em;
  font-size: 0.66rem;
  color: var(--amber-700);
}
.about__cert-name {
  font-family: var(--font-ar-display);
  font-weight: 700;
  font-size: 1.25rem;
  color: var(--ink);
}
.about__cert-sub {
  font-family: var(--font-ar);
  font-size: 0.82rem;
  color: var(--ink-soft);
}

.about__follow {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  margin-top: clamp(2.4rem, 5vw, 3.4rem);
  color: var(--amber-900);
}
.about__follow-label {
  font-family: var(--font-ar);
  font-size: 1rem;
  color: var(--ink-soft);
}
.about__social { --social-size: 2.6rem; color: var(--amber-800, #8a5912); }

.about__foot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.7rem;
  max-width: 1080px;
  margin: clamp(3rem, 6vw, 5rem) auto 0;
  padding-top: clamp(2rem, 4vw, 3rem);
  border-top: 1px solid rgba(169, 110, 24, 0.18);
}
.about__sign { width: clamp(11rem, 24vw, 15rem); }
.about__copy {
  margin: 0;
  font-family: var(--font-ar);
  font-size: 0.92rem;
  color: var(--ink-soft);
  opacity: 0.85;
  text-align: center;
}
.about__foot-social { color: var(--amber-900); --social-size: 2.2rem; margin-top: 0.2rem; }

@media (max-width: 620px) {
  .about__stats { grid-template-columns: repeat(2, 1fr); }
  .about__cert { border-radius: 22px; }
}
</style>
