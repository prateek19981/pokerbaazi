import { EasingFunction } from 'react-native'
import {
  SharedValue,
  AnimatableValue,
  WithTimingConfig,
  WithSpringConfig,
  WithDecayConfig,
  runOnJS,
  // withDelay,
  withRepeat,
  withTiming,
  withSpring,
} from 'react-native-reanimated'

export const TOGGLE = undefined

export const RANDOM = 'random'

// TODO: Replace with StaticPoint from use-game-points.tsx
export interface StaticPoint {
  x: number
  y: number
}

// TODO: Remove AnimationConfig
export type AnimationConfig = boolean | { delay?: number, duration?: number, easing?: EasingFunction }

export interface CustomWithTimingConfig extends WithTimingConfig { delay?: number, repeat?: number }
export interface CustomWithSpringConfig extends WithSpringConfig { delay?: number, repeat?: number }
export interface CustomWithDecayConfig extends WithDecayConfig { delay?: number, repeat?: number }

export type TimingConfig = boolean | CustomWithTimingConfig
export type SpringConfig = boolean | CustomWithSpringConfig
export type DecayConfig = boolean | CustomWithDecayConfig

const animationDelays = new Map()

export const animate = async (
  executor: (value: any, config?: WithTimingConfig | WithSpringConfig | WithDecayConfig, callback?: (finished: boolean) => void) => AnimatableValue,
  variable: SharedValue<any>,
  value: any,
  config: TimingConfig | SpringConfig | DecayConfig = {},
  callback?: (finished: boolean) => void
) => {

  const animationTimeout = animationDelays.get(variable)
  if (animationTimeout) {
    clearTimeout(animationTimeout.timeout)
    animationTimeout.resolve(false)
    animationDelays.delete(variable)
  }

  if (config) {
    return new Promise((resolve) => {
      const safeConfig = config as any
      let animation = executor(value, safeConfig, function(finished) {
        'worklet'
        callback && runOnJS(callback)(finished)
        runOnJS(resolve)(finished)
      })
      if (safeConfig?.repeat) animation = withRepeat(animation, safeConfig.repeat)

      // if (safeConfig?.delay) animation = withDelay(safeConfig.delay, animation)
      // variable.value = animation

      if (safeConfig?.delay > 0) {
        const runner = () => { animationDelays.delete(variable); variable.value = animation }
        const timeout = setTimeout(runner, safeConfig?.delay)
        animationDelays.set(variable, { timeout, resolve })
      } else {
        variable.value = animation
      }

    })
  } else {
    variable.value = value
  }
}

export const animateTiming = async (variable: SharedValue<any>, value: any, config?: TimingConfig, callback?: (finished: boolean) => void) => {
  return animate(withTiming, variable, value, config, callback)
}

export const animateSpring = async (variable: SharedValue<any>, value: any, config?: SpringConfig, callback?: (finished: boolean) => void) => {
  return animate(withSpring, variable, value, config, callback)
}

// export const animateDecay = async (variable: SharedValue<any>, value: any, config?: DecayConfig, callback?: (finished: boolean) => void) => {
//   return animate(withDecay, variable, value, config, callback)
// }
