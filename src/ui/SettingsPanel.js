import { t } from '../i18n/index.js';

const SLIDERS = ['master', 'ambience', 'effects', 'dim'];
const TOGGLES = ['muted', 'autoInvite'];

const element = (tag, properties = {}, children = []) => {
  const node = Object.assign(document.createElement(tag), properties);
  node.append(...children);
  return node;
};

export default class SettingsPanel {
  constructor(settings, parent = document.getElementById('game-wrapper')) {
    this.settings = settings;
    this.inputs = {};

    const row = (key, input) => {
      this.inputs[key] = input;
      return element('label', { className: `setting setting-${input.type}` }, [
        element('span', { textContent: t(`settings.${key}`) }),
        input,
      ]);
    };
    const sliders = SLIDERS.map((key) => {
      const input = element('input', { type: 'range', min: 0, max: 100, step: 5 });
      input.addEventListener('input', () => settings.set(key, input.value / 100));
      return row(key, input);
    });
    const toggles = TOGGLES.map((key) => {
      const input = element('input', { type: 'checkbox' });
      input.addEventListener('change', () => settings.set(key, input.checked));
      return row(key, input);
    });

    const close = element('button', { type: 'button', textContent: t('ui.close') });
    close.addEventListener('click', () => this.close());

    this.root = element('div', { className: 'overlay', hidden: true }, [
      element('div', { className: 'panel' }, [
        element('h2', { textContent: t('settings.title') }),
        ...sliders,
        ...toggles,
        close,
      ]),
    ]);
    this.root.addEventListener('pointerdown', (event) => {
      if (event.target === this.root) this.close();
    });
    parent.append(this.root);
    settings.onChange(() => this.sync());
    this.sync();
  }

  sync() {
    SLIDERS.forEach((key) => {
      this.inputs[key].value = Math.round(this.settings.get(key) * 100);
    });
    TOGGLES.forEach((key) => {
      this.inputs[key].checked = this.settings.get(key);
    });
  }

  toggle() {
    this.root.hidden = !this.root.hidden;
  }

  close() {
    this.root.hidden = true;
    document.activeElement?.blur();
  }
}
