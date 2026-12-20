import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ScrollTrigger from 'gsap/ScrollTrigger.js';
import { Wipes } from '../src/scripts/wipes';

describe('Wipes', () => {
  let instance;

  beforeEach(() => {
    document.head.innerHTML = '';
    document.body.innerHTML = `
      <div class="wipe stripe3" id="a"><p class="cover">user</p><a href="#" id="link">link</a></div>
      <div class="wipe" id="b">b</div>`;
    globalThis.__reducedMotion = false;
  });
  afterEach(() => {
    instance?.destroy();
    vi.restoreAllMocks();
  });

  const itemOf = id => document.querySelector(`#${id} > .wipe-wrapper > .wipe-item`);
  const coverOf = id => document.querySelector(`#${id} > .wipe-wrapper > .cover`);

  it('中身を作り直さずにラップし、イベントリスナーを保つ', () => {
    const link = document.getElementById('link');
    const onClick = vi.fn();
    link.addEventListener('click', onClick);
    instance = new Wipes();
    expect(itemOf('a').contains(link)).toBe(true);
    expect(document.getElementById('link')).toBe(link);
    link.click();
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('要素ごとに止める・再開する・破棄できる', () => {
    instance = new Wipes();
    const controller = instance.get('#a');
    expect(controller).toBe(instance.get(document.getElementById('a')));
    expect(instance.get('#missing')).toBeUndefined();

    expect(controller.pause().paused).toBe(true);
    expect(controller.play().paused).toBe(false);
    controller.destroy();
    expect(coverOf('a').style.display).toBe('none');
    expect(itemOf('a').style.opacity).toBe('1');
    expect(instance.get('#a')).toBeUndefined();
    expect(instance.get('#b')).toBeDefined();
  });

  it('発火前の要素の中にフォーカスが移ったら表示する', () => {
    instance = new Wipes();
    expect(instance.get('#a').progress).toBe(0);
    document.getElementById('link').focus();
    expect(instance.get('#a').progress).toBe(1);
    expect(instance.get('#b').progress).toBe(0);
  });

  it('destroy() すると中身が見える状態で残る', () => {
    instance = new Wipes();
    expect(getComputedStyle(itemOf('a')).opacity).toBe('0');
    instance.destroy();
    expect(ScrollTrigger.getAll()).toHaveLength(0);
    expect(getComputedStyle(itemOf('a')).opacity).toBe('1');
  });

  it('設定に失敗しても、中身を隠したままにしない', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    instance.destroy();
    document.body.innerHTML = '<div class="wipe" id="a">a</div>';
    vi.spyOn(Element.prototype, 'querySelector').mockImplementation(() => {
      throw new Error('fail');
    });
    instance = new Wipes();
    expect(error).toHaveBeenCalled();
    expect(getComputedStyle(document.getElementsByClassName('wipe-item')[0]).opacity).toBe('1');
  });
});
