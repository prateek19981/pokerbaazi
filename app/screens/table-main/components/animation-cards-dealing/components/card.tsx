import * as React from 'react'
import { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import { styles } from './card.styles'
import { IconCard } from '@components'
import { userCoordenates } from '../animation-cards-dealing.styles'

interface CardDealProps {
  ref?: Ref<{ startCardsDealing: any, resetCardsDealing: any }>
  userPosition?: { x: number, y: number }
  delay?: number
  cardShift?: number
  isCurrentPlayer?: boolean
  cardFace?: string
}

export const CardDeal: React.FunctionComponent<CardDealProps> = memo(
  forwardRef((props, ref) => {
    const { userPosition, cardFace, isCurrentPlayer, cardShift, delay } = props
    const animation = useRef(new Animated.Value(0)).current

    const renderCard = useMemo(() => {
      const startX = 0
      const startY = 0
      const endX = userPosition.x
      const endY = userPosition.y

      const cardPositionX = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [startX, endX + cardShift],
      })
      const scalePlayerCard = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 2],
      })
      const cardPositionY = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [startY, endY],
      })
      const angle = animation.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: ['0deg', '-7.5deg', '0deg']
      })

      const transform = {
        transform: [
          { translateX: cardPositionX },
          { translateY: cardPositionY },
          { rotate: angle },
          { scale: isCurrentPlayer ? scalePlayerCard : 1 },
        ],
      }

      if (isCurrentPlayer) {
        return (
          <Animated.View style={transform}>
            <IconCard style={{ height: 20, width: 15, position: 'absolute' }} card={cardFace}/>
          </Animated.View>
        )
      }
      return (<Animated.View style={[styles.CardDealingAvatar, transform]} />)
    }, [])

    useImperativeHandle(ref, () => ({
      startCardsDealing(amount, index) {
        Animated.timing(animation, {
          toValue: 1,
          duration: 800,
          delay,
          useNativeDriver: true,
        }).start(({ finished }) => {
          // animation.setValue(0)
        })
      },
      resetCardsDealing() {
        animation.setValue(0)
      }
    }))
    return (renderCard)
  }),
)
