import { afterEach, describe, expect, it } from 'vitest';
import { createClassNames } from '../src/scripts/modules/classNames';
import { getSettings } from '../src/scripts/modules/settings';
import { parseWipeParams } from '../src/scripts/modules/animations/wipe/wipeParams';

const initialWidth = window.innerWidth;
const utilitiesOf = (className, userSettings) =>
  createClassNames(getSettings(userSettings)).utilities(className.split(' '));

afterEach(() => {
  window.innerWidth = initialWidth;
  delete globalThis.uniqueSettings;
});

describe('クラス名', () => {
  it('既定では接頭辞なしで、1.x と同じクラス名を使う', () => {
    const names = createClassNames(getSettings());
    expect(names).toMatchObject({ wipeWrapper: 'wipe-wrapper', wipeItem: 'wipe-item', cover: 'cover' });
    expect(utilitiesOf('wipe stripe10').base).toEqual(['wipe', 'stripe10']);
  });

  it('classPrefix を付けると、その接頭辞のクラスだけを読む', () => {
    expect(createClassNames(getSettings({ classPrefix: 'au-' })).cover).toBe('au-cover');
    expect(utilitiesOf('wipe au-delay1 duration-300', { classPrefix: 'au-' }).base).toEqual(['delay1']);
  });
});

describe('画面幅ごとのユーティリティ (sp: / pc:)', () => {
  it.each([
    [767, {}, 'sp'],
    [768, {}, 'pc'],
    [599, { breakpoint: 600 }, 'sp'],
    [600, { breakpoint: 600 }, 'pc'],
  ])('幅 %d px・設定 %j では %s', (width, settings, expected) => {
    window.innerWidth = width;
    expect(utilitiesOf('sp:sp pc:pc', settings).screen).toEqual([expected]);
  });

  it('画面幅ごとの指定を優先する', () => {
    const paramsOf = () => {
      const { base, screen } = utilitiesOf('wipe stripe3 delay2 sp:ripple2 sp:delay0');
      return parseWipeParams(base, getSettings(), screen);
    };
    window.innerWidth = 390;
    expect(paramsOf()).toMatchObject({ type: 'ripple', rings: 2, delay: 0 });
    window.innerWidth = 1440;
    expect(paramsOf()).toMatchObject({ type: 'stripe', lines: 3, delay: 1.2 });
  });
});

describe('getSettings', () => {
  it('undefined の項目は既定値、uniqueSettings は最優先。particles は名前ごとに重ねる', () => {
    globalThis.uniqueSettings = { rootMargin: 30, particles: { hoshi: { images: 'b.svg' } } };
    expect(
      getSettings({ duration: undefined, rootMargin: 50, particles: { sakura: { count: 9 } } })
    ).toMatchObject({
      duration: 0.6,
      rootMargin: 30,
      particles: { sakura: { count: 9 }, hoshi: { images: 'b.svg' } },
    });
  });
});
