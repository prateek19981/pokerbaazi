import React, { forwardRef } from 'react'
import { Animated } from 'react-native'

const { subtract, multiply, divide, add, modulo } = Animated

export const sin = (angle, H = 1) => {
  const normalisedAngleFactor = modulo(angle, 2 * Math.PI)
  const factor = subtract(1, multiply(2 / Math.PI, subtract(normalisedAngleFactor, modulo(normalisedAngleFactor, Math.PI))))

  const normalisedAngleApproximation = modulo(angle, Math.PI)
  const approximateValue = multiply(multiply(normalisedAngleApproximation, subtract(Math.PI, normalisedAngleApproximation)), (4 * H) / (Math.PI * Math.PI))
  return multiply(approximateValue, factor)
}

export const cos = (angle, H = 1) => sin(add(angle, Math.PI / 2), H)

export const translateZ = (perspective, H) => divide(perspective, subtract(perspective, H))
export const getTransXValue = (H, value) => subtract(H, cos(value, H))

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

export function createAnimatedComponentForwardingRef<P, S>(Component: React.ComponentClass<P, S>) {
  return forwardRef<React.Component<P, S>, P>((props, ref) => {
    class Wrapper extends React.Component<P, S> {
      render() {
        return <Component {...this.props} ref={ref} />
      }
    }

    const AnimatedWrapper = Animated.createAnimatedComponent(Wrapper)
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    return <AnimatedWrapper {...props} />

  })
}
