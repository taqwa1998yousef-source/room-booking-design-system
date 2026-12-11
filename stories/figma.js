const base='https://www.figma.com/design/BAF6YGROchLJuwyq28Cg4T/';
export const boards=Object.freeze({'Foundations':'82-2','Colors':'82-3','Typography':'82-360','Spacing':'82-621','Radius':'82-700','Elevation':'82-748','Layout':'82-776','Architecture':'82-812','Components':'101-2','Patterns':'222-2'});
const sources={'color-tokens.md':'Colors','typography-tokens.md':'Typography','spacing-tokens.md':'Spacing','border-radius-tokens.md':'Radius','elevation-shadow-tokens.md':'Elevation','layout-tokens.md':'Layout'};
export function boardForSource(source){return sources[source]||'Architecture';}
export function boardForStory(kind){return {'Primitive Colors':'Colors','Semantic Colors':'Colors','Contrast':'Colors','Changelog':'Foundations'}[kind]||(Object.hasOwn(boards,kind)?kind:'Foundations');}
export function figmaUrl(board){if(!Object.hasOwn(boards,board))throw Error('Unknown Figma board');return `${base}?node-id=${boards[board]}`;}
export function figmaLink(board){const a=document.createElement('a');a.className='ds-figma-link';a.href=figmaUrl(board);a.target='_blank';a.rel='noopener noreferrer';a.textContent='Open in Figma · '+board+' ↗';a.setAttribute('aria-label','Open '+board+' documentation in Figma (new tab)');return a;}
