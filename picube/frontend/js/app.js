
(function () {
  'use strict';

  const STORAGE_KEY = 'picube-language';
  const defaultLanguage = 'en';

  const phraseTranslations = {
    es: {
      'Home': 'Inicio',
      'Product': 'Producto',
      'Search': 'Buscar',
      'Log in': 'Iniciar sesión',
      'Create an account': 'Crear cuenta',
      'New': 'Novedades',
      'Flash Sale': 'Oferta flash',
      'Brands': 'Marcas',
      'Other': 'Otros',
      'WCA Puzzles': 'Puzzles WCA',
      'Other Puzzles': 'Otros puzzles',
      'Accessories': 'Accesorios',
      'Logos': 'Logos',
      'Bags': 'Bolsas',
      'Springs': 'Muelles',
      'Algorithm': 'Algoritmos',
      'Mats': 'Tapetes',
      'Covers': 'Fundas',
      'Magnets': 'Imanes',
      'Stickers': 'Stickers',
      'Kits': 'Kits',
      'Apparel': 'Ropa',
      'Shirts': 'Camisetas',
      'Lube': 'Lubricante',
      'Spare Parts': 'Repuestos',
      'More links': 'Más enlaces',
      'New Arrivals': 'Novedades',
      'View more': 'Ver más',
      'Follow our Instagram': 'Síguenos en Instagram',
      'Big discounts': 'Grandes descuentos',
      'Use code "picube" to get 40% off': 'Usa el código "picube" para obtener 40% de descuento',
      'Contact us': 'Contacto',
      'Fast Shipping': 'Envío rápido',
      'We offer various shipping method': 'Ofrecemos varios métodos de envío',
      'Our Company': 'Nuestra empresa',
      'Subscribe today to hear first about our sales': 'Suscríbete para recibir primero nuestras ofertas',
      'Subscribe': 'Suscribirse',
      'Please enter a valid email address.': 'Introduce un email válido.',
      'Please enter your email address.': 'Introduce tu email.',
      'Thanks for subscribing': 'Gracias por suscribirte',
      'Terms and Conditions': 'Términos y condiciones',
      'Privacy Policy': 'Política de privacidad',
      'Returns': 'Devoluciones',
      'Delivery and Shipping': 'Entrega y envío',
      'Intellectual Property Rights': 'Derechos de propiedad intelectual',
      'Cart': 'Carrito',
      'Your shopping bag is empty': 'Tu carrito está vacío',
      'Continue shopping': 'Seguir comprando',
      'View Cart': 'Ver carrito',
      'Item has been added': 'Producto añadido',
      'See detail': 'Ver detalle',
      'Quantity': 'Cantidad',
      'Add to cart': 'Añadir al carrito',
      'Product intro': 'Diseño de producto listo para tienda comercial usando el sistema visual original de Picube. Sustituye los espacios en blanco por fotografías finales.',
      'Color': 'Color',
      'Description': 'Descripción',
      'Description body': 'Rápido, estable y adecuado para clientes minoristas y mayoristas en Europa.',
      'Shipping': 'Envío',
      'Shipping body': 'Las reglas de envío, IVA y transportistas se pueden conectar después desde el backend.',
      'Checkout omitted': 'Checkout omitido intencionadamente en esta versión. Conecta el pago después mediante tu backend.',
      'Subtotal': 'Subtotal',
      'Calculated later': 'Se calcula después',
      'Total': 'Total'
    },
    zh: {
      'Home': '首页',
      'Product': '商品',
      'Search': '搜索',
      'Log in': '登录',
      'Create an account': '创建账户',
      'New': '新品',
      'Flash Sale': '限时折扣',
      'Brands': '品牌',
      'Other': '其他',
      'WCA Puzzles': 'WCA 魔方',
      'Other Puzzles': '其他魔方',
      'Accessories': '配件',
      'Logos': 'Logo',
      'Bags': '收纳包',
      'Springs': '弹簧',
      'Algorithm': '公式',
      'Mats': '垫子',
      'Covers': '保护套',
      'Magnets': '磁铁',
      'Stickers': '贴纸',
      'Kits': '套件',
      'Apparel': '服饰',
      'Shirts': 'T 恤',
      'Lube': '润滑油',
      'Spare Parts': '备件',
      'More links': '更多链接',
      'New Arrivals': '新品上架',
      'View more': '查看更多',
      'Follow our Instagram': '关注我们的 Instagram',
      'Big discounts': '大额优惠',
      'Use code "picube" to get 40% off': '使用优惠码 “picube” 享 40% 折扣',
      'Contact us': '联系我们',
      'Fast Shipping': '快速配送',
      'We offer various shipping method': '我们提供多种配送方式',
      'Our Company': '公司信息',
      'Subscribe today to hear first about our sales': '订阅我们，第一时间获取促销信息',
      'Subscribe': '订阅',
      'Please enter a valid email address.': '请输入有效邮箱地址。',
      'Please enter your email address.': '请输入你的邮箱地址。',
      'Thanks for subscribing': '感谢订阅',
      'Terms and Conditions': '条款与条件',
      'Privacy Policy': '隐私政策',
      'Returns': '退换货',
      'Delivery and Shipping': '配送与运输',
      'Intellectual Property Rights': '知识产权',
      'Cart': '购物车',
      'Your shopping bag is empty': '你的购物袋是空的',
      'Continue shopping': '继续购物',
      'View Cart': '查看购物车',
      'Item has been added': '商品已添加',
      'See detail': '查看详情',
      'Quantity': '数量',
      'Add to cart': '加入购物车',
      'Product intro': '基于 Picube 原始视觉系统制作的商业级商品详情布局。空白区域后续替换为正式商品图片。',
      'Color': '颜色',
      'Description': '商品描述',
      'Description body': '速度快、稳定性好，适合欧洲零售和批发客户。',
      'Shipping': '配送',
      'Shipping body': '配送规则、VAT 和物流选项后续可通过后端连接。',
      'Checkout omitted': '这个版本已按要求暂时不写 checkout，支付后续通过后端连接。',
      'Subtotal': '小计',
      'Calculated later': '后续计算',
      'Total': '总计'
    },
    en: {}
  };

  const originals = new WeakMap();

  function normalize(value) {
    return String(value || '').replace(/\s+/g, ' ').trim();
  }

  function rememberTextNode(node) {
    if (!originals.has(node)) originals.set(node, node.nodeValue);
  }

  function translateTextNode(node, lang) {
    const original = originals.get(node) ?? node.nodeValue;
    const key = normalize(original);
    if (!key) return;
    const translated = phraseTranslations[lang] && phraseTranslations[lang][key];
    node.nodeValue = translated || original;
  }

  function walkTextNodes(root, callback) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName.toLowerCase();
        if (['script', 'style', 'noscript', 'template'].includes(tag)) return NodeFilter.FILTER_REJECT;
        if (!normalize(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) callback(node);
  }

  function applyDataI18n(lang) {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const text = (phraseTranslations[lang] && phraseTranslations[lang][key]) || (key in phraseTranslations.en ? phraseTranslations.en[key] : null);
      if (text) el.textContent = text;
    });
  }

  function applyLanguage(lang) {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang === 'es' ? 'es' : 'en';
    document.querySelectorAll('[data-language-switcher]').forEach((select) => { select.value = lang; });
    walkTextNodes(document.body, (node) => {
      rememberTextNode(node);
      translateTextNode(node, lang);
    });
    applyDataI18n(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  }

  function bindLanguageSwitcher() {
    const saved = localStorage.getItem(STORAGE_KEY) || defaultLanguage;
    document.querySelectorAll('[data-language-switcher]').forEach((select) => {
      select.value = saved;
      select.addEventListener('change', () => applyLanguage(select.value));
    });
    applyLanguage(saved);
  }

  function bindQuantityControls() {
    document.querySelectorAll('[data-quantity-control]').forEach((control) => {
      const input = control.querySelector('[data-qty-input]');
      const minus = control.querySelector('[data-qty-minus]');
      const plus = control.querySelector('[data-qty-plus]');
      if (!input) return;
      const setValue = (next) => { input.value = Math.max(1, Number(next) || 1); };
      minus && minus.addEventListener('click', () => setValue(Number(input.value) - 1));
      plus && plus.addEventListener('click', () => setValue(Number(input.value) + 1));
      input.addEventListener('change', () => setValue(input.value));
    });
  }

  function bindAddToCartDemo() {
    document.querySelectorAll('[data-add-to-cart]').forEach((button) => {
      button.addEventListener('click', () => {
        const previous = button.textContent;
        const lang = localStorage.getItem(STORAGE_KEY) || defaultLanguage;
        const added = lang === 'zh' ? '已加入' : lang === 'es' ? 'Añadido' : 'Added';
        button.textContent = added;
        setTimeout(() => { button.textContent = previous; }, 1200);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindLanguageSwitcher();
    bindQuantityControls();
    bindAddToCartDemo();
  });
})();
