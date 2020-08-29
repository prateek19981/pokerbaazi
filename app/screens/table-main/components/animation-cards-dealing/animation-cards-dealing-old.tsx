import * as React from 'react'
import { forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import { CardDeal } from './components/card'
import CardsDealingProps from './animation-cards-dealing.props'
import { styles } from './animation-cards-dealing.styles'
import { hash } from '@utils'
const cardCount = 4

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
  forwardRef(({ userPositions, seatCount, cardCount }, ref) => {
    const cardsDealtRefs = useRef([]).current
    const currentUser = 2
    const [dealingOpions, setDealingOptions] = useState({
      time: 0,
      usersCards: [],
    })

    const [openedCards, setOpenedCards] = useState({
      time: 0,
      userPositionId: 0,
      cards: [],
    })

    const cardsArray = useMemo(() => {
      const result = []
      let cardShift = 0
      dealingOpions.usersCards.forEach((item, index) => {
        const isCurrentPlayer = item.userPositionId === currentUser
        for (let i = 0; i < item.cards.length; i++) {
          cardShift += item.cards[i] !== 'BK' ? 30 : 7
          result.push(
            <CardDeal
              key={`animation-${i}-${index}`}
              ref={ref => cardsDealtRefs.push(ref)}
              userPosition={userPositions[item.userPositionId]}
              cardShift={cardShift}
              cardFace={item.cards[i]}
              userOpenedCards={openedCards.cards}
              isCurrentPlayer={isCurrentPlayer}
              delay={300 * i}
            />,
          )
        }
      })
      return result
    }, [dealingOpions, openedCards])

    useEffect(() => {
      cardsDealtRefs.forEach(item => {
        if (item) item.startCardsDealing(100, 5)
      })
    }, [dealingOpions])

    useEffect(() => {
      cardsDealtRefs.forEach(item => {
        if (item) item.startOpenCards(openedCards.time, openedCards.cards)
      })
    }, [openedCards])

    useImperativeHandle(ref, () => {
      return {
        dealCards(time, cards) {
          setDealingOptions({
            usersCards: [...dealingOpions.usersCards, ...cards],
            time,
          })
        },
        openCards(time, userPositionId, cards) {
          setOpenedCards({
            time,
            userPositionId,
            cards,
          })
        },
        resetCards() {
          cardsDealtRefs.forEach(item => {
            if (item) item.resetCardsDealing()
          })
        },
      }
    })

    return <>{cardsArray}</>
  }),
)
