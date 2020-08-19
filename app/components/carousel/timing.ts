import Animated, { Easing } from 'react-native-reanimated'

const {
  set,
  cond,
  multiply,
  startClock,
  stopClock,
  clockRunning,
  Value,
  proc,
  block,
  Clock,
  debug,
  or,
  eq,
  timing: reTiming,
} = Animated

export interface TimingParams {
  clock?: Animated.Clock;
  from?: Animated.Adaptable<number>;
  to?: Animated.Adaptable<number>;
  duration?: Animated.Adaptable<number>;
  easing?: Animated.EasingFunction;
  onFinished: Animated.Node<any>[]
}

export const timing = (timingConfig: TimingParams) => {
  const { clock, easing, duration, from, to, onFinished } = {
    clock: new Clock(),
    easing: Easing.out(Easing.ease),
    duration: 250,
    from: new Value(0),
    to: new Value(0),
    onFinished: [],
    ...timingConfig,
  }

  const state = {
    finished: new Value(0),
    position: new Value(0),
    time: new Value(0),
    frameTime: new Value(0),
  }

  const config = {
    duration,
    easing,
    toValue: new Value(0),
    useNativeDriver: true,
  }

  return [
    cond(clockRunning(clock), 0, [
      set(state.finished, 0),
      set(state.time, 0),
      set(state.position, from),
      set(state.frameTime, 0),
      set(config.toValue, to),
      startClock(clock),
    ]),
    reTiming(clock, state, config),
    cond(state.finished, [stopClock(clock), ...onFinished]),
    state.position,
  ]
}
