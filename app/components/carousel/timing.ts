import Reanimated, { EasingNode } from 'react-native-reanimated'

export interface TimingParams {
  clock?: Reanimated.Clock;
  from?: Reanimated.Adaptable<number>;
  to?: Reanimated.Adaptable<number>;
  duration?: Reanimated.Adaptable<number>;
  easing?: Reanimated.EasingFunction;
  onFinished: Reanimated.Node<any>[]
}

export const timing = (timingConfig: TimingParams) => {
  const { clock, easing, duration, from, to, onFinished } = {
    clock: new Reanimated.Clock(),
    easing: EasingNode.out(EasingNode.ease),
    duration: 250,
    from: new Reanimated.Value(0),
    to: new Reanimated.Value(0),
    onFinished: [],
    ...timingConfig,
  }

  const state = {
    finished: new Reanimated.Value(0),
    position: new Reanimated.Value(0),
    time: new Reanimated.Value(0),
    frameTime: new Reanimated.Value(0),
  }

  const config = {
    duration,
    easing,
    toValue: new Reanimated.Value(0),
    useNativeDriver: true,
  }

  return [
    Reanimated.cond(Reanimated.clockRunning(clock), 0, [
      Reanimated.set(state.finished, 0),
      Reanimated.set(state.time, 0),
      Reanimated.set(state.position, from),
      Reanimated.set(state.frameTime, 0),
      Reanimated.set(config.toValue, to),
      Reanimated.startClock(clock),
    ]),
    Reanimated.timing(clock, state, config),
    Reanimated.cond(state.finished, [Reanimated.stopClock(clock), ...onFinished]),
    state.position,
  ]
}
