import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import CardsDealingProps from './cards-dealing.props'
import { styles } from './cards-dealing.styles'
import { hash } from '@utils'

export const CardsDealing: React.FunctionComponent<CardsDealingProps> = memo(
  forwardRef((props, ref) => {
    const { position, userPosition, delay } = props

    const animation = useRef(new Animated.Value(0)).current

    const renderCard = useMemo(() => {
      const cardAngle = Math.random() * Math.PI * 2
      const startX = 0
      const startY = 0
      const endX = userPosition.x
      const endY = userPosition.y

      const cardPositionX = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [startX, endX],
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
        transform: [{ translateX: cardPositionX }, { translateY: cardPositionY }, { rotate: angle }],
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

    return (
      <Animated.View style={{ transform: position.getTranslateTransform() }}>
        {renderCard}
      </Animated.View>
    )
  }),
)
