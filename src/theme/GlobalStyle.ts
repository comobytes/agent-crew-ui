import { createGlobalStyle } from 'styled-components';
import { COLOR, MONO, RADIUS } from './tokens.js';

/** The few rules AntD tokens cannot express. `UIProvider` mounts it; inside Agent Crew the app has its own. */
export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; background: ${COLOR.bg}; color: ${COLOR.text}; font: 13px/1.5 var(--ac-sans, ${MONO}); }
  ::selection { background: ${COLOR.selectBg}; }

  /* A visible ring on everything reachable by keyboard (zero specificity, so a component can refine it). */
  :where(a, button, input, select, textarea, summary, [role="tab"], [tabindex]):focus-visible {
    outline: 2px solid ${COLOR.primary};
    outline-offset: 2px;
  }

  /* No shadows, so floating surfaces get a border instead. */
  .ant-dropdown .ant-dropdown-menu, .ant-select-dropdown, .ant-popover-inner, .ant-popover-container, .ant-tooltip-inner, .ant-tooltip-container {
    border: 1px solid ${COLOR.line};
    box-shadow: none;
  }

  .ant-segmented.ant-segmented { border: 1px solid ${COLOR.controlLine}; border-radius: ${RADIUS.control}; font-size: 12px; }
  .ant-segmented.ant-segmented .ant-segmented-item-label { min-height: 30px; line-height: 30px; font-size: 12px; }
  .ant-segmented.ant-segmented .ant-segmented-item-selected { font-weight: 700; }

  /* The clear button of an input or select: a 24px hit area around a small glyph (WCAG 2.5.8). */
  .ant-input-clear-icon.ant-input-clear-icon { display: inline-flex; align-items: center; justify-content: center; min-width: 24px; height: 22px; }
  .ant-select .ant-select-clear { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; margin-top: -12px; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
  }
`;
