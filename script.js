const blessingOutput = document.getElementById('blessingOutput');
const generateBlessingBtn = document.getElementById('generateBlessing');
const copyBlessingBtn = document.getElementById('copyBlessing');
const vibeRange = document.getElementById('vibeRange');
const vibeResult = document.getElementById('vibeResult');
const vibeMeter = document.getElementById('vibeMeter');
const humorSlider = document.getElementById('humorSlider');
const chaosSlider = document.getElementById('chaosSlider');
const dramaticSlider = document.getElementById('dramaticSlider');
const runRitualBtn = document.getElementById('runRitual');
const ritualReport = document.getElementById('ritualReport');
const forbiddenButton = document.getElementById('forbiddenButton');
const rainBlessingsBtn = document.getElementById('rainBlessings');
const floatingTextLayer = document.getElementById('floatingTextLayer');
const toastStack = document.getElementById('toastStack');
const executiveToggle = document.getElementById('executiveToggle');
const diagnosticText = document.getElementById('diagnosticText');
const sanctityBar = document.getElementById('sanctityBar');
const surpriseToastBtn = document.getElementById('surpriseToast');
const secretOverlay = document.getElementById('secretOverlay');
const closeSecretBtn = document.getElementById('closeSecret');
const chaosValue = document.getElementById('chaosValue');
const year = document.getElementById('year');
const cursorGlow = document.querySelector('.cursor-glow');

const blessings = [
  'Leitura oficial: +800 de aura e 0 explicações.',
  'W no chat pra quem abriu isso sem medo.',
  'Diagnóstico: brainrot premium, mas em alta definição.',
  'Seu feed jamais te preparou pra esse nível de presença.',
  'Relatório curto: 6-7, respeita e segue.',
  'Você ativou uma cutscene de aura farming não autorizada.',
  'Sigma detectado. Contexto não encontrado.',
  'Italian brainrot aprovado pelo comitê da insanidade.'
];

const prefixes = ['LOG:', 'SCAN:', 'RESULTADO:', 'PATCH NOTE:', 'RELATÓRIO:'];
const moods = ['sigma puro', '6-7 certificado', 'brainrot premium', 'NPC intimidante', 'aura farming avançado'];
const outcomes = [
  'aprovado com presença inexplicável',
  'liberado para render print sem contexto',
  'considerado forte demais para ser só um meme',
  'marcado como interface de caos refinado',
  'registrado como brainrot de luxo'
];

const diagnostics = [
  'Aura alta detectada. Risco moderado de sigma sem contexto.',
  'Leitura concluída: brainrot bonito e perigosamente apresentável.',
  'Sistema confirma: presença acima do limite do grupo.',
  'Varredura rápida: isso aqui renderia W no chat fácil.',
  'A interface concluiu que você já está em modo aura farming.'
];

const floatingTexts = ['AURA +999', 'W NO CHAT', '6-7', 'SIGMA?', 'BRAINROT', 'NPC LOCKED', 'ITALIAN MODE', 'ABSOLUTE CINEMA'];

