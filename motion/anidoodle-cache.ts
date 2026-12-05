import type {Env} from '../.anidoodle-generated/engine/src/canvas-core/core'
// Match the upstream stage cache convention used in OpenMotion. No recursive disposal of source assets.
export function disposeAnidoodleCache(env:Env|undefined){if(!env)return;for(const [key,value] of env.cache){if(typeof key==='string'&&key.startsWith('three:stage:')){const r=(value as {renderer?:{dispose?:()=>void;forceContextLoss?:()=>void}})?.renderer;try{r?.dispose?.();r?.forceContextLoss?.()}catch{}}}env.cache.clear()}
