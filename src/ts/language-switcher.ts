import i18next from './i18n';

class LanguageSwitcher {
  private selectElement: HTMLSelectElement | null = null;
  private languageElements: Element[] | null = null;

  constructor() {
    // 等待DOM加载完成后再初始化，确保导航栏已经存在
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        // 延迟一段时间，确保AdminLTE的导航栏已经初始化完成
        setTimeout(() => this.init(), 1000);
      });
    } else {
      // 延迟一段时间，确保AdminLTE的导航栏已经初始化完成
      setTimeout(() => this.init(), 1000);
    }
  }

  private init(): void {
    // 创建语言选择器UI
    this.createLanguageSelector();

    // 收集所有需要翻译的元素
    this.collectLanguageElements();

    // 初始化翻译
    this.translatePage();

    // 监听语言变化
    i18next.on('languageChanged', () => {
      this.translatePage();
    });
  }

  private createLanguageSelector(): void {
    // 检查是否已经存在语言选择器
    if (document.querySelector('.language-switcher')) {
      return;
    }

    // 创建语言选择器元素
    const select = document.createElement('select');
    select.className = 'language-switcher form-control form-control-sm';
    select.style.maxWidth = '120px';

    // 添加语言选项
    const languages = [
      { code: 'en', name: 'English' },
      { code: 'zh', name: '中文' }
    ];

    languages.forEach(lang => {
      const option = document.createElement('option');
      option.value = lang.code;
      option.textContent = lang.name;
      option.selected = lang.code === i18next.language;
      select.appendChild(option);
    });

    // 监听语言选择变化
    select.addEventListener('change', (e) => {
      const target = e.target as HTMLSelectElement;
      i18next.changeLanguage(target.value);
    });

    // 将语言选择器添加到页面中（例如，添加到导航栏右侧）
    const navbarRight = document.querySelector('.navbar-nav.ms-auto') ||
                       document.querySelector('.navbar-nav.ml-auto') ||
                       document.querySelector('.navbar-right');

    if (navbarRight) {
      const li = document.createElement('li');
      li.className = 'nav-item';
      li.style.marginRight = '20px';
      li.style.display = 'flex';
      li.style.alignItems = 'center';

      // 添加语言标签
      const label = document.createElement('span');
      label.className = 'nav-link';
      label.style.paddingRight = '5px';
      label.textContent = 'Language:';
      li.appendChild(label);

      li.appendChild(select);
      navbarRight.insertBefore(li, navbarRight.firstChild);
    } else {
      // 如果找不到导航栏右侧，将其添加到body中
      select.style.position = 'fixed';
      select.style.top = '10px';
      select.style.right = '10px';
      select.style.zIndex = '9999';
      document.body.appendChild(select);
    }

    this.selectElement = select;
  }

  private collectLanguageElements(): void {
    // 收集所有带有data-i18n属性的元素
    this.languageElements = Array.from(document.querySelectorAll('[data-i18n]'));
  }

  private translatePage(): void {
    if (!this.languageElements) {
      return;
    }

    // 翻译所有带有data-i18n属性的元素
    this.languageElements.forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (key) {
        const translation = i18next.t(key);

        // 根据元素类型设置翻译内容
        if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
          element.placeholder = translation;
        } else if (element instanceof HTMLImageElement) {
          element.alt = translation;
        } else {
          element.textContent = translation;
        }
      }
    });

    // 更新页面标题
    const titleKey = document.title.trim();
    if (titleKey && i18next.exists(titleKey)) {
      document.title = i18next.t(titleKey);
    }

    // 更新语言选择器的选中状态
    if (this.selectElement) {
      this.selectElement.value = i18next.language;
    }

    // 触发自定义事件，通知其他组件语言已变化
    const event = new CustomEvent('languageChanged', { detail: i18next.language });
    document.dispatchEvent(event);
  }

  // 公共方法：手动触发翻译
  public translate(): void {
    this.translatePage();
  }

  // 公共方法：添加需要翻译的元素
  public addElement(element: Element): void {
    if (!this.languageElements) {
      this.languageElements = Array.from(document.querySelectorAll('[data-i18n]'));
    }
    this.languageElements.push(element);
  }
}

// 导出单例实例
export default new LanguageSwitcher();
