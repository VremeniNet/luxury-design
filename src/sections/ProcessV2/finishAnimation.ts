import gsap from 'gsap'
import { clothLoose, clothHalf, clothFlat, poseCount } from './InstallationScene'

// Relative stage timings keep the whole scene reversible and compatible with scrub.
export function animateFinish(
  tl: gsap.core.Timeline,
  installation: HTMLElement,
  result: HTMLElement,
  start: number,
  installationDuration: number,
  resultDuration: number,
) {
  const membrane = installation.querySelector<SVGPathElement>('.install27__fabric')
  const cloth = installation.querySelector<SVGGElement>('.install27__cloth')
  const folds = installation.querySelector<SVGGElement>('.install27__folds')
  const lighting = installation.querySelector<SVGGElement>('.install27__lighting')
  const led = installation.querySelector<SVGPathElement>('.install27__led')
  const ladders = gsap.utils.toArray<SVGGElement>('.install27__ladder', installation)
  const workers = gsap.utils.toArray<HTMLElement>('.install27__worker', installation)
  const poses = gsap.utils.toArray<HTMLElement>('.install27__pose', installation)
  const lit = result.querySelector<HTMLElement>('.finish__lit')
  const trace = result.querySelector<SVGElement>('.finish__result-trace')
  const traceLines = gsap.utils.toArray<SVGPathElement>('.finish__trace-line', result)
  const at = (fraction: number) => start + installationDuration * fraction
  const finalStart = start + installationDuration
  const finishAt = (fraction: number) => finalStart + resultDuration * fraction

  gsap.set([...ladders, ...workers], { autoAlpha: 0 })
  if (cloth) gsap.set(cloth, { autoAlpha: 0 })
  if (membrane) gsap.set(membrane, { attr: { d: clothLoose } })
  if (folds) gsap.set(folds, { opacity: 1 })
  if (lighting) gsap.set(lighting, { opacity: 0 })
  if (led) gsap.set(led, { attr: { 'stroke-dashoffset': 1 } })
  if (lit) gsap.set(lit, { opacity: 0 })
  if (trace) gsap.set(trace, { opacity: 1 })
  gsap.set(traceLines, { attr: { 'stroke-dashoffset': 1 } })

  tl.to(ladders, { autoAlpha: 1, duration: installationDuration * .12, stagger: installationDuration * .025 }, at(.07))
  tl.to(workers, { autoAlpha: 1, duration: installationDuration * .14, stagger: installationDuration * .035 }, at(.13))
  if (cloth) tl.to(cloth, { autoAlpha: 1, duration: installationDuration * .14 }, at(.19))

  // Each whole-body pose is independently selectable and tied to the scrubbed timeline.
  // Intermediate raster frames are interpolated between four original poses.
  poses.forEach((pose, index) => {
    const state = { frame: 0 }
    const draw = () => {
      const frame = Math.max(0, Math.min(poseCount - 1, Math.round(state.frame)))
      pose.style.backgroundPosition = `${frame * 100 / (poseCount - 1)}% 0%`
    }
    draw()
    const offset = index * .035
    const move = (frame: number, when: number, length: number) => {
      tl.to(state, { frame, duration: installationDuration * length, ease: 'sine.inOut', onUpdate: draw }, at(when + offset))
    }
    move(9, .23, .15)
    move(4, .38, .11)
    move(12, .49, .19)
    move(7, .69, .08)
    move(12, .77, .09)
  })
  if (membrane) {
    tl.to(membrane, { attr: { d: clothHalf }, duration: installationDuration * .24, ease: 'sine.inOut' }, at(.28))
    tl.to(membrane, { attr: { d: clothFlat }, duration: installationDuration * .25, ease: 'sine.inOut' }, at(.52))
  }
  if (folds) tl.to(folds, { opacity: 0, duration: installationDuration * .30, ease: 'sine.inOut' }, at(.42))
  if (lighting) tl.to(lighting, { opacity: 1, duration: installationDuration * .15 }, at(.82))
  if (led) tl.to(led, { attr: { 'stroke-dashoffset': 0 }, duration: installationDuration * .16 }, at(.81))

  // Final photo: draw its real light geometry, then return to the original unmodified photo.
  tl.to(traceLines, { attr: { 'stroke-dashoffset': 0 }, duration: resultDuration * .40, ease: 'sine.inOut' }, finishAt(.23))
  if (lit) tl.to(lit, { opacity: 1, duration: resultDuration * .33, ease: 'sine.inOut' }, finishAt(.46))
  if (trace) tl.to(trace, { opacity: 0, duration: resultDuration * .24 }, finishAt(.56))
}
