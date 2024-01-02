import React, { forwardRef, useRef, useImperativeHandle, Ref, useCallback, useState, ForwardedRef } from 'react'
import { TextInput } from 'react-native'
import Animated, {
  SharedValue,
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolate,
  Easing,
  useDerivedValue,
} from 'react-native-reanimated'

import { Device, animateTiming, AsyncQueue, images } from '@utils'
import { CustomImage, CustomReanimatedShadowedView, ReanimatedCustomImage } from '@components'
import { colors } from '@theme'

import { DURATION_TYPE } from '../../poker-table-view.config'
import { StaticPoint, AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { cards, SHOW_CARD_ICON, ALL_DECKS, ALL_CARDS, DeckType, CardType, cardFans } from './block-deal-cards.assets'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../../models/poker-tables/poker-table-view-new'

import { styles, PERCENTAGE_WIDTH, CARD_WIDTH, CARD_HEIGHT, DEAL_CARD_PLAYER_OFFSET_HORIZONTAL, DEAL_CARD_OFFSET_HORIZONTAL, DEAL_CARD_SCALE, DEAL_CARD_SCALE_OPEN, DEAL_CARD_PLAYER_CURRENT_OFFSET_HORIZONTAL, DEAL_CARD_SCALE_OPEN_USER_CURRENT } from './block-deal-cards.styles'

export { ALL_DECKS, ALL_CARDS, DeckType, CardType, CARD_HEIGHT, CARD_WIDTH }

// Pass [numberOfSeats][numberOfCards] to get valid result
// First and second value in sub-array is never valid as numberOfCards can never be 0 or 1
// Third Value is 2 cards - Holdem
// Fourth Value is 3 cards - Super Holdem
// Fifth Value is 4 cards - PLO 4
// Sixth Value is 5 cards - PLO 5
// Seventh Value is 6 cards - PLO 6
const DEAL_DURATION = [
  [0, 0, 0, 0, 0, 0, 0], // 0 Seats - Never Valid
  [0, 0, 0, 0, 0, 0, 0], // 1 Seat - Never Valid
  [0, 0, 700, 1000, 1100, 1300, 1500], // 2 Seats
  [0, 0, 800, 1100, 1100, 1400, 1700], // 3 Seats
  [0, 0, 900, 1200, 1100, 1500, 1900], // 4 Seats
  [0, 0, 900, 1250, 1200, 1700, 2100], // 5 Seats
  [0, 0, 1000, 1300, 1200, 2000, 2300], // 6 Seats
  [0, 0, 1000, 1300, 1200, 1400, 1500], // 7 Seats
  [0, 0, 1000, 1350, 1200, 1400, 1500], // 8 Seats
]

// adjust next card deal time.
// range [0, 1]. 0 = all cards to be dealt same time. 1 = next card will be dealt after current deal card animation completed
const NEXT_CARD_MOVE = 0.7

const dealingAnimationRange = (cardIndex: number, seatId: number, numberOfCards: number, numberOfSeats: number) => {

  const totalCards = numberOfCards * numberOfSeats
  const cardId = seatId + cardIndex * numberOfSeats

  const x = 1 / ((totalCards - 1) * NEXT_CARD_MOVE + 1)
  const from = cardId * NEXT_CARD_MOVE * x
  const to = from + x
  return { from, to }
}

const dealingOpenValue = (cardIndex: number, numberOfCards: number) => {
  return (cardIndex + 1) / numberOfCards
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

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
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockHandStrength: React.FunctionComponent<BlockHandStrengthProps> = forwardRef((props, ref) => {
  const { duration: DURATION, blocksNotInitialized, point, numberOfCards, visibility = false } = props

  const visibilityProgress = useSharedValue(visibility ? 1 : 0, true)
  const visibilityRef = useRef(!!visibility)
  const positionX = useSharedValue(0, true)

  const percentageColor = useSharedValue<string>(colors.palette.red515, true)
  const percentageRef = useRef(null)

  const percentageStyle = useAnimatedStyle(() => {
    return Device.isIOS || blocksNotInitialized.value ? {
      transform: [{ translateX: positionX.value }],
      opacity: visibilityProgress.value,
      backgroundColor: percentageColor.value,
    } : {
      translateX: positionX.value,
      opacity: visibilityProgress.value,
      backgroundColor: percentageColor.value,
    }
  })

  useImperativeHandle(ref, () => ({
    reset: async (animate = true) => {
      visibilityRef.current = false
      await animateTiming(visibilityProgress, 0, animate && { duration: DURATION.RESET })
    },

    show: async (text: string, isUserCurrent = false, maxWinPercent = false, animate = true) => {
      const coords = getPointCoordinates(point.params.value, point.seatShiftTimeline)

      const scale = isUserCurrent ? DEAL_CARD_SCALE_OPEN_USER_CURRENT : DEAL_CARD_SCALE_OPEN
      positionX.value = coords.translateX <= 0
        ? ((numberOfCards) * (CARD_WIDTH / 2) + (CARD_WIDTH * scale) / 2)
        : -PERCENTAGE_WIDTH

      percentageRef?.current?.setNativeProps({ text: `${text}` })
      percentageColor.value = maxWinPercent ? colors.palette.green0F : colors.palette.red515

      if (visibilityRef.current) return
      visibilityRef.current = true
      await animateTiming(visibilityProgress, 1, animate && { duration: DURATION.PERCENTAGE_SHOW })

    },

    hide: async (animate = true) => {
      visibilityRef.current = false
      await animateTiming(visibilityProgress, 0, animate && { duration: DURATION.PERCENTAGE_HIDE })
    }
  }))

  return (
    <AnimatedTextInput
      editable={false}
      underlineColorAndroid={null}
      ref={percentageRef}
      style={[styles.Percentage, percentageStyle]}
      pointerEvents={'none'}
    />
  )
})

export interface BlockCardsFanRef {
  setDeck: (backDeck: DeckType) => void
}

export interface BlockCardsFanProps {
  ref?: Ref<BlockDealCardRef>
  numberOfCards: number
  fanCardOpen: Animated.SharedValue<number>,
  seatId: number
}

export const BlockCardsFan = forwardRef((props: BlockCardsFanProps, ref :ForwardedRef<BlockCardsFanRef>) => {

  const { numberOfCards, fanCardOpen, seatId } = props

  const [source, setSource] = useState(cardFans['classic'][numberOfCards])

  const cardStyle = useAnimatedStyle(() => {
    return {
      opacity: fanCardOpen.value,
      transform: [
        { scale: fanCardOpen.value },
      ]
    }
  })

  useImperativeHandle(ref, () => ({
    setDeck: (backDeckType) => setSource(cardFans[backDeckType][numberOfCards])
  }))

  return (
    <Animated.View testID={`game-table-block-deal-cards-fan-${seatId}`} style={[styles.CardFan, cardStyle]} pointerEvents={'none'}>
      <CustomImage style={styles.CardFan} resizeMode={'contain'} source={source} />
    </Animated.View>
  )
})

export interface BlockDealCardRef {
  getCard: () => CardType
  setCard: (card: CardType) => void
  getDeck: () => DeckType
  setShowCardIconVisiblity: (value: boolean) => void
  setDeck: (backDeck: DeckType, frontDeck?: DeckType) => void
  setPosition: (point: StaticPoint) => void
  setBezel: (value: number | boolean) => void
  showCard: (value: string, animate?: boolean, isReveal?: boolean) => Promise<void>
  setShowCard: (value: boolean, isReveal: boolean) => void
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
  enableCardFan: boolean
  blocksNotInitialized: Animated.SharedValue<boolean>,
  onPress?: (seatId: number, showCardDetails: any) => Promise<boolean>,
}

const formatCardNo = (index) => `showCardNo${index + 1}`

export const BlockDealCard = forwardRef((props:BlockDealCardProps, ref: ForwardedRef<BlockDealCardRef>) => {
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
    enableCardFan,
    blocksNotInitialized,
    position = { x: 0, y: 0 },
    onPress,
  } = props

  const cardValueRef = useRef<CardType>('CB')
  const deckValueRef = useRef<DeckType>('classic')
  const cardImageRef = useRef<any>(null)

  const positionX = useSharedValue(position.x, true)
  const positionY = useSharedValue(position.y, true)
  const showCardBezel = useSharedValue(0, true)
  const showCardRotation = useSharedValue(0, true)
  const isShowCard = useDerivedValue(() => {
    return showCardRotation.value > 0
  })
  const isRevealCard = useSharedValue(true, true)

  const [showBezel, setShowBezel] = useState(false)
  const [showCardVisible, setShowCardVisible] = useState(false)

  const cardImageSource = cards[deckValueRef.current][cardValueRef.current]

  const dealRotate = 15
  const dealAlpha = (dealRotate * (numberOfCards - 1)) / 2
  const dealAngle = cardIndex * dealRotate - dealAlpha

  const { from, to } = dealingAnimationRange(cardIndex, seatId, numberOfCards, numberOfSeats)
  const cardOpenValue = dealingOpenValue(cardIndex, numberOfCards)

  const containerStyle = useAnimatedStyle(() => {

    const open = seatOpen.value >= cardOpenValue ? 1 : 0
    const move = interpolate(dealing.value, [from, to], [0.5, 1], Extrapolate.CLAMP)

    const scale = open ? (isUserCurrent.value ? DEAL_CARD_SCALE_OPEN_USER_CURRENT : DEAL_CARD_SCALE_OPEN) : DEAL_CARD_SCALE

    const rotate = (open <= 0.5 ? dealAngle : 0)
    const opacity = interpolate(move, [0.50, 0.51, 1], [0, 0.1, 1], Extrapolate.CLAMP) // * interpolate(open, [0, 0.25, 1], [1, 0, 1], Extrapolate.CLAMP)

    const offset = cardIndex * DEAL_CARD_OFFSET_HORIZONTAL

    const offsetPointCard = isUserCurrent.value || open ? offset : 0
    const angleOffset = (CARD_HEIGHT / 2) * scale

    const translateY = -1 * positionY.value * (1 - move) // + (open * badgeY)
    const translateX = -1 * positionX.value * (1 - move) + offsetPointCard

    const backgroundColor = seatBlackout.value && isRevealCard.value ? colors.palette.black00 : 'transparent'

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity,
      backgroundColor,
      transform: enableCardFan || isUserCurrent.value ? [
        { translateX },
        { translateY },
        { scale }
      ] : [
        { translateX },
        { translateY: translateY + angleOffset },
        { rotate: `${rotate}deg` },
        { translateY: -angleOffset },
        { scale }
      ]
    } : {
      opacity,
      backgroundColor,
      translateY,
      translateX,
      scaleX: scale,
      scaleY: scale,
    }

  })

  const cardStyle = useAnimatedStyle(() => {
    const rotateY = isShowCard.value ? interpolate(showCardRotation.value, [0, 1, 2, 3], [0, 90, -90, 0]) : 0
    const translateY = !isRevealCard.value ? interpolate(showCardRotation.value, [0, 1, 2, 3], [0, -5, -5, -10]) : 0
    const opacity = isShowCard.value && !isRevealCard.value ? 1 : interpolate(seatBlackout.value, [0, 1], [1, 0.35])
    return isShowCard.value
      ? {
          opacity,
          transform: [
            { rotateY: `${rotateY}deg` },
            { translateY }
          ],
        }
      : {
          opacity,
          transform: [
            { translateY }
          ],
        }
  }, [])

  const BezelStyle = useAnimatedStyle(() => {
    return { opacity: showCardBezel.value }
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

    setShowCardIconVisiblity: (value: boolean) => {
      setShowCardVisible(value)
    },

    setCard: (value = 'CB') => {
      if (!cardImageRef.current) {
        return
      }
      if (cardImageRef.current && value !== cardValueRef.current) {
        if (!cards[deckValueRef.current] || !cards[deckValueRef.current][value]) {
          return
        }
        cardValueRef.current = value as CardType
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

    setBezel: (value) => {
      if (value) {
        setShowBezel(true)
        // start animation post state is updated
        setTimeout(() => {
          animateTiming(showCardBezel, 1, { duration: 500, easing: Easing.linear })
        }, 100)
      } else {
        animateTiming(showCardBezel, 0, { duration: 500, easing: Easing.linear }, (finished) => {
          if (finished) {
            setShowBezel(false)
          }
        })
      }
    },

    showCard: async (value: string, animate = true, isReveal = false) => {
      isRevealCard.value = isReveal
      if (animate) {
        showCardRotation.value = 0

        // 90deg rotation of current card
        await animateTiming(showCardRotation, 1, { duration: 275 })

        cardImageRef.current?.setNativeProps({ source: cards[deckValueRef.current][value] })
        showCardRotation.value = 2 // 270deg rotation
        await animateTiming(showCardRotation, 3, { duration: 275 })
      } else {
        cardImageRef.current?.setNativeProps({ source: cards[deckValueRef.current][value] })
      }
      cardValueRef.current = value as CardType
      showCardRotation.value = isReveal ? 0 : 3
    },

    setShowCard: (value: boolean, isReveal) => {
      showCardRotation.value = value ? 3 : 0
      isRevealCard.value = isReveal
    },

  }))

  const onHandlerPress = useCallback(async () => {
    const visible = !showCardVisible
    showCardDetails.current[formatCardNo(cardIndex)] = visible ? 1 : 0
    const isCurrentUserCard = await onPress(seatId, showCardDetails.current)
    if (isCurrentUserCard) {
      setShowCardVisible(visible)
    }
  }, [showCardVisible])

  return (
    <CustomReanimatedShadowedView testID={`game-table-block-deal-cards-${seatId}`} style={[styles.Container, styles.ShadowView, containerStyle]} onTouchStart={onHandlerPress}>
      <ReanimatedCustomImage style={[styles.Card, cardStyle]} resizeMode={'stretch'} ref={cardImageRef} source={cardImageSource} />
      {showCardVisible && <CustomImage source={SHOW_CARD_ICON} style={styles.ShowCardIcon} />}
      {showBezel &&
        <Animated.View style={[styles.BorderStyle, styles.Bezel, BezelStyle]} >
          <CustomImage style={[styles.BorderStyle, styles.Highlight]} source={images['image_highlight_overlay']} resizeMode="contain" />
        </Animated.View>
      }
    </CustomReanimatedShadowedView>
  )
})

export interface BlockDealCardsRef {
  dealCards: (animate: boolean, userSeats: any, userCurrentSeatId: number, backDeckType: DeckType, frontDeckType: DeckType, onFinished?: () => void) => Promise<void>
  openCards: (animate: boolean, userSeats: any, userCurrentSeatId: number, frontDeckType: DeckType, isReveal, isShowDown, onFinished?: () => void) => Promise<void>
  showCards: (animate: boolean, userSeats: any, userCurrentSeatId: number, frontDeckType: DeckType, onFinished?: () => void) => Promise<void>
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
  enableCardFan?: boolean
  table: PokerTableView | PokerTableViewNew
  blocksNotInitialized: Animated.SharedValue<boolean>,
  onCardPress?: (seatId: number, showCardDetails: any) => Promise<boolean>,
}

const animateOpenProgress = async (duration, sharedValue: SharedValue<number>, update?: () => void) => {
  await animateTiming(sharedValue, 0.5, { duration }, update)
  await animateTiming(sharedValue, 1, { duration })
}

export const BlockDealCards: React.FunctionComponent<BlockDealCardsProps> = forwardRef((
  props: BlockDealCardsProps,
  ref: React.RefObject<BlockDealCardsRef>) => {

  const { points, enableCardFan = true, blocksNotInitialized, onCardPress, duration: DURATION } = props

  const animQueue = new AsyncQueue()

  const cardRefs = useRef<BlockDealCardRef[]>([])
  const cardFanRefs = useRef<BlockCardsFanRef[]>([])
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

  const dealing = useSharedValue(0, true)

  const seatValues = points.seats.map((point) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const openProgress = useSharedValue(0, true)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const openBool = useSharedValue(0, true)
    const openValue = false
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const visible = useSharedValue(0, true)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const blackout = useSharedValue(0, true)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const isUserCurrent = useSharedValue(0, true)
    const isUserCurrentValue = true
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const scaleProgress = useSharedValue(0, true)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const fanCardOpen = useSharedValue(0, true)
    const fanCardOpenValue = false

    // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
    // as a separate variable. Using a parent object won't work (e.g. points.seatShiftTimeline).
    const params = point.params
    const seatShiftTimeline = point.seatShiftTimeline

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const style = useAnimatedStyle(() => {

      const coords = getPointCoordinates(params.value, seatShiftTimeline)

      const openToggle = interpolate(openProgress.value, [0, 0.5, 1], [1, 0, 1], Extrapolate.CLAMP)

      const offsetPointCards = interpolate(
        openBool.value,
        [0, 1],
        [
          DEAL_CARD_PLAYER_OFFSET_HORIZONTAL,
          interpolate(coords.translateX, [-tableWidth, 0, tableWidth], [offsetPointLeft, DEAL_CARD_OFFSET_HORIZONTAL, offsetPointRight])
        ], Extrapolate.CLAMP
      )

      const opacity = visible.value * openToggle

      const scaleBump = interpolate(scaleProgress.value, [0, 0.25, 1], [1, 1.35, 1])

      const scaleOpenAndBump = scaleBump * openToggle

      const translateX = offsetPointCards + (openProgress.value * isUserCurrent.value * DEAL_CARD_PLAYER_CURRENT_OFFSET_HORIZONTAL)

      return Device.isIOS || blocksNotInitialized.value ? {
        opacity,
        transform: [
          { translateY: coords.translateY },
          { translateX: coords.translateX },
          { translateX: translateX * scaleBump },
          { scale: scaleOpenAndBump }
        ]
      } : {
        opacity,
        translateY: coords.translateY,
        translateX: coords.translateX + translateX * scaleBump,
        scaleX: scaleOpenAndBump,
        scaleY: scaleOpenAndBump,
      }

    })

    return { openProgress, openBool, openValue, isUserCurrentValue, visible, blackout, isUserCurrent, fanCardOpen, fanCardOpenValue, scaleProgress, style }
  })

  const _dealCards = async (animate, userSeats = [], userCurrentSeatId = -1, backDeckType: DeckType, frontDeckType: DeckType, onFinished) => {

    showCardDetailsValue.current = false
    const seatIds = userSeats.map((seat: any) => seat.seatId).sort()

    if (!seatIds.length) {
      animQueue.acknowledgement('Deal Cards - Deal Cards')
      return null
    }

    dealing.value = 0
    seatValues.forEach((seat) => {
      if (!seat.openValue) {
        seat.openBool.value = 0
        seat.openProgress.value = 0
        seat.visible.value = 0
        seat.blackout.value = 0
        seat.isUserCurrent.value = 0
        seat.fanCardOpen.value = 0
        seat.fanCardOpenValue = false
        seat.isUserCurrentValue = false
      }
    })

    seatIds.forEach(seatId => {
      const seat = seatValues[seatId]

      if (!seat) return

      if (seat.openValue) return

      seat.visible.value = 1

      if (userCurrentSeatId === seatId) {
        seat.isUserCurrent.value = 1
        seat.isUserCurrentValue = true
      }

      Array(points.numberOfCards).fill(0).forEach((v, cardIndex) => {
        const cardId = seatId + cardIndex * points.numberOfSeats
        const cardRef = cardRefs.current[cardId]
        if (cardRef) {
          const point = points.seats[seatId]

          const coords = getPointCoordinates(point.params.value, point.seatShiftTimeline)

          cardRef.setDeck(backDeckType)
          cardRef.setCard('CB')
          cardRef.setPosition({ y: coords.translateY, x: coords.translateX })
        }
      })
    })

    const end = () => onFinished && onFinished()

    if (animate) {

      // const MAX_DURATION = 1000
      // const totalCards = seatIds.length * points.numberOfCards

      // const Duration = MAX_DURATION / (totalCards - 1)
      // const totalDuration = Duration * (NEXT_CARD_MOVE * (totalCards - 1) + 1)
      const totalDuration = DEAL_DURATION[userSeats.length][points.numberOfCards]

      let dx = 0

      if (userCurrentSeatId !== -1) {
        const seat = seatValues?.[userCurrentSeatId]
        const user = userSeats.find((seat: any) => seat.seatId === userCurrentSeatId)
        seat.openProgress.value = 1

        // dividing dealing animation in such a way, that when current user receives a card, the card should get open
        for (let index = 0; index < points.numberOfCards; index++) {
          const { to } = dealingAnimationRange(index, userCurrentSeatId, points.numberOfCards, points.numberOfSeats)
          const duration = totalDuration * (to - dx)
          dx = to
          await animateTiming(dealing, to, { duration, easing: Easing.linear })

          const cardId = userCurrentSeatId + index * points.numberOfSeats
          const cardRef = cardRefs.current[cardId]
          cardRef?.setDeck(frontDeckType)
          cardRef?.setCard(user?.cards?.[index])
          seat.openBool.value = dealingOpenValue(index, points.numberOfCards)
        }
        seat.fanCardOpen.value = 0
        seat.fanCardOpenValue = false
        seat.openValue = true
      }

      const duration = totalDuration * (1 - dx)
      await animateTiming(dealing, 1, { duration, easing: Easing.linear }, end)

    } else {
      dealing.value = 1
      end()
    }

    animQueue.acknowledgement('Deal Cards - Deal Cards')

  }

  const _openCards = async (animate = true, userSeats = [], userCurrentSeatId = -1, frontDeckType: DeckType, isReveal = true, isShowDown = false, onFinished) => {
    const duration = DURATION.DEAL_CARDS_OPEN

    if (enableCardFan) {
      Object.values(seatValues).forEach((seat, seatId) => {
        if (!userSeats.find(userSeat => userSeat.seatId === seatId)) {
          seat.fanCardOpenValue = true
        }
      })
    }
    await Promise.all(userSeats.map(async info => {
      const seat = seatValues[info.seatId]
      const cards = info.cards.filter((card) => (card !== 'CB'))

      if (cards.length <= 0 && (!enableCardFan || seat.fanCardOpenValue)) return

      if (!seat.isUserCurrentValue && userCurrentSeatId === info.seatId) {
        seat.isUserCurrent.value = 1
        seat.isUserCurrentValue = true
      }

      // Case - Players cards are not updating if reset event is missed
      let previousCard = ""

      Array(points.numberOfCards).fill(0).forEach((v, cardIndex) => {
        const cardId = info.seatId + cardIndex * points.numberOfSeats
        const cardRef = cardRefs.current[cardId]
        previousCard += cardRef?.getCard()
      })

      const haveCardsChanged = previousCard !== info.cards.join("")

      const animateOpenProgresss = async (update?: () => void) => {
        await animateTiming(seat.openProgress, 0.5, { duration }, update)
        await animateTiming(seat.openProgress, 1, { duration })
      }

      // points.numberOfCards === info.cards.length - This condition is added for show cards case
      // for current user whose hole cards are already shown and now users request to show selected
      // cards to other users
      // No need of updating current user hole cards when getting them in show_hole_cards event
      // This condition won't be required once there is a separate event when user requests to show
      // hole cards
      // Issue - https://moonshinetechnology.atlassian.net/browse/NGEB-948

      const updateCards = seat.openValue ? points.numberOfCards === info.cards.length ? haveCardsChanged : false : true
      if (!updateCards && !isShowDown) return

      const update = (shouldSetCards = true) => {
        if (cards.length <= 0) {
          if (enableCardFan) {
            seat.fanCardOpen.value = 1
            seat.fanCardOpenValue = true
            seat.openBool.value = 0
            seat.openValue = false
          }
        } else {
          seat.fanCardOpen.value = 0
          seat.fanCardOpenValue = false
          seat.openBool.value = 1
          seat.openValue = true
          info.cards.forEach((card, index) => {
            const cardId = info.seatId + index * points.numberOfSeats
            const cardRef = cardRefs.current[cardId]
            const point = points.seats[info.seatId]

            const coords = getPointCoordinates(point.params.value, point.seatShiftTimeline)
            cardRef?.setPosition({ y: coords.translateY, x: coords.translateX })
            if (shouldSetCards) {
              cardRef?.setCard(card)
              if (card && card !== 'CB') {
                cardRef?.setDeck(frontDeckType)
              }
            }
          })
        }
      }

      seat.visible.value = 1

      if (cards.length <= 0 && animate) {
        // Only for card dealing of opponents
        await animateOpenProgress(duration, seat.openProgress, update)
      } else {
        update(false)
        seat.openProgress.value = 1

        info.cards.forEach((card, index) => {
          const cardId = info.seatId + index * points.numberOfSeats
          const cardRef = cardRefs.current[cardId]

          if (card && card !== 'CB') {
            cardRef?.setDeck(frontDeckType)
            cardRef?.showCard(card, animate, isReveal)
          } else {
            cardRef?.setCard(card)
          }

        })
      }

    }))

    onFinished && onFinished()

    animQueue.acknowledgement('Deal Cards - Open Cards')

  }

  const _removeCards = async (animate = true, seatId: number) => {
    const duration = DURATION.DEAL_CARDS_REMOVE
    const seat = seatValues[seatId]

    if (!seat) {
      animQueue.acknowledgement('Deal Cards - Remove Cards')
      return
    }

    const end = () => {
      seat.openBool.value = 0
      seat.openValue = false
      seat.openProgress.value = 0
      seat.visible.value = 0
      seat.blackout.value = 0
      seat.isUserCurrent.value = 0
      seat.isUserCurrentValue = false
    }
    if (animate) {
      await animateTiming(seat.visible, 0, { duration }, end)
    } else {
      seat.visible.value = 0
      end()
    }

    animQueue.acknowledgement('Deal Cards - Remove Cards')

  }

  const _reset = async (animate = true) => {
    showCardDetailsValue.current = false

    const duration = DURATION.RESET

    await Promise.all(
      seatValues.map(async (seat) => {
        const end = () => {
          seat.openBool.value = 0
          seat.openValue = false
          seat.openProgress.value = 0
          seat.visible.value = 0
          seat.blackout.value = 0
          seat.isUserCurrent.value = 0
          seat.fanCardOpen.value = 0
          seat.fanCardOpenValue = false
          seat.isUserCurrentValue = false
        }

        if (animate) {
          return animateTiming(seat.visible, 0, { duration }, end)
        }

        seat.visible.value = 0
        end()

      }).concat(
        handStrengthRefs.current.map((percentage) => percentage.reset(animate))
      )
    )

    showCardDetails.current = {}

    cardRefs.current.forEach((card) => {
      card?.setShowCardIconVisiblity(false)
      card?.setBezel(0)
      card?.setShowCard(false, true)
    })

    dealing.value = 0

    animQueue.acknowledgement('Deal Cards - Reset')

  }

  const _dimCards = async (animate = true, seatId) => {

    const duration = DURATION.DEAL_CARDS_DIM
    const seat = seatValues[seatId]
    if (!seat) {
      animQueue.acknowledgement('Deal Cards - dimCards')
      return
    }

    if (animate) {
      await animateTiming(seat.blackout, 1, { duration })
    } else {
      seat.blackout.value = 1
    }

    animQueue.acknowledgement('Deal Cards - dimCards')

  }

  const _highlight = (highlightCards: CardType[]) => {
    cardRefs.current.forEach((cardRef) => {
      const card = cardRef?.getCard()
      cardRef.setBezel(highlightCards?.includes(card))
    })
    animQueue.acknowledgement('Deal Cards - highlightCards')
  }

  // userInfo schema {seatId, cards: [{index, card}]}
  const _showCards = async (animate = true, userInfo, userCurrentSeatId = -1, frontDeckType: DeckType, onFinished) => {

    if (userInfo.seatId < 0 || !Array.isArray(userInfo?.cards) || userInfo.cards.length === 0) {
      return
    }

    const seat = seatValues[userInfo.seatId]
    seat.blackout.value = 1

    if (!seat.openValue) {
      const cards = Array(points.numberOfCards).fill('CB')
      userInfo.cards.forEach((e: any) => {
        cards[e.index] = e.card
        const cardId = userInfo.seatId + e.index * points.numberOfSeats
        const cardRef = cardRefs.current[cardId]
        cardRef?.setShowCard(true, false)
      })

      await _openCards(true, [{ seatId: userInfo.seatId, cards }], userCurrentSeatId, frontDeckType, false, false, onFinished)
    } else {
      userInfo.cards.forEach((e: any) => {
        // show card with animation
        const cardId = userInfo.seatId + e.index * points.numberOfSeats
        const cardRef = cardRefs.current[cardId]
        cardRef?.showCard(e.card, animate, false)
      })
    }

    onFinished && onFinished()

    animQueue.acknowledgement('Deal Cards - Show Cards')
  }

  useImperativeHandle(ref, () => ({

    dealCards: async (animate, userSeats = [], userCurrentSeatId, backDeckType: DeckType, frontDeckType: DeckType, onFinished) => {
      animQueue.enqueue(_dealCards.bind(null, animate, userSeats, userCurrentSeatId, backDeckType, frontDeckType, onFinished), 'Deal Card - dealCards')
    },

    openCards: async (animate = true, userSeats = [], userCurrentSeatId = -1, frontDeckType: DeckType, isReveal, isShowDown, onFinished) => {
      animQueue.enqueue(_openCards.bind(null, animate, userSeats, userCurrentSeatId, frontDeckType, isReveal, isShowDown, onFinished), 'Deal Card - openCards')
    },

    showCards: async (animate = true, userSeats = [], userCurrentSeatId = -1, frontDeckType: DeckType, onFinished) => {
      animQueue.enqueue(_showCards.bind(null, animate, userSeats, userCurrentSeatId, frontDeckType, onFinished), 'Deal Card - showCards')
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
      animQueue.enqueue(_removeCards.bind(null, animate, seatId), 'Deal Card - removeCards')
    },

    reset: async (animate = true) => {
      animQueue.flush()
      animQueue.enqueue(_reset.bind(null, animate), 'Deal Card - reset ')
    },

    dimCards: async (animate = true, seatId) => {
      animQueue.enqueue(_dimCards.bind(null, animate, seatId), 'Deal Cards - dimCards')
    },

    updateCards: (frontDeckType: DeckType, backDeckType: DeckType) => {
      cardRefs.current.forEach((cardRef) => {
        const card = cardRef?.getCard()
        if (card && card !== 'CB') {
          cardRef.setDeck(frontDeckType)
        } else {
          cardRef.setDeck(backDeckType)
        }
      })
      cardFanRefs.current?.forEach(cardFanRef => cardFanRef.setDeck(backDeckType))
    },

    showPercentage: async (animate: boolean, seatId, text, maxWinPercent) => {
      const percentage = handStrengthRefs.current[seatId]
      const seat = seatValues[seatId]
      if (!seat || !percentage) return

      await percentage.show(text, seat.isUserCurrentValue, maxWinPercent, animate)
    },

    hidePercentage: async (animation = true) => {
      await Promise.all(
        handStrengthRefs.current.map((percentage) => percentage.hide(animation))
      )
    },

    highlightCards: async (highlightCards) => {
      animQueue.enqueue(_highlight.bind(null, highlightCards))
    }

  }))

  const components = seatValues.map((values, seatIndex) => {
    const key = `block-deal-cards-${seatIndex}`
    const seatId = seatIndex % points.numberOfSeats
    const seat = seatValues[seatId]
    const point = points.seats[seatId]

    const dealCards = Array(points.numberOfCards).fill(0).map((v, cardIndex) => {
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
          seatOpen={seat.openBool}
          seatBlackout={seat.blackout}
          isUserCurrent={seat.isUserCurrent}
          blocksNotInitialized={blocksNotInitialized}
          enableCardFan={enableCardFan}
          ref={(ref) => { cardRefs.current[cardId] = ref }}
        />
      )
    })

    dealCards.push(
      <BlockHandStrength
        key={`block-hand-strength-${seatIndex}`}
        point={point}
        duration={DURATION}
        numberOfCards={points.numberOfCards}
        blocksNotInitialized={blocksNotInitialized}
        ref={(ref) => { handStrengthRefs.current[seatIndex] = ref }}
      />
    )

    if (enableCardFan) {
      dealCards.push(
        <BlockCardsFan
          key={`block-card-fan-${seatIndex}`}
          ref={ref => { cardFanRefs.current[seatId] = ref }}
          numberOfCards={points.numberOfCards}
          fanCardOpen={values.fanCardOpen}
          seatId={seatId}
        />
      )
    }

    return (<Animated.View pointerEvents={'box-none'} key={key} style={[styles.Wrapper, values.style]}>{dealCards}</Animated.View>)
  })

  return (<>{components}</>)
})
