import * as React from 'react'
import { useCallback, useEffect, useRef, forwardRef } from 'react'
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

const isUndefined = (val) => val === undefined
const isNumber = (num) => typeof num === 'number'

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
  }, [])

  const clear = useCallback(name => {
    if (requests[name]) {
      cancelAnimationFrame(requests[name])
      requests[name] = null
    }

  }, [])

  const create = useCallback((name, cb) => {
    requests[name] = requestAnimationFrame(cb)
  }, [])

  return {
    clear,
    create,
  }
}

export function createAnimatedComponentFrowardingRef<P, S>(Component: React.ComponentClass<P, S>) {
  return forwardRef<React.Component<P, S>, P>((props, ref) => {
    class Wrapper extends React.Component<P, S> {
      render() {
        return <Component {...this.props} ref={ref} />
      }
    }

    const AnimatedWrapper = Animated.createAnimatedComponent(Wrapper)
    // @ts-ignore
    return <AnimatedWrapper {...props} />

  })
}

export const useAnimatedValue = (initialValue): Animated.Value => {
  const ref = useRef(null)
  if (ref.current === null) {
    ref.current = new Animated.Value(initialValue)
  }
  return ref.current
}
