/** Explicitly reviewed original controls that carry no third-party art, font, or audio. */
export const scope='@brajesh31-dev'
export const umbrella='stencilkit-ui'
export const version='1.0.0'
export const parts=Object.freeze([
 'on-air','cue-light','patch-bay','take-slate','signal-sweep','splice-mark','monitor-mix',
 'needle-gauge','booth-latch','recording-armer','channel-strip','tape-speed','dubbing-pair',
 'cartridge-cradle','line-check','dead-air-timer','broadcast-slate'
])
export const packageName=slug=>slug===umbrella?umbrella:'stencilkit-'+slug
export const tarballName=name=>scope.slice(1)+'-'+name+'-'+version+'.tgz'
export const specs=[scope+'/'+umbrella,...parts.flatMap(slug=>[scope+'/'+umbrella+'/'+slug,scope+'/'+packageName(slug)])]
