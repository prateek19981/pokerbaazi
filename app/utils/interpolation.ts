import { Animated, Easing } from 'react-native'
import isNumber from 'lodash/isNumber'

const findRange = (input: number, inputRange: ReadonlyArray<number>) => {
  let i
  for (i = 1; i < inputRange.length - 1; ++i) if (inputRange[i] >= input) break
  return i - 1
}

const checkInfiniteRange = (name: string, arr: ReadonlyArray<number>) => {
  if (arr.length === 2 && (arr[0] === -Infinity || arr[0] === Infinity) && (arr[1] === Infinity || arr[1] === -Infinity)) console.error(name + 'cannot be [' + arr + ']')
}

const checkValidInputRange = (arr: ReadonlyArray <number>) => {
  if (arr.length < 2)console.error('inputRange must have at least 2 elements')
  for (let i = 1; i < arr.length; ++i) {
    if (arr[i] < arr[i - 1]) console.error('inputRange must be monotonically non-decreasing : [' + arr + ']')
  }
}
const interpolate = (
  input: number,
  inputMin: number,
  inputMax: number,
  outputMin: number,
  outputMax: number,
  easing: (input: number) => number = Easing.linear,
  extrapolateLeft: Animated.ExtrapolateType = 'clamp',
  extrapolateRight: Animated.ExtrapolateType = 'clamp',
) => {
  let result = input

  // Extrapolate
  if ((result < inputMin) && (extrapolateLeft !== 'extend')) {
    if (extrapolateLeft === 'identity') return result
    else if (extrapolateLeft === 'clamp') result = inputMin
  }

  if ((result > inputMax) && (extrapolateRight !== 'extend')) {
    if (extrapolateRight === 'identity') return result
    else if (extrapolateRight === 'clamp') result = inputMax
  }

  if (outputMin === outputMax) return outputMin

  if (inputMin === inputMax) {
    if (input <= inputMin) return outputMin
    else return outputMax
  }

  // Input Range
  if (inputMin === -Infinity) result = -result
  else if (inputMax === Infinity) result = result - inputMin
  else result = (result - inputMin) / (inputMax - inputMin)

  // Easing
  result = easing(result)

  // Output Range
  if (outputMin === -Infinity) result = -result
  else if (outputMax === Infinity) result = result + outputMin
  else result = result * (outputMax - outputMin) + outputMin

  return result
}

export const numberInterpolation = (config: {
  inputRange: ReadonlyArray<number>,
  outputRange: ReadonlyArray<number>,
  easing?: (input: number) => number,
  extrapolate?: Animated.ExtrapolateType,
  extrapolateLeft?: Animated.ExtrapolateType,
  extrapolateRight?: Animated.ExtrapolateType,
}) => {

  const outputRange: ReadonlyArray<number> = (config.outputRange)
  checkInfiniteRange('outputRange', outputRange)

  const inputRange = config.inputRange
  checkInfiniteRange('inputRange', inputRange)
  checkValidInputRange(inputRange)

  if (inputRange.length !== outputRange.length)
    console.error('inputRange (' + inputRange.length + ') and outputRange (' + outputRange.length + ') must have the same length')

  let extrapolateLeft: Animated.ExtrapolateType = 'extend'
  if (config.extrapolateLeft !== undefined) {
    extrapolateLeft = config.extrapolateLeft
  } else if (config.extrapolate !== undefined) {
    extrapolateLeft = config.extrapolate
  }

  let extrapolateRight: Animated.ExtrapolateType = 'extend'
  if (config.extrapolateRight !== undefined) {
    extrapolateRight = config.extrapolateRight
  } else if (config.extrapolate !== undefined) {
    extrapolateRight = config.extrapolate
  }

  return input => {
    if (isNumber(input)) {
      const range = findRange(input, inputRange)
      return interpolate(
        input,
        inputRange[range],
        inputRange[range + 1],
        outputRange[range],
        outputRange[range + 1],
        config.easing,
        extrapolateLeft,
        extrapolateRight,
      )
    } else {
      console.error('Cannot interpolation an input which is not a number')
      return null
    }
  }
}

// console.log(numberInterpolation({ inputRange: [0, 1], outputRange: [0, 0], extrapolate: 'clamp' })(0.2))
