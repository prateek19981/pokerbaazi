import * as React from 'react'
import { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import { CardDeal } from './components/card'
import CardsDealingProps from './animation-cards-dealing.props'
import { styles, userCoordenates } from './animation-cards-dealing.styles'
import { hash } from '@utils'

const cardCount = 4

export const AnimationCardsDealing: React.FunctionComponent<any> = memo(
  forwardRef((props, ref) => {
    const cardsDealtRefs = useRef([]).current
    const [userPositionId, setUserPositionId] = useState(0)
    const [userCards, setUserCards] = useState([])
    const [userOpenedCards, setOpenedUserCards] = useState([])

    const cardsArray = useMemo(() => {
      const result = []
      let cardShift = 0
      const isCurrentPlayer = userPositionId === 3
      for (let i = 0; i < userCards.length; i++) {
        cardShift += userCards[i] !== 'BK' ? 30 : 7
        result.push(
          <CardDeal
            key={`animation-${i}`}
            ref={ref => cardsDealtRefs.push(ref)}
            userPosition={userCoordenates(userPositionId)}
            cardShift={cardShift}
            cardFace={userCards[i]}
            userOpenedCards={userOpenedCards}
            isCurrentPlayer={isCurrentPlayer}
            delay={300 * i}
          />)
      }
      return result
    }, [userPositionId, userCards, userOpenedCards])

    const dealCards = (time, cards) => {
      setUserCards(cards.cards)
      setUserPositionId(cards.userPositionId)
      cardsDealtRefs.forEach((item) => {
        if (item) item.startCardsDealing(100, 5)
      })
    }

    const openCards = (time, userPositionId, cards) => {
      console.warn(cards)
      setOpenedUserCards(cards)
      cardsDealtRefs.forEach((item) => {
        if (item) item.startOpenCards(time, cards)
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
        openCards,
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
