import React, { forwardRef, useRef, ComponentClass, useImperativeHandle, Ref, useCallback } from 'react'
import { Platform, TextInput, Pressable } from 'react-native'
import Animated, { SharedValue, useSharedValue, useAnimatedStyle, useAnimatedProps, interpolate, Extrapolate, Easing } from 'react-native-reanimated'
import { StaticPoint, AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { styles, PERCENTAGE_WIDTH, CARD_WIDTH, CARD_HEIGHT, DEAL_CARD_PLAYER_OFFSET_HORIZONTAL, DEAL_CARD_OFFSET_HORIZONTAL, DEAL_CARD_SCALE, DEAL_CARD_SCALE_OPEN, DEAL_CARD_PLAYER_CURRENT_OFFSET_HORIZONTAL, DEAL_CARD_SCALE_OPEN_USER_CURRENT } from './block-deal-cards.styles'
import { Device } from '@utils'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { animateTiming } from '../common/common'
import { cards, SHOW_CARD_ICON, ALL_DECKS, ALL_CARDS, DeckType, CardType } from './block-deal-cards.assets'
import { CustomFastImage, CustomFastImageProps } from '../../../../../components/custom-fast-image'
import { colors } from '@theme'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../../models/poker-tables/poker-table-view-new'

export { ALL_DECKS, ALL_CARDS, DeckType, CardType, CARD_HEIGHT, CARD_WIDTH }

const AnimatedImage = Animated.createAnimatedComponent(CustomFastImage as ComponentClass<CustomFastImageProps, unknown>)
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)
const AnimatedPress = Animated.createAnimatedComponent(Pressable)

export interface BlockHandStrengthVars {
  visibilityProgress: SharedValue<number>,
}

export interface BlockHandStrengthRef {
  reset: (animate?: boolean) => Promise<void>
  show: (text: string, isUserCurrent: boolean, maxWinPercent?: boolean, animate?: boolean) => Promise<void>
  hide: (animate?: boolean) => Promise<void>
}

export interface BlockHandStrengthProps {
  ref?: Ref<BlockHandStrengthRef>
  duration: DURATION_TYPE
  point: AnimatedPoint,
  numberOfCards: number
  visibility?: boolean
}

export const BlockHandStrength: React.FunctionComponent<BlockHandStrengthProps> = forwardRef((props, ref) => {
  const { duration: DURATION, point, numberOfCards, visibility = false } = props

  const visibilityProgress = useSharedValue(visibility ? 1 : 0)
  const positionX = useSharedValue(0)
  const percentageValue = useSharedValue('0')
  const percentageColor = useSharedValue<string>(colors.palette.red121)

  const percentageStyle = useAnimatedStyle(() => {
    return Platform.OS === 'ios' ? {
      transform: [{ translateX: positionX.value }],
      opacity: visibilityProgress.value,
      backgroundColor: percentageColor.value,
    } : {
      translateX: positionX.value,
      opacity: visibilityProgress.value,
      backgroundColor: percentageColor.value,
    }
  })

  const percentageProps = useAnimatedProps(() => {
    return {
      text: `${percentageValue.value}`
    } as any
  }, [])

  useImperativeHandle(ref, () => ({
    reset: async (animate = true) => {
      await animateTiming(visibilityProgress, 0, animate && { duration: DURATION.RESET })
    },

    show: async (text: string, isUserCurrent = false, maxWinPercent = false, animate = true) => {
      const coords = getPointCoordinates(
        point.params.value,
        point.points.seatShiftActual,
        point.points.seatShiftTarget,
        point.points.seatShiftTimeline,
        point.points.spreadingTimeline,
      )

      positionX.value = (coords.translateX <= 0
        ? (numberOfCards * DEAL_CARD_OFFSET_HORIZONTAL) + (PERCENTAGE_WIDTH / 2)
        : (PERCENTAGE_WIDTH * -1) + (2.5 * Device.tableScale)) + (2.5 * Device.tableScale * (isUserCurrent ? 1 : 0))

      percentageValue.value = text
      percentageColor.value = maxWinPercent ? colors.palette.green09 : colors.palette.red121

      if (visibilityProgress.value === 1) return
      await animateTiming(visibilityProgress, 1, animate && { duration: DURATION.PERCENTAGE_SHOW })

    },

    hide: async (animate = true) => {
      await animateTiming(visibilityProgress, 0, animate && { duration: DURATION.PERCENTAGE_HIDE })
    }
  }))

  return (
    <AnimatedTextInput
      editable={false}
      underlineColorAndroid={null}
      key={'player-percentage'}
      animatedProps={percentageProps}
      style={[styles.Percentage, percentageStyle]}
      pointerEvents={'none'}
    />
  )
})

