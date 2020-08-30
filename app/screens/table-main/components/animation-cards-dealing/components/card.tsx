import * as React from 'react'
import { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import { styles } from './card.styles'
import { IconCard } from '@components'

interface CardDealProps {
  ref?: Ref<{ startCardsDealing: any, startOpenCards: any, resetCardsDealing: any }>
  position?: any,
  open: any,
  face: any,
  angle: any,
  opacity: any,
  scaleOpen: any,
  scale: any,
}

export const CardDeal: React.FunctionComponent<CardDealProps> = memo(
  forwardRef((props, ref) => {
    const {
      position,
      open,
      face,
      angle,
      opacity,
      scale,
      scaleOpen
    } = props

    const transform = {
      transform: [
        { translateX: position.x },
        { translateY: position.y },
        { rotate: angle },
        { scale: scale },
      ],
      opacity: opacity
    }

    const transformOpenCards = {
      transform: [
        { translateX: position.x },
        { translateY: position.y },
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
