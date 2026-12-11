import {render} from './render.js';
export default {title:'Foundations/Colors'};
export const PrimitiveColors={render:(_args,context)=>render('Primitive Colors',context.globals.tokenMode)};
export const SemanticColors={render:(_args,context)=>render('Semantic Colors',context.globals.tokenMode)};
