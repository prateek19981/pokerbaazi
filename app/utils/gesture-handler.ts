import Reanimated from 'react-native-reanimated'
import { State } from 'react-native-gesture-handler'

export const isMoveEnd = (state) =>
  Reanimated.and(Reanimated.neq(state, State.ACTIVE), Reanimated.neq(state, State.BEGAN))

export const isEventStarted = (state) =>
  Reanimated.or(Reanimated.eq(state, State.ACTIVE), Reanimated.eq(state, State.BEGAN))

export const isEventEnd = (state) =>
  Reanimated.or(
    Reanimated.eq(state, State.END),
    Reanimated.eq(state, State.FAILED),
    Reanimated.eq(state, State.CANCELLED),
  )

export const isMoveBegan = (state, x) =>
  Reanimated.and(
    Reanimated.neq(x, 0),
    Reanimated.or(Reanimated.eq(state, State.BEGAN), Reanimated.eq(state, State.UNDETERMINED)),
  )

export * from 'react-native-gesture-handler'
