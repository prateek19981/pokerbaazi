import { Animated } from 'react-native'

const {
  subtract,
  multiply,
  divide,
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

export const sin = (animatedValue) =>
  animatedValue.interpolate(withFunction((value) => Math.sin(Math.PI * value)))

export const cos = (animatedValue) =>
  animatedValue.interpolate(withFunction((value) => Math.cos(Math.PI * value)))

export const getY = (H, value) => multiply(H, sin(value))
export const getX = (H, value) => multiply(H, cos(value))

export const translateZ = (perspective, H) => divide(
  perspective,
  subtract(
    perspective,
    H
  ),
)

export const getTransXValue = (H, value) => subtract(
  H,
  getX(H, value)
)
