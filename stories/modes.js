export const modes = ['Mobile', 'Tablet', 'Desktop'];
export const normalizeMode = mode => modes.includes(mode) ? mode : 'Desktop';
export const viewportForMode = mode => ({ Mobile: 390, Tablet: 768, Desktop: 1440 })[normalizeMode(mode)];
