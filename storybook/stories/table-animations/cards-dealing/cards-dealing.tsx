import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import CardsDealingProps from './cards-dealing.props'
import { styles } from './cards-dealing.styles'
import { hash } from '@utils'

const MIN_RANGE = 0
const MAX_RANGE = 1

const DEFAULT_PARTICLE_COUNT = 1

export const CardsDealing: React.FunctionComponent<CardsDealingProps> = memo(
  forwardRef((props, ref) => {
    const { position, userPosition, cardsCount = DEFAULT_PARTICLE_COUNT } = props

    const animation = useRef(new Animated.Value(MIN_RANGE)).current

    const renderCard = useMemo(() => {
      const particleDelay = 1
      const particleInterval = 1
      const particleAngle = Math.random() * Math.PI * 2
      const startX = 0
      const startY = 0
      const endX = userPosition.x
      const endY = userPosition.y

      const particlePosition = Animated.modulo(
        Animated.diffClamp(Animated.subtract(animation, particleDelay), MIN_RANGE, MAX_RANGE),
        particleInterval,
      )
      const particlePositionX = particlePosition.interpolate({
        inputRange: [0, particleInterval],
        outputRange: [startX, endX],
      })
      const particlePositionY = particlePosition.interpolate({
        inputRange: [0, particleInterval],
        outputRange: [startY, endY],
      })
      const transform = {
        transform: [{ translateX: particlePositionX }, { translateY: particlePositionY }],
      }

      return (<Animated.View style={[styles.cardDealingAvatar, transform]} />)
    }, [])

    useImperativeHandle(ref, () => ({
      startWinnerAnimation(amount, index) {
        // console.log('Calling startWinnerAnimation: ', amount, index)
        Animated.timing(animation, {
          toValue: MAX_RANGE,
          duration: 2000,
          useNativeDriver: true,
        }).start(({ finished }) => {
          animation.setValue(0)
          // console.log('Finished animation? ', finished)
        })
      },
    }))

    return (
      <Animated.View style={{ transform: position.getTranslateTransform() }}>
        {renderCard}
      </Animated.View>
    )
  }),
)
