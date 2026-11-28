// Configuração editável da campanha.
const CAMPAIGN = {
  goal: 4000,
  raised: 700,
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
      progressFill.style.transform = `scaleX(${progress / 100})`;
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
  if (progressFill) progressFill.style.transform = `scaleX(${progress / 100})`;
  document.querySelector('.route-figure')?.classList.add('is-visible');
}

const canoeTrack = document.querySelector('.canoe-journey');
const canoePath = canoeTrack?.querySelector('.canoe-route-line');
const canoeFloat = canoeTrack?.querySelector('.canoe-float');
const pageProgress = document.querySelector('[data-page-progress]');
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
    const trackBounds = canoeTrack.getBoundingClientRect();
    const canoeX = (point.x / 80) * trackBounds.width - trackBounds.width / 2;
    const canoeY = (point.y / 1000) * trackBounds.height - trackBounds.height / 2;
    canoeFloat.style.setProperty('--canoe-x', `${canoeX}px`);
    canoeFloat.style.setProperty('--canoe-y', `${canoeY}px`);
    if (pageProgress) pageProgress.style.transform = `scaleX(${scrollProgress})`;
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

// Contagem regressiva até a viagem (usa as datas do objeto CAMPAIGN).
const countdown = document.querySelector('[data-countdown]');
if (countdown) {
  const dayMs = 24 * 60 * 60 * 1000;
  const [sy, sm, sd] = CAMPAIGN.tripStart.split('-').map(Number);
  const [ey, em, ed] = CAMPAIGN.tripEnd.split('-').map(Number);
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const daysToStart = Math.round((Date.UTC(sy, sm - 1, sd) - today) / dayMs);
  const daysToEnd = Math.round((Date.UTC(ey, em - 1, ed) - today) / dayMs);
  let label = '';
  if (daysToStart > 1) label = `Faltam ${daysToStart} dias para a viagem`;
  else if (daysToStart === 1) label = 'A viagem começa amanhã';
  else if (daysToEnd >= 0) label = 'A viagem está acontecendo agora — ore comigo';
  if (label) {
    countdown.textContent = label;
    countdown.hidden = false;
  }
}

// Link limpo da página (sem âncora) para compartilhar.
const shareUrl = window.location.href.split('#')[0];
const shareText = 'Conheça a campanha do Miguel para a viagem missionária à Amazônia:';
document.querySelectorAll('[data-whatsapp-share]').forEach((link) => {
  link.href = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
});

const copyButton = document.querySelector('[data-copy]');
const copyStatus = document.querySelector('.copy-status');
let copyStatusTimer;
const showCopyStatus = (message) => {
  if (!copyStatus) return;
  copyStatus.textContent = message;
  window.clearTimeout(copyStatusTimer);
  copyStatusTimer = window.setTimeout(() => { copyStatus.textContent = ''; }, 4000);
};
const legacyCopy = (text) => {
  const input = document.createElement('textarea');
  input.value = text;
  input.setAttribute('readonly', '');
  input.style.position = 'absolute';
  input.style.left = '-9999px';
  document.body.append(input);
  input.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  input.remove();
  return ok;
};
copyButton?.addEventListener('click', async () => {
  let ok = false;
  try {
    await navigator.clipboard.writeText(shareUrl);
    ok = true;
  } catch {
    ok = legacyCopy(shareUrl);
  }
  showCopyStatus(ok
    ? 'Link copiado. Obrigado por compartilhar!'
    : `Não consegui copiar automaticamente. Copie este link: ${shareUrl}`);
});

// Chave PIX direta, sempre acessível enquanto a pessoa percorre a página.
const pixCopyButton = document.querySelector('[data-pix-copy]');
const pixStatus = document.querySelector('[data-pix-status]');
const pixCard = document.querySelector('.pix-float');
const pixKey = '81986961438';
let pixStatusTimer;
pixCopyButton?.addEventListener('click', async () => {
  let ok = false;
  try {
    await navigator.clipboard.writeText(pixKey);
    ok = true;
  } catch {
    ok = legacyCopy(pixKey);
  }
  if (!pixStatus || !pixCard) return;
  pixStatus.textContent = ok
    ? 'Chave PIX copiada!'
    : 'Não foi possível copiar. Chave: (81) 98696-1438';
  pixCard.classList.add('is-feedback-visible');
  window.clearTimeout(pixStatusTimer);
  pixStatusTimer = window.setTimeout(() => {
    pixStatus.textContent = '';
    pixCard.classList.remove('is-feedback-visible');
  }, 3500);
});

// No celular, oferece o menu de compartilhamento nativo do aparelho.
const shareContainer = document.querySelector('.participate-share');
if (shareContainer && typeof navigator.share === 'function') {
  const nativeShare = document.createElement('button');
  nativeShare.type = 'button';
  nativeShare.className = 'text-button';
  nativeShare.innerHTML = 'Compartilhar <span aria-hidden="true">↗</span>';
  nativeShare.addEventListener('click', async () => {
    try {
      await navigator.share({ title: document.title, text: shareText, url: shareUrl });
    } catch { /* compartilhamento cancelado */ }
  });
  shareContainer.prepend(nativeShare);
}
