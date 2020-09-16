import { Animated } from 'react-native'

interface TimingAnimationConfig {
    time: number,
    toValue: number;
    duration: number;
    delay?: number;
    isInteraction?: boolean;
    easing?: (value: number) => number;
    useNativeDriver?: boolean;
}

const isUndefined = val => val === undefined

export const timing = (
  value: Animated.Value,
  config: TimingAnimationConfig
) => {
  if (isUndefined(config.useNativeDriver)) {
    config.useNativeDriver = true
  }
  if (config.time < config.duration) {
    if (config.time > 0) {
      value.setValue(config.time / config.duration)
    }
    config.duration = config.time - config.duration
    return Animated.timing(value, config)
  } else {
    return {
      stop() {},
      start (callback?: ({ finished: boolean }) => void) {
        value.setValue(config.toValue)
        // eslint-disable-next-line standard/no-callback-literal
        callback && callback({ finished: true })
      }
    }
  }
}