function showToast(title, text) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<strong>${title}</strong><span>${text}</span>`;
  toastStack.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function randomOf(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function generateBlessing() {
  const text = randomOf(blessings);
  blessingOutput.textContent = text;
  diagnosticText.textContent = randomOf(diagnostics);
  sanctityBar.style.width = `${55 + Math.floor(Math.random() * 40)}%`;
  showToast('Frase dropada', 'Saiu outra pérola diretamente do porão do algoritmo.');
}

function updateVibe() {
  const value = Number(vibeRange.value);
  vibeMeter.style.width = `${value}%`;

  let label = 'NPC core com chance de evolução';
  if (value >= 85) label = 'aura farming nível final boss';
  else if (value >= 65) label = 'presença forte, levemente sigma';
  else if (value >= 40) label = 'brainrot sob controle';

  vibeResult.textContent = `${value}% — ${label}.`;
}

function runRitual() {
  const aura = Number(humorSlider.value);
  const brainrot = Number(chaosSlider.value);
  const sigma = Number(dramaticSlider.value);
  const score = Math.round((aura * 0.34) + (brainrot * 0.36) + (sigma * 0.3));

  let rating = 'aceitável';
  if (score >= 90) rating = 'final boss do feed';
  else if (score >= 75) rating = 'forte demais pro grupo da sala';
  else if (score >= 60) rating = 'bom o suficiente pra render replay';
  else if (score < 40) rating = 'experimental e meio NPC';

  const report = [
    `${randomOf(prefixes)} varredura concluída.`,
    `Aura calibrada em ${aura}%.`,
    `Brainrot estabilizado em ${brainrot}%.`,
    `Sigma setado em ${sigma}%.`,
    `Estado final: ${randomOf(moods)}.`,
    `Classificação geral: ${rating}.`,
    `Parecer extra: ${randomOf(outcomes)}.`
  ].join('\n');

  ritualReport.textContent = report;
  showToast('Leitura concluída', `O painel soltou um score geral de ${score}%.`);
}

function copyBlessing() {
  const text = blessingOutput.textContent.trim();
  if (!text) return;

  navigator.clipboard.writeText(text)
    .then(() => showToast('Copiado', 'A frase foi jogada na sua área de transferência.'))
    .catch(() => showToast('Falhou', 'Seu navegador travou a cópia automática.'));
}

function spawnFloatingText(customText) {
  const el = document.createElement('div');
  el.className = 'floating-text';
  el.textContent = customText || randomOf(floatingTexts);
  el.style.left = `${Math.random() * 80 + 5}%`;
  el.style.bottom = '-40px';
  el.style.animationDuration = `${4 + Math.random() * 4}s`;
  el.style.transform = `rotate(${Math.random() * 20 - 10}deg)`;
  floatingTextLayer.appendChild(el);
  setTimeout(() => el.remove(), 8000);
}

function rainBlessings(amount = 12) {
  for (let i = 0; i < amount; i++) {
    setTimeout(() => spawnFloatingText(), i * 120);
  }
  showToast('Evento subiu', 'O espaço aéreo do site foi invadido por brainrot flutuante.');
}

function forbiddenEvent() {
  rainBlessings(20);
  blessingOutput.textContent = 'Você apertou o 67. Agora o site te conhece melhor do que deveria.';
  document.body.animate(
    [
      { transform: 'translateX(0px)' },
      { transform: 'translateX(-4px)' },
      { transform: 'translateX(4px)' },
      { transform: 'translateX(0px)' }
    ],
    { duration: 260, iterations: 3 }
  );
  showToast('67 acionado', 'Nenhum arrependimento detectado. Só presença.');
}

function toggleExecutiveMode() {
  const active = document.body.classList.toggle('executive-mode');
  executiveToggle.textContent = active ? 'Modo meme' : 'Modo disfarce';
  document.title = active ? 'Aura Metrics Corporate Suite' : 'Deus Abençoe .zip';
  showToast(
    active ? 'Disfarce ativo' : 'Disfarce removido',
    active
      ? 'Agora a zoeira parece solução corporativa de performance estética.'
      : 'O site voltou ao estado natural de caos bonito.'
  );
}

function cycleChaos() {
  const value = 65 + Math.floor(Math.random() * 32);
  chaosValue.textContent = `${value}%`;
}

function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

const secretCode = 'SIGMA';
let typed = '';
function handleSecretCode(event) {
  typed += event.key.toUpperCase();
  typed = typed.slice(-secretCode.length);
  if (typed === secretCode) {
    secretOverlay.classList.add('active');
    showToast('Código sigma', 'O protocolo escondido acabou de abrir.');
    typed = '';
  }
}

function followCursor(event) {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
}

function bootSequence() {
  year.textContent = new Date().getFullYear();
  generateBlessing();
  updateVibe();
  runRitual();
  cycleChaos();
  setupReveal();
  showToast('Build online', 'A versão atualizada do meme entrou em operação.');
}

generateBlessingBtn.addEventListener('click', generateBlessing);
copyBlessingBtn.addEventListener('click', copyBlessing);
vibeRange.addEventListener('input', updateVibe);
runRitualBtn.addEventListener('click', runRitual);
forbiddenButton.addEventListener('click', forbiddenEvent);
rainBlessingsBtn.addEventListener('click', () => rainBlessings(14));
executiveToggle.addEventListener('click', toggleExecutiveMode);
surpriseToastBtn.addEventListener('click', () => showToast('Ping recebido', 'A auditoria confirmou que isso ficou bonito demais para a proposta.'));
closeSecretBtn.addEventListener('click', () => secretOverlay.classList.remove('active'));
document.addEventListener('keydown', handleSecretCode);
document.addEventListener('mousemove', followCursor);
setInterval(cycleChaos, 2800);
window.addEventListener('load', bootSequence);
