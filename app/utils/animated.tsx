import * as React from 'react'
import { useCallback, useEffect, useRef } from 'react'
import { Animated } from 'react-native'

const {
  subtract,
  multiply,
  divide,
  add,
  modulo,
} = Animated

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

const isUndefined = (val) => val === undefined
const isNumber = (num) => typeof num === 'number'
