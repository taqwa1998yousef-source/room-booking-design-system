import '../dist/tokens.css';
import '../stories/docs.css';
import { normalizeMode, viewportForMode } from '../stories/modes.js';
export default {
  globalTypes: {
    tokenMode: {
      description: 'Responsive design token mode',
      defaultValue: 'Desktop',
      toolbar: { title: 'Token mode', icon: 'mobile', dynamicTitle: true,
        items: ['Mobile', 'Tablet', 'Desktop'].map(value => ({ value, title: value })) }
    }
  },
  initialGlobals: { tokenMode: 'Desktop' },
  parameters: { layout: 'fullscreen' },
  decorators: [(story, context) => {
    const mode = normalizeMode(context.globals.tokenMode);
    const shell = document.createElement('div');
    shell.className = 'ds-viewport-shell';
    const viewport = document.createElement('div');
    viewport.className = 'ds-reference-viewport';
    viewport.dataset.tokenMode = mode.toLowerCase();
    viewport.style.width = `${viewportForMode(mode)}px`;
    viewport.append(story());
    shell.append(viewport);
    return shell;
  }]
};
