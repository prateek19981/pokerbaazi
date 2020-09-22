import { useCallback, useEffect, useRef } from 'react'
import { Animated, Easing } from 'react-native'

const {
  subtract,
  multiply,
  divide,
  add,
} = Animated

export const withFunction = (callback) => {
  const inputRange = []; const outputRange = []; const steps = 360
  for (let i = 0; i <= steps; ++i) {
    const key = i / steps
    inputRange.push(key)
    outputRange.push(callback(key))
  }
  return { inputRange, outputRange }
}

const sinInterpolations = withFunction((value) => Math.sin(Math.PI * value))
const cosInterpolations = withFunction((value) => Math.cos(Math.PI * value))

export const sin = (animatedValue) => animatedValue.interpolate(sinInterpolations)
export const cos = (animatedValue) => animatedValue.interpolate(cosInterpolations)

export const getY = (H, value) => multiply(H, sin(value))
export const getX = (H, value) => multiply(H, cos(value))

export const translateZ = (perspective, H) => divide(perspective, subtract(perspective, H))
export const getTransXValue = (H, value) => subtract(H, getX(H, value))

const easeOutCubicInterpolations = withFunction((x) => 1 - Math.pow(1 - x, 3))
const easeOutExpoInterpolations = withFunction((x) => x === 1 ? 1 : 1 - Math.pow(2, -10 * x))
const easeOutBackInterpolations = withFunction((x, c = 1.7) => 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2))

// {
//   const c1 = 1.70158
//   const c3 = c1 + 1
//   return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2)
// })

export const interpolate = (animatedValue, {
  inputRange: [inputFirst, inputSecond],
  outputRange: [outputFirst, outputSecond],
}) => add(
  outputFirst,
  multiply(
    animatedValue,
    divide(
      subtract(
        outputSecond,
        outputFirst,
      ),
      inputSecond - inputFirst
    )
  )
)

export const easing = {
  outQuad: (animatedValue) => subtract(
    1,
    multiply(
      subtract(1, animatedValue),
      subtract(1, animatedValue)
    )
  ),
  outBack: (animatedValue) =>
    animatedValue.interpolate(easeOutBackInterpolations),
  outExpo: (animatedValue) =>
    animatedValue.interpolate(easeOutExpoInterpolations),
  outCubic: (animatedValue) =>
    animatedValue.interpolate(easeOutCubicInterpolations)
}

const isUndefined = val => val === undefined
const isNumber = num => typeof num === 'number'

export const useRequestAnimationFrames = () => {
  const requests = useRef({}).current

  useEffect(() => {
    return () => {
      const arrRequests = Object.keys(requests)

      if (arrRequests.length) {
        arrRequests.forEach(key => {
          cancelAnimationFrame(requests[key])
        })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const clear = useCallback(name => {
    if (requests[name]) {
      cancelAnimationFrame(requests[name])
      requests[name] = null
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const create = useCallback((name, cb) => {
    requests[name] = requestAnimationFrame(cb)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    clear,
    create,
  }
}

export const useAnimatedValue = initialValue => {
  const ref = useRef(null)
  if (ref.current === null) {
    ref.current = new Animated.Value(initialValue)
  }
  return ref.current
}

interface TimingAnimationConfig {
  time?: number | null,
  toValue?: number;
  duration: number;
  delay?: number;
  isInteraction?: boolean;
  easing?: (value: number) => number;
  useNativeDriver?: boolean;
  break?: boolean;
  up?: boolean;
}

export const timingAnimation = (
  value: Animated.Value,
  config: TimingAnimationConfig
) => {
  if (isUndefined(config.time)) {
    config.time = 0
  }
  if (isUndefined(config.up)) {
    config.up = !(config.toValue && config.toValue === 0)
  }
  if (isUndefined(config.toValue)) {
    config.toValue = config.up ? 1 : 0
  }
  if (isUndefined(config.easing)) {
    config.easing = Easing.linear
  }
  if (isUndefined(config.useNativeDriver)) {
    config.useNativeDriver = true
  }
  if (isUndefined(config.break)) {
    config.break = false
  }

  if (isNumber(config.time) && config.time < config.duration) {
    if (config.time > 0) {
      const passed = (config.time / config.duration)
      const start = config.up ? passed : (1 - passed)
      value.setValue(start)
    }

    config.duration = config.duration - config.time
    return Animated.timing(value, {
      toValue: config.toValue,
      duration: config.duration,
      delay: config.delay,
      easing: config.easing,
      isInteraction: config.isInteraction,
      useNativeDriver: config.useNativeDriver,
    })
  } else {
    return {
      stop() {},
      start (callback?: ({ finished: boolean }) => void) {
        if (!config.break) {
          value.setValue(config.toValue)
        }
        // eslint-disable-next-line standard/no-callback-literal
        callback && callback({ finished: true })
      }
    }
  }
}
