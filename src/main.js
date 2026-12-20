import ScrollTrigger from 'gsap/ScrollTrigger.js';
import { Wipes } from './scripts/wipes';
import { BUILTIN_KINDS } from './scripts/modules/animations/wipe/particleKinds';

const $ = selector => document.querySelector(selector);
const COVER_COLOR = '#cf2e1b';

// ---- 見本 ----

const wipes = new Wipes({
  coverColor: COVER_COLOR,
  particles: {
    // 青と黄色の蝶が羽ばたきながら横切る
    butterfly: {
      images: ['./images/butterfly-blue.svg', './images/butterfly-yellow.svg'],
      motion: 'flap',
      veil: '#e3f1dc',
      count: 60,
      size: 0.25,
    },
  },
});
// Wipes は生成時にページ全体の .wipe を対象にする。
// ステージを作り直すたびに見本まで二重に設定しないよう、設定済みの見本からクラスを外す
document.querySelectorAll('.wipe').forEach(element => element.classList.remove('wipe'));

document.querySelectorAll('.again').forEach(button => {
  const element = button.closest('.sample').firstElementChild;
  button.addEventListener('click', () => wipes.get(element)?.restart());
});

$('#screen-now').textContent = matchMedia('(min-width: 768px)').matches
  ? 'stripe'
  : 'ripple';

// ---- ステージ: 選んだクラスをその場で試す ----

const stage = $('#stage');
const photo = $('#stage img');
const panel = $('#panel');
const result = $('#result');
const countInput = $('#count');
const angleInput = $('#angle');
const speedInput = $('#speed');

/** 種類ごとの「数」のスライダーの範囲 (value は設定の既定値と同じ) */
const COUNTS = {
  stripe: { max: 20, value: 5 },
  windmill: { max: 12, value: 1 },
  ripple: { max: 10, value: 1 },
};
const countRangeOf = type =>
  COUNTS[type] ??
  (BUILTIN_KINDS[type] && { max: 400, value: BUILTIN_KINDS[type].count });

const selectedType = () => new FormData(panel).get('type');

/** 選んだ内容をクラスにする (既定値のままのものは書かない) */
const stageClasses = () => {
  const type = selectedType();
  const range = countRangeOf(type);
  const count =
    range && Number(countInput.value) !== range.value ? countInput.value : '';
  const hasAngle = !$('#angle-field').hidden && Number(angleInput.value) !== 0;
  const speed = Number(speedInput.value);
  return [
    'wipe',
    type && `${type}${count}`,
    hasAngle && `${angleInput.value}deg`,
    speed !== 1 && `duration${String(speed).replace(/^0/, '')}`,
  ]
    .filter(Boolean)
    .join(' ');
};

const updatePanel = () => {
  $('#count-value').value = countInput.value;
  $('#angle-value').value = `${angleInput.value}°`;
  $('#speed-value').value = `${speedInput.value}倍`;
  result.textContent = `<div class="${stageClasses()}">`;
};

/** 種類に合わせて、使えるスライダーだけを出す */
const selectType = () => {
  const type = selectedType();
  const range = countRangeOf(type);
  $('#count-field').hidden = !range;
  $('#angle-field').hidden = !['', 'stripe'].includes(type);
  if (range) {
    countInput.max = range.max;
    countInput.value = range.value;
  }
  updatePanel();
};

let stageWipes = null;
const playStage = () => {
  stageWipes?.destroy();
  const element = document.createElement('div');
  element.className = stageClasses();
  element.append(photo);
  stage.replaceChildren(element);
  stageWipes = new Wipes({ coverColor: COVER_COLOR });
  stageWipes.get(element).restart();
};

panel.addEventListener('input', event => {
  if (event.target.name === 'type') selectType();
  else updatePanel();
});
// スライダーは、離したときに再生する
panel.addEventListener('change', playStage);
panel.addEventListener('submit', event => {
  event.preventDefault();
  playStage();
});

$('#copy').addEventListener('click', async ({ target }) => {
  try {
    await navigator.clipboard.writeText(result.textContent);
    target.textContent = 'コピーしました';
  } catch {
    // コピーできない環境では、選択した状態にする
    getSelection().selectAllChildren(result);
    target.textContent = '選択しました';
  }
  setTimeout(() => {
    target.textContent = 'コピー';
  }, 1600);
});

// 選択肢が横に送れる幅では、選んでいるものを見える位置に出す
const chips = $('.chips');
const checked = $('.chips :checked').parentElement;
chips.scrollLeft =
  checked.offsetLeft - (chips.clientWidth - checked.offsetWidth) / 2;

selectType();
playStage();

// ---- 要素ごとの操作 ----

const controller = wipes.get('#control-target');
document.querySelectorAll('[data-action]').forEach(button => {
  button.addEventListener('click', () => controller[button.dataset.action]());
});
const progress = $('#progress');
const showProgress = () => {
  progress.value = controller.progress;
  requestAnimationFrame(showProgress);
};
showProgress();

// フォントの読み込みで高さが変わったら、発火地点を測り直す
document.fonts.ready.then(() => ScrollTrigger.refresh());
