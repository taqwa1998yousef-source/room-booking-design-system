import history from '../source/sync-history.json';
import {figmaLink,boardForStory} from './figma.js';
import {copyActions,cssKeysFor} from './copy.js';
import source from '../source/tokens.json';
import mobile from '../source/mobile.resolved.json';
import tablet from '../source/tablet.resolved.json';
import desktop from '../source/desktop.resolved.json';
const maps={Mobile:mobile,Tablet:tablet,Desktop:desktop};
import { normalizeMode } from './modes.js';
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const css=k=>`var(--${k.replaceAll('.','-')})`;
export function render(kind,mode='Desktop'){
 mode=normalizeMode(mode);
 const values=maps[mode], root=el('main','ds');root.dataset.tokenMode=mode.toLowerCase();root.append(el('h1','',kind),el('p','',`Room Booking V1.2 · ${mode} · reconciled token baseline`));
 root.append(figmaLink(boardForStory(kind)));
 const grid=el('div','ds-grid');const card=(k,v)=>{const c=el('article','ds-card');c.append(el('code','',k),el('small','',typeof v==='object'?JSON.stringify(v):String(v)));if(Object.hasOwn(values,k))c.append(copyActions(k,v,mode,cssKeysFor(k,v)));grid.append(c);return c};
 if(kind==='Primitive Colors'||kind==='Semantic Colors'){for(const [k,v] of Object.entries(values).filter(([k,v])=>source.tokens[k].level===(kind==='Primitive Colors'?'primitive':'semantic')&&typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v))){const c=card(k,v),s=el('div','ds-swatch');s.style.background=css(k);c.prepend(s)}}
 else if(kind==='Typography'){for(const [k,v] of Object.entries(values).filter(([k,v])=>k.startsWith('typography.')&&v&&typeof v==='object'&&'size'in v)){const r=el('section','ds-row');r.append(el('small','',`${k} · ${v.size} · ${v.weight}`));for(const lang of ['en','ar']){const t=el('div','',lang==='en'?'Find a place to study.':'مساحة مناسبة للدراسة');t.lang=lang;t.dir=lang==='ar'?'rtl':'ltr';t.style.fontFamily=lang==='ar'?'Noto Sans Arabic, sans-serif':'Inter, sans-serif';t.style.fontSize=css(k+'.size');t.style.fontWeight=css(k+'.weight');t.style.lineHeight=css(k+'.line-height.'+lang);r.append(t)}r.append(copyActions(k,v,mode,cssKeysFor(k,v)));root.append(r)}}
 else if(kind==='Spacing'||kind==='Radius'){const prefix=kind==='Spacing'?'spacing.':'radius.';for(const [k,v] of Object.entries(values).filter(([k,v])=>k.startsWith(prefix)&&typeof v==='number')){const c=card(k,v),s=el('div','ds-bar');if(kind==='Spacing')s.style.width=css(k);else{s.style.width='80px';s.style.height='80px';s.style.borderRadius=css(k)}c.prepend(s)}}
 else if(kind==='Elevation'){for(const [k,v] of Object.entries(values).filter(([k,v])=>k.startsWith('shadow.')&&v&&typeof v==='object'&&'blur'in v)){const c=card(k,v),s=el('div','ds-swatch');s.style.boxShadow=css(k);c.prepend(s)}}
 else if(kind==='Layout'){const cols=el('div','ds-columns');for(let i=0;i<values['layout.grid.columns'];i++)cols.append(el('span'));root.append(cols);for(const [k,v] of Object.entries(values).filter(([k])=>/^(layout|breakpoint|size)\./.test(k)))card(k,v)}
 else if(kind==='Contrast'){const pairs=[['color.text.primary','color.background.page'],['color.action.primary.text','color.action.primary.bg'],...['positive','neutral','negative','info','warning'].map(x=>[`color.status.${x}.text`,`color.status.${x}.bg`])];const lum=h=>{const a=h.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return a[0]*.2126+a[1]*.7152+a[2]*.0722};for(const [a,b] of pairs){if(!values[a]||!values[b])continue;const x=lum(values[a]),y=lum(values[b]),r=(Math.max(x,y)+.05)/(Math.min(x,y)+.05),c=card(a+' / '+b,`${r.toFixed(2)}:1 · ${r>=4.5?'AA normal text pass':'Fail'}`),s=el('div','ds-swatch','Sample text');s.style.background=css(b);s.style.color=css(a);s.style.padding='16px';c.prepend(s)}}
 else if(kind==='Changelog'){root.append(el('p','','V1.2 — Five approved tokens added: textarea minimum height and modal backdrop. Runtime QA pending.'));for(const entry of history){root.append(el('h2','',entry.timestamp));for(const change of entry.changes)root.append(el('p','',change.token+': '+JSON.stringify(change.before)+' → '+JSON.stringify(change.after)));}}
 root.append(grid);return root;
}
