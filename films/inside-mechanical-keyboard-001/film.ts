import type {FilmFrame} from '../../studio/film'
import {createPremiumBreakdown} from '../../motion/premium-breakdown.js'
import spec from '../../skills/animator/modes/breakdown/examples/mechanical-keyboard.json'
let engine:ReturnType<typeof createPremiumBreakdown>|undefined
export async function prepare(){engine??=createPremiumBreakdown({...spec,title:"Inside a Mechanical Keyboard",subtitle:"From keycaps to circuit board",duration:12,apartAt:3,apartDuration:1.9,spinSpeed:.035})}
export async function beforeFrame(){if(!engine)await prepare()}
export function draw({ctx,time}:FilmFrame){if(!engine)throw Error('Breakdown renderer not prepared');engine.draw(ctx,time)}
export function release(){engine?.dispose();engine=undefined}
