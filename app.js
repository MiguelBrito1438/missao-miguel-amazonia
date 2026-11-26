// Configuração editável da campanha.
const CAMPAIGN = {
  goal: 4000,
  raised: 300,
  donationUrl: 'https://www.vakinha.com.br/6493010?utm_source=site-vakinha&utm_medium=share&utm_campaign=pagina-divulgacao',
  whatsappPhone: '5581986961438',
  whatsappMessage: 'Oi, Miguel! Vi sua campanha da viagem missionária à Amazônia e queria conversar com você.',
  tripStart: '2027-01-25',
  tripEnd: '2027-02-05'
};

const money = (value) => new Intl.NumberFormat('pt-BR', {
  style: 'currency', currency: 'BRL', maximumFractionDigits: 0
}).format(value);

document.querySelectorAll('[data-donation]').forEach((link) => {
  link.href = CAMPAIGN.donationUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

document.querySelectorAll('[data-raised]').forEach((node) => { node.textContent = money(CAMPAIGN.raised); });
document.querySelectorAll('[data-goal]').forEach((node) => { node.textContent = money(CAMPAIGN.goal); });
const progress = Math.min(100, Math.round((CAMPAIGN.raised / CAMPAIGN.goal) * 100));
document.querySelectorAll('[role="progressbar"]').forEach((bar) => bar.setAttribute('aria-valuenow', String(progress)));
document.querySelectorAll('[data-percent]').forEach((node) => { node.textContent = `${progress}% do caminho`; });

const whatsappUrl = `https://wa.me/${CAMPAIGN.whatsappPhone}?text=${encodeURIComponent(CAMPAIGN.whatsappMessage)}`;
document.querySelectorAll('[data-whatsapp]').forEach((link) => { link.href = whatsappUrl; });
document.querySelectorAll('[data-whatsapp-share]').forEach((link) => {
  const message = 'Conheça a campanha do Miguel para a viagem missionária à Amazônia:';
  link.href = `https://wa.me/?text=${encodeURIComponent(`${message} ${window.location.href}`)}`;
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');
const progressFill = document.querySelector('.progress-fill');
const progressTrack = document.querySelector('[role="progressbar"]');
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));

  if (progressFill && progressTrack) {
    const progressObserver = new IntersectionObserver((entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      progressFill.style.width = `${progress}%`;
      observer.disconnect();
    }, { threshold: 0.4 });
    progressObserver.observe(progressTrack);
  }
  const route = document.querySelector('.route-figure');
  if (route) {
    const routeObserver = new IntersectionObserver((entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      route.classList.add('is-visible');
      observer.disconnect();
    }, { threshold: 0.25 });
    routeObserver.observe(route);
  }
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
  if (progressFill) progressFill.style.width = `${progress}%`;
  document.querySelector('.route-figure')?.classList.add('is-visible');
}

const canoeTrack = document.querySelector('.canoe-journey');
const canoePath = canoeTrack?.querySelector('.canoe-route-line');
const canoeFloat = canoeTrack?.querySelector('.canoe-float');
const pageProgress = document.querySelector('[data-page-progress]');
const heroParallaxImage = document.querySelector('.photo-frame img');
const heroSection = document.querySelector('.hero');
if (canoePath && canoeFloat && typeof canoePath.getTotalLength === 'function') {
  const routeLength = canoePath.getTotalLength();
  let canoeFrame = 0;
  let paddleStopTimer;

  const placeCanoe = () => {
    canoeFrame = 0;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const scrollProgress = maxScroll === 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const canoeProgress = reducedMotion ? 0.5 : scrollProgress;
    const point = canoePath.getPointAtLength(routeLength * canoeProgress);
    canoeFloat.style.left = `${(point.x / 80) * 100}%`;
    canoeFloat.style.top = `${(point.y / 1000) * 100}%`;
    if (pageProgress) pageProgress.style.transform = `scaleX(${scrollProgress})`;
    if (!reducedMotion && heroParallaxImage && heroSection) {
      const heroRange = Math.max(1, heroSection.offsetHeight - window.innerHeight);
      const heroProgress = Math.min(1, Math.max(0, window.scrollY / heroRange));
      heroParallaxImage.style.setProperty('--hero-parallax', `${heroProgress * 18}px`);
    }
  };

  const requestCanoePosition = () => {
    if (!canoeFrame) canoeFrame = window.requestAnimationFrame(placeCanoe);
  };

  if (reducedMotion) {
    placeCanoe();
  } else {
    const onScroll = () => {
      requestCanoePosition();
      canoeFloat.classList.add('is-paddling');
      window.clearTimeout(paddleStopTimer);
      paddleStopTimer = window.setTimeout(() => canoeFloat.classList.remove('is-paddling'), 170);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', requestCanoePosition, { passive: true });
    placeCanoe();
  }
}

const copyButton = document.querySelector('[data-copy]');
const copyStatus = document.querySelector('.copy-status');
copyButton?.addEventListener('click', async () => {
  const text = window.location.href;
  try {
    await navigator.clipboard.writeText(text);
    if (copyStatus) copyStatus.textContent = 'Link copiado. Obrigado por compartilhar!';
  } catch {
    const input = document.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'absolute';
    input.style.left = '-9999px';
    document.body.append(input);
    input.select();
    document.execCommand('copy');
    input.remove();
    if (copyStatus) copyStatus.textContent = 'Link copiado. Obrigado por compartilhar!';
  }
});