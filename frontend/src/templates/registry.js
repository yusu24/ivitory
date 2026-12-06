import MonochromeLineartTemplate from './monochrome-lineart';
import IvoryLatteTemplate from './ivory-latte';

// Active templates & legacy alias fallbacks
export const TEMPLATE_REGISTRY = {
  'ivory-latte': IvoryLatteTemplate,
  'cahya-yusuf': IvoryLatteTemplate,
  'monochrome-lineart': MonochromeLineartTemplate,
  'minimal-monochrome': MonochromeLineartTemplate,
  'nor-yusuf-monochrome': MonochromeLineartTemplate,
  'white-minimal': MonochromeLineartTemplate,
  'monochrome-sketch': MonochromeLineartTemplate,

  // Legacy / alias fallbacks to the same template
  'burgundy-rose': MonochromeLineartTemplate,
  'rustic-botanical': MonochromeLineartTemplate,
  'olive-botanical': MonochromeLineartTemplate,
  'floral-3d': MonochromeLineartTemplate,
  'rose-jardin-3d': MonochromeLineartTemplate,
  'dewanakl-undangan': MonochromeLineartTemplate,
  'dewanakl-ulems': MonochromeLineartTemplate,
  ulems: MonochromeLineartTemplate,
  'ulems-dewanakl': MonochromeLineartTemplate,
  'elegant-brown': MonochromeLineartTemplate,
  classic: MonochromeLineartTemplate,
  'elegant-mono': MonochromeLineartTemplate,
  'klasik-terang': MonochromeLineartTemplate,
  'boho-terracotta': MonochromeLineartTemplate,
  'jawa-elegan': MonochromeLineartTemplate,
  'ethereal-garden': MonochromeLineartTemplate,
  'royal-gold-velvet': MonochromeLineartTemplate,
  'rustic-earthy-leaves': MonochromeLineartTemplate,
  'monochrome-glass': MonochromeLineartTemplate,
};

export const DEFAULT_TEMPLATE_KEY = 'monochrome-lineart';
