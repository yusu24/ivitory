import MonochromePrintSuite from './monochrome-lineart/PhysicalPrintSuite';

/**
 * Registry of physical print suites.
 */
export const PRINT_SUITE_REGISTRY = {
  'ivory-latte': MonochromePrintSuite,
  'cahya-yusuf': MonochromePrintSuite,
  'monochrome-lineart': MonochromePrintSuite,
  'minimal-monochrome': MonochromePrintSuite,
  'nor-yusuf-monochrome': MonochromePrintSuite,
  'white-minimal': MonochromePrintSuite,
  'monochrome-sketch': MonochromePrintSuite,
};

export function getPrintSuiteForTemplate(_templateSlug) {
  return MonochromePrintSuite;
}

export function hasPhysicalPrintSuite(_templateSlug) {
  return true;
}
