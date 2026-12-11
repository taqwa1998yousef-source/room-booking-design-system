import {figmaLink,boardForSource} from './figma.js';
import {copyActions,cssKeysFor} from './copy.js';
import source from '../source/tokens.json';
import usage from '../source/usage.json';
import mobile from '../source/mobile.resolved.json';
import tablet from '../source/tablet.resolved.json';
import desktop from '../source/desktop.resolved.json';
import {normalizeMode} from './modes.js';
export default {title:'Guidelines/Token Usage'};
export const Directory={render:(_args,context)=>{
 const mode=normalizeMode(context.globals.tokenMode), values={Mobile:mobile,Tablet:tablet,Desktop:desktop}[mode], root=document.createElement('main');root.className='ds';
 const el=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n};
 root.append(el('h1','Token usage directory'),el('p','Generated usage guidance · review pending · '+mode));
 const search=el('input','');search.type='search';search.placeholder='Search token names or roles';search.setAttribute('aria-label','Search tokens');
 const level=el('select','');level.setAttribute('aria-label','Token level');for(const l of ['All','primitive','semantic','component']){const o=el('option',l);o.value=l;level.append(o)}
 const count=el('p',''),list=el('div','');root.append(search,level,count,list);
 function draw(){list.replaceChildren();const q=search.value.toLowerCase();const entries=Object.entries(usage).filter(([k,u])=>(level.value==='All'||source.tokens[k].level===level.value)&&(k+' '+u.purpose).toLowerCase().includes(q));count.textContent=entries.length+' tokens';for(const [k,u] of entries){const d=el('details','');d.className='ds-card';d.append(el('summary',k));for(const [label,value] of Object.entries({'Purpose':u.purpose,'When to use':u.use,'When not to use':u.avoid,'Alias reference':u.aliases.join(', ')||'Direct value / composite','Mobile':JSON.stringify(mobile[k]),'Tablet':JSON.stringify(tablet[k]),'Desktop':JSON.stringify(desktop[k]),'Source':u.source,'Source table':u.sourceRows.length?JSON.stringify(u.sourceRows):'See source document'})){const row=el('p',label+': '+value);row.style.overflowWrap='anywhere';d.append(row)}d.append(figmaLink(boardForSource(u.source)),copyActions(k,values[k],mode,cssKeysFor(k,values[k])));list.append(d)}}
 search.addEventListener('input',draw);level.addEventListener('change',draw);draw();return root;
}};