export interface BlockDealCardRef {
  getCard: () => CardType
  setCard: (card: CardType) => void
  getDeck: () => DeckType
  setShowCardIcon: (value: number) => void
  setDeck: (backDeck: DeckType, frontDeck?: DeckType) => void
  setPosition: (point: StaticPoint) => void
  setBezzel: (value: number) => void
}

export interface BlockDealCardProps {
  ref?: Ref<BlockDealCardRef>
  seatId: number
  cardId: number
  cardIndex: number
  numberOfCards: number
  numberOfSeats: number
  position?: StaticPoint
  dealing: SharedValue<number>
  seatOpen: SharedValue<number>
  seatBlackout: SharedValue<number>
  isUserCurrent: SharedValue<number>
  showCardDetails: any,
  showBezel?: boolean
  onPress?: (seatId: number, showCardDetails: any) => Promise<boolean>,
}

const formatCardNo = (index) => `showCardNo${index + 1}`

export const BlockDealCard: React.FunctionComponent<BlockDealCardProps> = forwardRef((props, ref) => {
  const {
    seatId,
    cardIndex,
    numberOfCards,
    numberOfSeats,
    showCardDetails,
    dealing,
    seatOpen,
    seatBlackout,
    isUserCurrent,
    showBezel,
    position = { x: 0, y: 0 },
    onPress,
  } = props

  const cardValueRef = useRef<CardType>('CB')
  const deckValueRef = useRef<DeckType>('classic')
  const cardFrontRef = useRef<any>(null)
  const cardBeckRef = useRef<any>(null)
  const showCardSelected = useRef(false)

  const positionX = useSharedValue(position.x)
  const positionY = useSharedValue(position.y)
  const showCardIconVisible = useSharedValue(0)
  const showCardBezzel = useSharedValue(0)

  const cardImageSource = cards[deckValueRef.current]['CB']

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

    const open = seatOpen.value
    const move = interpolate(dealing.value, [from, to > 1 ? 1 : to], [offsetMove, 1], Extrapolate.CLAMP)
    const opacity = interpolate(move, [offsetMove, 1], [0, 1], Extrapolate.CLAMP) * interpolate(open, [0, 0.1, 0.2], [1, 0, 1], Extrapolate.CLAMP)
    const offsetPointCard = interpolate(open, [0.1, 0.2], [0, (cardIndex * DEAL_CARD_OFFSET_HORIZONTAL)], Extrapolate.CLAMP)
    const translateY = -1 * positionY.value * (1 - move) // + (open * badgeY)
    const translateX = -1 * positionX.value * (1 - move) + offsetPointCard

    return Platform.OS === 'ios' ? {
      opacity,
      transform: [
        { translateX },
        { translateY },
      ]
    } : {
      opacity,
      translateX,
      translateY,
    }

  })

  const backgroundStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: seatBlackout.value ? colors.palette.black00 : 'transparent'
    }
  })

  const cardFrontStyle = useAnimatedStyle(() => {
    const open = seatOpen.value
    const scale = interpolate(open, [0, 0.1, 0.2], [DEAL_CARD_SCALE, 0, isUserCurrent.value ? DEAL_CARD_SCALE_OPEN_USER_CURRENT : DEAL_CARD_SCALE_OPEN], Extrapolate.CLAMP)
    const rotate = (open <= 0.1 ? dealAngle : 0)
    const angleOffset = (CARD_HEIGHT / 2) * scale
    const rotateY = interpolate(seatOpen.value, [0, 0.25, 1], [180, 180, 360], Extrapolate.CLAMP)
    return {
      opacity: interpolate(seatBlackout.value, [0, 1], [1, 0.35]),
      transform: [
        { perspective: 1000 },
        { rotateY: `${rotateY}deg` },
        { translateY: +angleOffset },
        { rotate: `${rotate}deg` },
        { translateY: -angleOffset },
        { scale },
      ],
    }
  })

  const cardBackStyle = useAnimatedStyle(() => {
    const open = seatOpen.value
    const scale = interpolate(open, [0, 0.1, 0.2], [DEAL_CARD_SCALE, 0, isUserCurrent.value ? DEAL_CARD_SCALE_OPEN_USER_CURRENT : DEAL_CARD_SCALE_OPEN], Extrapolate.CLAMP)
    const rotate = (open <= 0.1 ? dealAngle : 0)
    const angleOffset = (CARD_HEIGHT / 2) * scale
    const rotateY = interpolate(seatOpen.value, [0, 0.25, 1], [0, 0, 180], Extrapolate.CLAMP)
    return {
      opacity: interpolate(seatBlackout.value, [0, 1], [1, 0.35]),
      transform: [
        { perspective: 1000 },
        { rotateY: `${rotateY}deg` },
        { translateY: +angleOffset },
        { rotate: `${rotate}deg` },
        { translateY: -angleOffset },
        { scale },
      ],
    }
  })

  const ShowCardIconStyle = useAnimatedStyle(() => {
    return { opacity: showCardIconVisible.value }
  })

  const BezelStyle = useAnimatedStyle(() => {
    return { opacity: showCardBezzel.value }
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

    setShowCardIcon: (value = 1) => {
      showCardIconVisible.value = value
      showCardSelected.current = !!value
    },

    setCard: (value = 'CB') => {
      if (!cardFrontRef.current) {
        return
      }
      if (cardFrontRef.current && (value !== cardValueRef.current)) {
        if (!cards[deckValueRef.current] || !cards[deckValueRef.current][value]) {
          return
        }
        cardValueRef.current = value
        cardFrontRef.current?.setNativeProps({ source: cards[deckValueRef.current][cardValueRef.current] })
      }
    },

    getDeck: () => {
      return deckValueRef.current
    },

    setDeck: (value: DeckType) => {
      if (cardBeckRef.current && value !== deckValueRef.current) {
        deckValueRef.current = value
        cardFrontRef.current?.setNativeProps({ source: cards[deckValueRef.current][cardValueRef.current] })
        cardBeckRef.current?.setNativeProps({ source: cards[deckValueRef.current]['CB'] })
      }
    },

    setBezzel: (value) => {
      showBezel && animateTiming(showCardBezzel, value ? 1 : 0, { duration: 500, easing: Easing.linear })
    }

  }))

  const onHandlerPress = useCallback(async () => {
    showCardSelected.current = !showCardSelected.current
    showCardDetails.current[formatCardNo(cardIndex)] = showCardSelected.current ? 1 : 0
    const isCurrentUserCard = await onPress(seatId, showCardDetails.current)
    if (isCurrentUserCard) {
      await animateTiming(showCardIconVisible, showCardSelected.current ? 1 : 0, { duration: 100, easing: Easing.bounce })
    }
  }, [])

  return (
    <AnimatedPress style={[styles.Container, styles.Shadow, backgroundStyle, containerStyle]} onPress={onHandlerPress}>
      <Animated.View style={[styles.Card, cardFrontStyle]}>
        <CustomFastImage style={styles.Card} resizeMode={'stretch'} ref={cardFrontRef} source={cardImageSource} />
        {showBezel && <Animated.View style={[styles.BorderStyle, styles.Bezel, BezelStyle]} />}
      </Animated.View>
      <Animated.View style={[styles.Card, cardBackStyle]}>
        <CustomFastImage style={styles.Card} resizeMode={'stretch'} ref={ cardBeckRef} source={cardImageSource} />
      </Animated.View>
      <AnimatedImage source={SHOW_CARD_ICON} style={[styles.ShowCardIcon, ShowCardIconStyle]}/>
    </AnimatedPress>
  )
})

