import * as React from 'react'
import { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, View } from 'react-native'
import { CardDeal } from './components/card'
import CardsDealingProps from './animation-cards-dealing.props'
import { styles, userCoordenates } from './animation-cards-dealing.styles'
import { hash } from '@utils'

const cardCount = 16

export const AnimationCardsDealing: React.FunctionComponent<any> = memo(
  forwardRef((props, ref) => {
    const cardsDealtRefs = useRef([]).current

    const cardsArray = useMemo(() => {
      const result = []
      for (let i = 0; i < cardCount; i++) {
        result.push(
          <CardDeal
            key={`animation-${i}`}
            ref={ref => cardsDealtRefs.push(ref)}
            userPosition={userCoordenates(i)}
            delay={300 * i}
          />)
      }
      return result
    }, [])

    const dealCards = (time, cards) => {
      cardsDealtRefs.forEach((item) => {
        if (item) item.startCardsDealing(100, 5)
      })
    }

    const resetCards = () => {
      cardsDealtRefs.forEach((item) => {
        if (item) item.resetCardsDealing()
      })
    }

    useImperativeHandle(ref, () => {
      return {
        dealCards,
        resetCards,
      }
    })

    return (
      <>
        {cardsArray}
      </>
    )
  }),
)
