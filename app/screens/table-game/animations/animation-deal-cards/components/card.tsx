import * as React from 'react'
import { forwardRef, memo, useMemo } from 'react'
import { Animated } from 'react-native'
import { styles } from './card.styles'
import { IconCard } from '@components'
import { Device } from '@utils'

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
  cardsCount: number,
  center?: {
    x: number
    y: number
  }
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
      center = {
        x: -7.5 * Device.tableScale + Device.tableWidth / 2,
        y: -10 * Device.tableScale + Device.tableHeight / 2,
      },
    } = props

    const anim = useMemo(() => {
      const move = dealing.interpolate({
        inputRange: [0, begin, 1],
        outputRange: [0, 0, 1],
      })
      const moveEnd = move.interpolate({
        inputRange: [0, 0.9, 1],
        outputRange: [0, 0, 1],
      })

      const isOpen = Animated.multiply(active, Animated.multiply(moveEnd, open))
      const translateX = Animated.add(Animated.multiply(move, position.x), Animated.multiply(isOpen, numberSeatCard * 12.5))
      const translateY = Animated.add(Animated.multiply(move, position.y), Animated.multiply(isOpen, -10))
      const angle = Animated.multiply(move, Animated.subtract(1, isOpen))
      const opacity = Animated.multiply(active, Animated.subtract(1, isOpen))

      const deg = (numberSeatCard * 15)
      const rotate = angle.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', `${deg}deg`]
      })
      const scale = isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [1, 0, 0],
      })
      const scaleOpen = isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0, 0, 1],
      })

      return {
        center: {
          left: center.x,
          top: center.y,
        },
        small: {
          transform: [
            { translateX },
            { translateY },
            { translateY: +10 },
            { rotate },
            { translateY: -10 },
            { scale },
          ],
          opacity: opacity
        },
        big: {
          transform: [
            { translateX },
            { translateY },
            { rotate },
            { scale: scaleOpen },
          ],
          opacity: open
        }
      }
    }, [dealing, begin, active, open, position.x, position.y, numberSeatCard, center.x, center.y])

    return (
      <>
        <Animated.View style={[styles.Container, anim.center, styles.CardSmall, anim.small]}>
          <IconCard style={styles.CardSmall} card={'BK'}/>
        </Animated.View>
        <Animated.View style={[styles.Container, anim.center, anim.big]}>
          <IconCard style={styles.CardBig} card={face || 'BK'}/>
        </Animated.View>
      </>
    )
  }),
)
