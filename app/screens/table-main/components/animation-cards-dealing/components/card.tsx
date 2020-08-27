import * as React from 'react'
import { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import { styles } from './card.styles'
import { IconCard } from '@components'

interface CardDealProps {
  ref?: Ref<{ startCardsDealing: any, startOpenCards: any, resetCardsDealing: any }>
  userPosition?: { x: number, y: number }
  delay?: number
  cardShift?: number
  cardScale?: number
  isCurrentPlayer?: boolean
  cardFace?: string
  userOpenedCards?: Array<string>
}

export const CardDeal: React.FunctionComponent<CardDealProps> = memo(
  forwardRef((props, ref) => {
    const { userPosition, cardFace, isCurrentPlayer, cardShift, cardScale, delay, userOpenedCards } = props
    const animationDeal = useRef(new Animated.Value(0)).current
    const animationOpen = useRef(new Animated.Value(0)).current

    const renderCard = useMemo(() => {
      const startX = 0
      const startY = 0
      const endX = userPosition.x
      const endY = userPosition.y

      const cardPositionX = animationDeal.interpolate({
        inputRange: [0, 1],
        outputRange: [startX, endX + cardShift],
      })
      const scalePlayerCard = animationDeal.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 2],
      })
      const cardPositionY = animationDeal.interpolate({
        inputRange: [0, 1],
        outputRange: [startY, endY],
      })
      const angle = animationDeal.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: ['0deg', '-7.5deg', '0deg']
      })

      const scaleBKCards = animationOpen.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 0],
      })

      const opacityBKCards = animationOpen.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 0]
      })

      const scaleOpenCards = animationOpen.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 2],
      })

      const transform = {
        transform: [
          { translateX: cardPositionX },
          { translateY: cardPositionY },
          { rotate: angle },
          { scale: isCurrentPlayer ? scalePlayerCard : scaleBKCards },
        ],
        opacity: opacityBKCards
      }

      const transformOpenCards = {
        transform: [
          { translateX: cardPositionX },
          { translateY: cardPositionY },
          { rotate: angle },
          { scale: scaleOpenCards },
        ],
        opacity: animationOpen
      }

      return (
        <>
          <Animated.View style={transform}>
            <IconCard style={styles.IconCard} card={cardFace}/>
          </Animated.View>
          <Animated.View style={transformOpenCards}>
            {
              userOpenedCards.map((face) => (<IconCard key={`icon-${face}`} style={styles.IconCard} card={face}/>))
            }
          </Animated.View>
        </>
      )
    }, [userOpenedCards])

    useImperativeHandle(ref, () => ({
      startCardsDealing() {
        Animated.timing(animationDeal, {
          toValue: 1,
          duration: 800,
          delay,
          useNativeDriver: true,
        }).start()
      },
      startOpenCards() {
        Animated.timing(animationOpen, {
          toValue: 1,
          duration: 800,
          delay: 400,
          useNativeDriver: true,
        }).start()
      },
      resetCardsDealing() {
        animationDeal.setValue(0)
        animationOpen.setValue(0)
      }
    }))
    return (renderCard)
  }),
)
