import React, { forwardRef, useRef, ComponentClass, useImperativeHandle, Ref } from 'react'
import Animated, { SharedValue, useAnimatedStyle, useSharedValue, interpolate, Extrapolate } from 'react-native-reanimated'

import { cards, ALL_DECKS, ALL_CARDS, DeckType, CardType } from './block-deal-card.assets'
import { styles, CARD_HEIGHT, CARD_WIDTH, DEAL_CARD_OFFSET_HORIZONTAL } from './block-deal-cards.styles'
// import { Device } from '@utils'
import { CustomFastImage, CustomFastImageProps } from '../../../../../components/custom-fast-image'
import { StaticPoint } from '../../import/use-game-points'

export interface BlockDealCardRef {
  getCard: () => CardType
  setCard: (card: CardType) => void
  getDeck: () => DeckType
  setDeck: (backDeck: DeckType, frontDeck?: DeckType) => void
  setPosition: (point: StaticPoint) => void
}

export interface BlockDealCardProps {
  ref?: Ref<BlockDealCardRef>
  seatId: number
  cardIndex: number
  numberOfCards: number
  numberOfSeats: number
  position?: StaticPoint
  dealing: SharedValue<number>
  opening: SharedValue<number>
  openingSelf: SharedValue<number>
  seatOpen: SharedValue<number>
  seatBlackout: SharedValue<number>
  isUserCurrent: SharedValue<number>
}

export { ALL_DECKS, ALL_CARDS, DeckType, CardType, CARD_HEIGHT, CARD_WIDTH }

const AnimatedImage = Animated.createAnimatedComponent(CustomFastImage as ComponentClass<CustomFastImageProps, unknown>)

export const BlockDealCard: React.FunctionComponent<BlockDealCardProps> = forwardRef((props, ref) => {
  const {
    seatId,
    cardIndex,
    numberOfCards,
    numberOfSeats,
    dealing,
    opening,
    seatOpen,
    seatBlackout,
    openingSelf,
    isUserCurrent,
    position = { x: 0, y: 0 },
  } = props

  const cardValueRef = useRef<CardType>('CB')
  const deckValueRef = useRef<DeckType>('classic')
  const cardImageRef = useRef<any>(null)

  const positionX = useSharedValue(position.x)
  const positionY = useSharedValue(position.y)

  const cardImageSource = cards[deckValueRef.current][cardValueRef.current]

  const dealRotate = 15
  const dealAlpha = (dealRotate * (numberOfCards - 1)) / 2
  const dealAngle = cardIndex * dealRotate - dealAlpha

  const offsetMove = 0.5
  const lengthOfRounds = 0.5
  const impositionOfRounds = lengthOfRounds * 0.80 // %
  const fromOfRounds = (lengthOfRounds - impositionOfRounds) * cardIndex
  const speed = (lengthOfRounds + impositionOfRounds) / numberOfSeats
  const impositionOfCard = speed * 0.5 // %
  const from = fromOfRounds + (seatId * (speed - impositionOfCard))
  const to = from + speed + impositionOfCard

  const containerStyle = useAnimatedStyle(() => {

    const open = (isUserCurrent.value ? openingSelf.value : opening.value) * seatOpen.value
    const move = interpolate(dealing.value, [from, to > 1 ? 1 : to], [offsetMove, 1], Extrapolate.CLAMP)
    const scale = interpolate(open, [0, 0.5, 1], [0.4, 0, isUserCurrent.value ? 1.15 : 1], Extrapolate.CLAMP)
    const rotate = (open <= 0.5 ? dealAngle : 0)
    const opacity = interpolate(move, [offsetMove, 1], [0, 1], Extrapolate.CLAMP) * interpolate(open, [0, 0.5, 1], [1, 0, 1], Extrapolate.CLAMP)
    const offsetPointCard = interpolate(open, [0.5, 1], [0, (cardIndex * DEAL_CARD_OFFSET_HORIZONTAL)], Extrapolate.CLAMP)
    const angleOffset = (CARD_HEIGHT / 2) * scale
    const badgeY = 25 - (CARD_HEIGHT * scale) / 2

    const translateY = -1 * positionY.value * (1 - move) + (open * badgeY)
    const translateX = -1 * positionX.value * (1 - move) + offsetPointCard

    return {
      opacity,
      transform: [
        { translateY },
        { translateX },
        { translateY: +angleOffset },
        { rotate: `${rotate}deg` },
        { translateY: -angleOffset },
        { scale }
      ]
    }
  })

  const cardStyle = useAnimatedStyle(() => {
    return { opacity: interpolate(seatBlackout.value, [0, 1], [1, 0.35]) }
  })

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    setPosition(point: StaticPoint) {
      positionX.value = point.x
      positionY.value = point.y
    },

    getCard: () => {
      return cardValueRef.current
    },

    setCard: (value = 'CB') => {
      if (!cardImageRef.current) {
        return
      }
      if (cardImageRef.current && (value !== cardValueRef.current)) {
        if (!cards[deckValueRef.current] || !cards[deckValueRef.current][value]) {
          return
        }
        cardValueRef.current = value
        cardImageRef.current?.setNativeProps({ source: cards[deckValueRef.current][cardValueRef.current] })
      }
    },

    getDeck: () => {
      return deckValueRef.current
    },

    setDeck: (value: DeckType) => {
      if (cardImageRef.current && value !== deckValueRef.current) {
        deckValueRef.current = value
        cardImageRef.current?.setNativeProps({ source: cards[deckValueRef.current][cardValueRef.current] })
      }
    },

  }))

  return (
    <Animated.View style={[styles.Container, styles.Blackout, styles.Shadow, containerStyle]}>
      <AnimatedImage style={[styles.Card, cardStyle]} resizeMode={'stretch'} ref={cardImageRef} source={cardImageSource} />
    </Animated.View>
  )
})
