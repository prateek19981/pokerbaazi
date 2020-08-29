import * as React from 'react'
import { forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import { CardDeal } from './components/card'
import CardsDealingProps from './animation-cards-dealing.props'
import { styles } from './animation-cards-dealing.styles'
import { hash } from '@utils'
import isNumber from 'lodash/isNumber'
import get from 'lodash/get'

const DEALING_DURATION = 1000

export interface UserPosition {
  x: number,
  y: number
}

export default interface AnimationCardsDealing {
  ref?: Ref<{
    dealCards: any
    openCards: any
    resetCards: any
  }>
  seatCount: number,
  cardCount: number,
  userPositions: UserPosition[],
}

export const AnimationCardsDealing: React.FunctionComponent<any> = memo(
  forwardRef((props, ref) => {
    const { current: dealing } = useRef<Animated.Value>(new Animated.Value(0))
    const { userPositions, seatCount, cardCount } = props

    const dealCards = (time, cards) => {
      console.log(time, cards)
    }
    const openCards = (time, userPositionId, cards) => {}
    const resetCards = () => { }

    useImperativeHandle(ref, () => ({ dealCards, openCards, resetCards }))

    return useMemo(
      () => Array(cardCount * seatCount).fill(0).map(
        (_, index) => {
          const seatID = index % seatCount
          const position = get(userPositions, seatID)

          return (<CardDeal
            userPosition={position}
            key={index}/>)
        }), [seatCount, cardCount])
  }),
)
