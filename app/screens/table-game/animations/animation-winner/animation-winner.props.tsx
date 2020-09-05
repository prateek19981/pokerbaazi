import { Ref } from 'react'

export default interface AnimationWinnerProps {
  ref?: Ref<{ start: any, reset: any }>
  particleCount?: number,
  points: any,
}