export interface BlockDealCardsRef {
  dealCards: (animate: boolean, userSeats: any, userCurrentSeatId: number, backDeckType: DeckType, onFinished?: () => void) => Promise<void>
  openCards: (animate: boolean, userSeats: any, userCurrentSeatId: number, frontDeckType: DeckType, onFinished?: () => void) => Promise<void>
  dimCards: (animate: boolean, seatId: number) => Promise<void>
  updateCards: (frontDeckType: DeckType, backDeckType: DeckType) => void
  reset: (animate: boolean) => Promise<void>
  removeCards: (animate: boolean, seatId: number) => Promise<void>
  showPercentage: (animate: boolean, seatId, text, maxWinPercent) => Promise<void>,
  hidePercentage: () => Promise<void>,
  bump: (animate: boolean, seatId: any) => Promise<void>
}

export interface BlockDealCardsProps {
  ref?: Ref<BlockDealCardsRef>
  duration: DURATION_TYPE
  points: PlayerPoints
  table: PokerTableView | PokerTableViewNew
  onCardPress?: (seatId: number, showCardDetails: any) => Promise<boolean>,
}

export const BlockDealCards: React.FunctionComponent<BlockDealCardsProps> = forwardRef((
  props: BlockDealCardsProps,
  ref: React.RefObject<BlockDealCardsRef>) => {

  const { points, onCardPress, duration: DURATION, table } = props

  const cardRefs = useRef<BlockDealCardRef[]>([])
  const handStrengthRefs = useRef<BlockHandStrengthRef[]>([])
  const showCardDetails = useRef({})

  const showCardDetailsValue = useRef(false)

  const PLAYER_WIDTH = 62 * Device.tableScale
  const tableWidth = 140 * Device.tableScale

  const isCenterOrEdge = points.numberOfCards < 4
  const offsetPointLeft = isCenterOrEdge
    ? -(DEAL_CARD_OFFSET_HORIZONTAL * (points.numberOfCards - 1)) / 2
    : -((PLAYER_WIDTH / 2) - DEAL_CARD_OFFSET_HORIZONTAL)

  const offsetPointRight = isCenterOrEdge
    ? -(DEAL_CARD_OFFSET_HORIZONTAL * (points.numberOfCards - 1)) / 2
    : (PLAYER_WIDTH / 2) - (DEAL_CARD_OFFSET_HORIZONTAL * (points.numberOfCards))

  const dealing = useSharedValue(0)

  const seatValues = points.seats.map((point) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const open = useSharedValue(0)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const visible = useSharedValue(0)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const blackout = useSharedValue(0)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const isUserCurrent = useSharedValue(0)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const scaleProgress = useSharedValue(0)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const style = useAnimatedStyle(() => {

      const coords = getPointCoordinates(
        point.params.value,
        point.points.seatShiftActual,
        point.points.seatShiftTarget,
        point.points.seatShiftTimeline,
        point.points.spreadingTimeline,
      )

      const offsetPointCards = interpolate(
        open.value,
        [0, 0.2],
        [
          DEAL_CARD_PLAYER_OFFSET_HORIZONTAL,
          interpolate(coords.translateX, [-tableWidth, 0, tableWidth], [offsetPointLeft, DEAL_CARD_OFFSET_HORIZONTAL, offsetPointRight])
        ], Extrapolate.CLAMP
      )

      const scale = interpolate(scaleProgress.value, [0, 0.25, 1], [1, 1.35, 1])
      const translateX = offsetPointCards + (open.value * isUserCurrent.value * DEAL_CARD_PLAYER_CURRENT_OFFSET_HORIZONTAL)

      return Platform.OS === 'ios' ? {
        opacity: visible.value,
        transform: [
          { translateY: coords.translateY },
          { translateX: coords.translateX },
          { translateX: translateX * scale },
          { scale }
        ]
      } : {
        opacity: visible.value,
        translateY: coords.translateY,
        translateX: coords.translateX + translateX * scale,
        scaleX: scale,
        scaleY: scale,
      }

    })

    return { open, visible, blackout, isUserCurrent, scaleProgress, style }
  })

  const isLock = useRef<boolean>(false)
  const queueRef = useRef<((value: unknown) => void)[]>([])
  const isWait = () => isLock.current ? new Promise((resolve) => queueRef.current.push(resolve)) : Promise.resolve()

  useImperativeHandle(ref, () => ({

    dealCards: async (animate, userSeats = [], userCurrentSeatId, backDeckType: DeckType, onFinished) => {
      await isWait()

      showCardDetailsValue.current = false
      // console.log('  dealCards/userSeats: ', userSeats, userCurrentSeatId)

      const seatIds = userSeats.map((seat: any) => seat.seatId).sort()

      // console.log('  dealCards/seatIds: ', seatIds)

      if (!seatIds.length) return null

      dealing.value = 0
      seatValues.forEach((seat) => {
        seat.open.value = 0
        seat.visible.value = 0
        seat.blackout.value = 0
        seat.isUserCurrent.value = 0
      })

      const duration = DURATION.DEAL_CARDS_DEALING * (seatIds.length + points.numberOfCards)

      seatIds.forEach(seatId => {
        const seat = seatValues[seatId]

        if (!seat) return

        seat.visible.value = 1

        if (userCurrentSeatId === seatId) {
          seat.isUserCurrent.value = 1
        }

        Array(points.numberOfCards).fill(0).forEach((v, cardIndex) => {
          const cardId = seatId + cardIndex * points.numberOfSeats
          const cardRef = cardRefs.current[cardId]
          const point = points.seats[seatId]

          const coords = getPointCoordinates(
            point.params.value,
            points.seatShiftActual,
            points.seatShiftTarget,
            points.seatShiftTimeline,
            points.spreadingTimeline,
          )

          cardRef.setCard('CB')
          cardRef.setDeck(backDeckType)
          cardRef.setPosition({ y: coords.translateY, x: coords.translateX })
        })
      })

      const end = () => onFinished && onFinished()

      if (animate) {
        await animateTiming(dealing, 1, { duration, easing: Easing.linear }, end)
      } else {
        dealing.value = 1
        end()
      }

    },

    openCards: async (animate = true, userSeats = [], userCurrentSeatId = -1, frontDeckType: DeckType, onFinished) => {
      const duration = DURATION.DEAL_CARDS_OPEN

      await Promise.all(userSeats.map(async info => {
        const seat = seatValues[info.seatId]
        const cards = info.cards.filter((card) => (card !== 'CB'))

        if (cards.length <= 0) return

        if (seat.isUserCurrent.value !== 1 && userCurrentSeatId === info.seatId) seat.isUserCurrent.value = 1

        if (seat.open.value) {
          if ((seat.isUserCurrent.value && Object.keys(showCardDetails.current).length > 0) && !showCardDetailsValue.current) {
            seat.open.value = 0.2
            showCardDetailsValue.current = true
            await animateTiming(seat.open, 1, { duration })
          }
          return
        }

        const update = () => info.cards.forEach((card, index) => {
          const cardId = info.seatId + index * points.numberOfSeats
          const cardRef = cardRefs.current[cardId]
          const point = points.seats[info.seatId]

          const coords = getPointCoordinates(
            point.params.value,
            points.seatShiftActual,
            points.seatShiftTarget,
            points.seatShiftTimeline,
            points.spreadingTimeline,
          )
          cardRef.setPosition({ y: coords.translateY, x: coords.translateX })
          cardRef.setCard(card)
          if (card && card !== 'CB') {
            cardRef.setDeck(frontDeckType)
          }
        })

        seat.visible.value = 1

        if (animate) {
          await animateTiming(seat.open, 0.2, { duration }, update)
          await animateTiming(seat.open, 1, { duration })
          return null
        }

        update()

        seat.open.value = 1
      }))

      onFinished && onFinished()

    },

    bump: async (animate = true, userSeats = []): Promise<void> => {

      const duration = DURATION.WINNER_BUMP_DURATION
      const delay = DURATION.WINNER_BUMP_DELAY

      await Promise.all(
        userSeats.map(async (user: any) => {
          const seat = seatValues[user.seatId]

          if (!seat) return

          seat.scaleProgress.value = 0

          await animateTiming(seat.scaleProgress, 1, animate && { delay, duration, easing: Easing.bounce })
        })
      )

    },

    removeCards: async (animate = true, seatId: number) => {

      const duration = DURATION.DEAL_CARDS_REMOVE
      const seat = seatValues[seatId]

      if (!seat) return

      const end = () => {
        seat.open.value = 0
        seat.visible.value = 0
        seat.blackout.value = 0
        seat.isUserCurrent.value = 0
      }
      if (animate) {
        await animateTiming(seat.visible, 0, { duration }, end)
      } else {
        seat.visible.value = 0
        end()
      }

    },

    reset: async (animate = true) => {
      // console.log('  reset/animate: ', animate)
      isLock.current = true
      showCardDetailsValue.current = false

      const duration = DURATION.RESET

      await Promise.all(
        seatValues.map(async (seat) => {
          const end = (finished: boolean) => {
            seat.open.value = 0
            seat.visible.value = 0
            seat.blackout.value = 0
            seat.isUserCurrent.value = 0
          }

          if (animate) {
            return animateTiming(seat.visible, 0, { duration }, end)
          }

          seat.visible.value = 0
          end(true)

        }).concat(
          handStrengthRefs.current.map((percentage) => percentage.reset(animate))
        )
      )

      showCardDetails.current = {}

      cardRefs.current.forEach((card) => {
        card?.setShowCardIcon(0)
      })

      dealing.value = 0

      isLock.current = false

      queueRef.current.forEach(resolve => resolve(true))

      queueRef.current = []
    },

    dimCards: async (animate = true, seatId) => {
      await isWait()

      const duration = DURATION.DEAL_CARDS_DIM
      const seat = seatValues[seatId]
      if (!seat) return

      if (animate) {
        await animateTiming(seat.blackout, 1, { duration })
      } else {
        seat.blackout.value = 1
      }

    },

    updateCards: (frontDeckType: DeckType, backDeckType: DeckType) => {
      cardRefs.current.forEach((cardRef) => {
        const card = cardRef.getCard()
        if (card && card !== 'CB') {
          cardRef.setDeck(frontDeckType)
        } else {
          cardRef.setDeck(backDeckType)
        }
      })
    },

    showPercentage: async (animate: boolean, seatId, text, maxWinPercent) => {
      const percentage = handStrengthRefs.current[seatId]
      const seat = seatValues[seatId]
      if (!seat || !percentage || seat.open.value === 0) return

      await percentage.show(text, !!seat.isUserCurrent.value, maxWinPercent, animate)
    },

    hidePercentage: async (animation = true) => {
      await Promise.all(
        handStrengthRefs.current.map((percentage) => percentage.hide(animation))
      )
    },

    highlightCards: async (highlightCards) => {
      cardRefs.current.forEach((cardRef) => {
        const card = cardRef.getCard()

        if (card) {
          cardRef.setBezzel(highlightCards.includes(card))
        }
      })
    }

  }))

  const components = seatValues.map((values, seatIndex) => {
    const key = `block-deal-cards-${seatIndex}`
    const seatId = seatIndex % points.numberOfSeats
    const seat = seatValues[seatId]
    const point = points.seats[seatId]

    const cards = Array(points.numberOfCards).fill(0).map((v, cardIndex) => {
      const key = `block-deal-card-${cardIndex}`
      const cardId = seatId + cardIndex * points.numberOfSeats

      return (
        <BlockDealCard
          key={key}
          cardId={cardId}
          seatId={seatId}
          cardIndex={cardIndex}
          onPress={onCardPress}
          showCardDetails={showCardDetails}
          numberOfCards={points.numberOfCards}
          numberOfSeats={points.numberOfSeats}
          dealing={dealing}
          seatOpen={seat.open}
          showBezel={table?.isTutorial}
          seatBlackout={seat.blackout}
          isUserCurrent={seat.isUserCurrent}
          ref={(ref) => { cardRefs.current[cardId] = ref }}
        />
      )
    }).concat([
      <BlockHandStrength
        key={`block-hand-strength-${seatIndex}`}
        point={point}
        duration={DURATION}
        numberOfCards={points.numberOfCards}
        ref={(ref) => { handStrengthRefs.current[seatIndex] = ref }}
      />
    ])

    return (<Animated.View pointerEvents={'box-none'} key={key} style={[styles.Wrapper, values.style]}>{cards}</Animated.View>)
  })

  return (<>{components}</>)
})
