import * as React from 'react'
import { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import { styles } from './card.styles'
import { IconCard } from '@components'

interface UserPosition {
  x: Animated.Value,
  y: Animated.Value
}

interface CardDealProps {
  position: UserPosition,
  open: Animated.Value,
  face: string,
  dealing: Animated.Value,
  active: Animated.Value,
  seatID: number,
  numberSeatCard: number,
  begin: number,
}

export const CardDeal: React.FunctionComponent<CardDealProps> = memo(
  forwardRef((props, ref) => {
    const {
      position,
      open,
      face,
      dealing,
      active,
      numberSeatCard,
      begin,
    } = props

    const isOpen = Animated.multiply(active, open)
    const move = Animated.multiply(active, dealing).interpolate({
      inputRange: [0, begin, 1],
      outputRange: [0, 0, 1],
    })
    const x = Animated.add(Animated.multiply(move, position.x), Animated.multiply(isOpen, numberSeatCard * 35))
    const y = Animated.add(Animated.multiply(move, position.y), Animated.multiply(isOpen, -10))
    const rotate = Animated.multiply(move, Animated.subtract(1, isOpen))

    const opacity = Animated.multiply(active, Animated.subtract(1, isOpen))

    const angle = rotate.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', (numberSeatCard % 2 === 0) ? '15deg' : '-15deg']
    })
    const scale = isOpen.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 0, 0],
    })
    const scaleOpen = isOpen.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0, 0, 1],
    })

    const transform = {
      transform: [
        { translateX: x },
        { translateY: y },
        { rotate: angle },
        { scale: scale },
      ],
      opacity: opacity
    }

    const transformOpenCards = {
      transform: [
        { translateX: x },
        { translateY: y },
        { rotate: angle },
        { scale: scaleOpen },
      ],
      opacity: open
    }
    return (
      <>
        <Animated.View style={[styles.Container, styles.CardSmall, transform]}>
          <IconCard style={styles.CardSmall} card={'BK'}/>
        </Animated.View>
        <Animated.View style={[styles.Container, transformOpenCards]}>
          <IconCard style={styles.CardBig} card={face || 'BK'}/>
        </Animated.View>
      </>
    )
  }),
)
