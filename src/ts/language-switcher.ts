import i18next, { i18nPromise } from './i18n';

class LanguageSwitcher {
  private selectElement: HTMLSelectElement | null = null;
  private languageElements: NodeListOf<Element> | null = null;

  constructor() {
    this.init();
  }

  private init(): void {
    // 创建语言选择器
    this.createLanguageSelector();
    
    // 收集所有需要翻译的元素
    this.languageElements = document.querySelectorAll('[data-i18n]');
    
    // 等待i18next初始化完成后再翻译页面内容
    i18nPromise.then(() => {
      this.translatePage();
    });
    
    // 监听语言变化
    i18next.on('languageChanged', () => {
      this.translatePage();
    });
  }

  private createLanguageSelector(): void {
    // 检查是否已经存在语言选择器
    if (document.querySelector('#language-switcher')) {
      this.selectElement = document.querySelector('#language-switcher') as HTMLSelectElement;
      return;
    }

    // 创建语言选择器元素
    this.selectElement = document.createElement('select');
    this.selectElement.id = 'language-switcher';
    this.selectElement.className = 'form-select form-select-sm ms-2';
    
    // 添加语言选项
    const languages = [
      { code: 'en', name: 'English' },
      { code: 'zh', name: '中文' }
    ];
    
    languages.forEach(lang => {
      const option = document.createElement('option');
      option.value = lang.code;
      option.textContent = lang.name;
      if (lang.code === i18next.language) {
        option.selected = true;
      }
      this.selectElement!.appendChild(option);
    });
    
    // 添加到页面（通常放在导航栏右上角）
    let headerRight = document.querySelector('.navbar-nav.ms-auto');
    
    // 如果找不到.ms-auto的导航栏，尝试其他常见的导航栏右侧选择器
    if (!headerRight) {
      headerRight = document.querySelector('.navbar-nav.me-auto'); // Bootstrap 5使用me-auto
    }
    if (!headerRight) {
      headerRight = document.querySelector('.navbar-right'); // 旧版本Bootstrap
    }
    if (!headerRight) {
      headerRight = document.querySelector('.navbar-nav'); // 最后尝试直接找导航栏
    }
    
    if (headerRight) {
      const navItem = document.createElement('li');
      navItem.className = 'nav-item';
      navItem.appendChild(this.selectElement);
      headerRight.appendChild(navItem);
    } else {
      // 如果还是找不到导航栏，将语言选择器添加到body的右上角
      this.selectElement.style.position = 'fixed';
      this.selectElement.style.top = '10px';
      this.selectElement.style.right = '10px';
      this.selectElement.style.zIndex = '10000';
      document.body.appendChild(this.selectElement);
    }
    
    // 监听语言切换事件
    this.selectElement.addEventListener('change', (e) => {
      const target = e.target as HTMLSelectElement;
      i18next.changeLanguage(target.value);
    });
  }

  private translatePage(): void {
    if (!this.languageElements) return;
    
    this.languageElements.forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (key) {
        // 翻译文本内容
        const translation = i18next.t(key);
        if (element.textContent !== translation) {
          element.textContent = translation;
        }
        
        // 翻译占位符
        if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
          const placeholderKey = element.getAttribute('data-i18n-placeholder');
          if (placeholderKey) {
            const placeholderTranslation = i18next.t(placeholderKey);
            if (element.placeholder !== placeholderTranslation) {
              element.placeholder = placeholderTranslation;
            }
          }
        }
        
        // 翻译标题
        const titleKey = element.getAttribute('data-i18n-title');
        if (titleKey) {
          const titleTranslation = i18next.t(titleKey);
          if (element.title !== titleTranslation) {
            element.title = titleTranslation;
          }
        }
      }
    });
  }

  // 公共方法：更新翻译（用于动态生成内容）
  public updateTranslation(): void {
    this.languageElements = document.querySelectorAll('[data-i18n]');
    this.translatePage();
  }
}

export default LanguageSwitcher;
