import Reanimated from 'react-native-reanimated'
import { State } from 'react-native-gesture-handler'

const { neq, eq, and, or } = Reanimated

export const isMoveEnd = (state) =>
  and(neq(state, State.ACTIVE), neq(state, State.BEGAN))

export const isEventStarted = (state) =>
  or(eq(state, State.ACTIVE), eq(state, State.BEGAN))

export const isEventEnd = (state) =>
  or(
    eq(state, State.END),
    eq(state, State.FAILED),
    eq(state, State.CANCELLED),
  )

export const isMoveBegan = (state, x) =>
  and(
    neq(x, 0),
    or(eq(state, State.BEGAN), eq(state, State.UNDETERMINED)),
  )

export * from 'react-native-gesture-handler'
