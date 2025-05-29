import { CardType, DeckType, getPokerDeckCardImage } from '@assets'
import { Logger } from '@baazi-games/rn-services-logger'
import { CustomImage, ReanimatedCustomImage } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { animateTiming, AsyncQueueV2, Device, images } from '@utils'
import React, { ForwardedRef, forwardRef, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Pressable } from 'react-native'
import Reanimated, {
  Easing,
  Extrapolation,
  FadeIn,
  FadeOut,
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue
} from 'react-native-reanimated'
import { PlayerPoints, StaticPoint } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'

import { DURATION_BLOCKS, DURATION_TYPE } from '../../poker-table-view.config'

import {
  CARD_HEIGHT,
  CARD_WIDTH,
  CARD_WIDTH_OPPONENT,
  DEAL_CARD_OFFSET_HORIZONTAL,
  DEAL_CARD_OFFSET_HORIZONTAL_SELF,
  DEAL_CARD_PLAYER_CURRENT_OFFSET_HORIZONTAL,
  DEAL_CARD_PLAYER_OFFSET_HORIZONTAL,
  DEAL_CARD_SCALE,
  DEAL_CARD_SCALE_OPEN,
  DEAL_CARD_SCALE_OPEN_USER_CURRENT,
  styles
} from './block-deal-cards.styles'
import { BlockCardsFan, BlockCardsFanRef, HandEquity, HandEquityRef } from './components'

export { CARD_HEIGHT, CARD_WIDTH }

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
  [0, 0, 800, 1100, 1100, 1400, 1775], // 3 Seats
  [0, 0, 900, 1200, 1100, 1500, 2025], // 4 Seats
  [0, 0, 900, 1250, 1200, 1700, 2225], // 5 Seats
  [0, 0, 1000, 1300, 1200, 2000, 2350], // 6 Seats
  [0, 0, 1000, 1300, 1200, 1400, 1500], // 7 Seats
  [0, 0, 1000, 1350, 1200, 1400, 1500] // 8 Seats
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

const dealingOpenValue = (cardIndex: number, numberOfCards: number) => (cardIndex + 1) / numberOfCards

export interface BlockDealCardRef {
  getCard: () => CardType
  setCard: (card: CardType) => void
  setShowCardIconVisibility: (value: boolean) => void
  setDeck: (frontDeck: DeckType, backDeck: DeckType) => void
  setPosition: (point: StaticPoint) => void
  setBezel: (value: boolean) => void
  showCard: (value: CardType, animate?: boolean, isReveal?: boolean) => Promise<void>
  setShowCard: (value: boolean, isReveal: boolean) => void
  dimCard: (value: boolean) => void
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
  showCardDetails: any
  enableCardFan: boolean
  fanCardOpen: SharedValue<number>
  blocksNotInitialized: SharedValue<boolean>
  onPress: (seatId: number, showCardDetails: any) => Promise<boolean>
}

const formatCardNo = (index: number) => `showCardNo${index + 1}`

const ReanimatedPressable = Reanimated.createAnimatedComponent(Pressable)

export const BlockDealCard = forwardRef((props: BlockDealCardProps, ref: ForwardedRef<BlockDealCardRef>) => {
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
    fanCardOpen,
    blocksNotInitialized,
    position = { x: 0, y: 0 },
    onPress
  } = props

  const store = useStores()

  const cardValueRef = useRef<CardType>('CB')
  const theme = store.PokerTables?.pokerTableSettings?.tableThemeSettings
  const deckFrontValueRef = useRef<DeckType>(theme?.frontCardType || 'classic')
  const deckBackValueRef = useRef<DeckType>(theme?.backCardType || 'classic')
  const cardImageRef = useRef<any>(null)

  const positionX = useSharedValue(position.x, true)
  const positionY = useSharedValue(position.y, true)
  const showCardRotation = useSharedValue(0, true)
  const isShowCard = useDerivedValue(() => showCardRotation.value > 0)
  const isRevealCard = useSharedValue(true, true)

  const [showBezel, setShowBezel] = useState(false)
  const [cardDim, setCardDim] = useState(false)
  const [showCardVisible, setShowCardVisible] = useState(false)

  const getCardDeckByValue = useRef((cardType: CardType) => {
    if (cardType === 'CB') {
      return deckBackValueRef.current
    } else {
      return deckFrontValueRef.current
    }
  }).current

  const cardImageSource = getPokerDeckCardImage(getCardDeckByValue(cardValueRef.current), cardValueRef.current)

  const dealRotate = 15
  const dealAlpha = (dealRotate * (numberOfCards - 1)) / 2
  const dealAngle = cardIndex * dealRotate - dealAlpha

  const { from, to } = dealingAnimationRange(cardIndex, seatId, numberOfCards, numberOfSeats)
  const cardOpenValue = dealingOpenValue(cardIndex, numberOfCards)

  const containerStyle = useAnimatedStyle(() => {

    const open = seatOpen.value >= cardOpenValue ? 1 : 0
    const move = interpolate(dealing.value, [from, to], [0.5, 1], Extrapolation.CLAMP)

    const scale = open ? (isUserCurrent.value ? DEAL_CARD_SCALE_OPEN_USER_CURRENT : DEAL_CARD_SCALE_OPEN) : DEAL_CARD_SCALE

    const rotate = open <= 0.5 ? dealAngle : 0
    const opacity = fanCardOpen.value ? 0 : interpolate(move, [0.5, 0.51, 1], [0, 0.1, 1], Extrapolation.CLAMP) // * interpolate(open, [0, 0.25, 1], [1, 0, 1], Extrapolation.CLAMP)

    const offset = cardIndex * (isUserCurrent.value ? DEAL_CARD_OFFSET_HORIZONTAL_SELF : DEAL_CARD_OFFSET_HORIZONTAL)

    const offsetPointCard = isUserCurrent.value || open ? offset : 0
    const angleOffset = (CARD_HEIGHT / 2) * scale

    const translateY = -1 * positionY.value * (1 - move) // + (open * badgeY)
    const translateX = -1 * positionX.value * (1 - move) + offsetPointCard

    const backgroundColor = seatBlackout.value && isRevealCard.value ? colors.palette.black00 : 'transparent'

    return Device.isIOS || blocksNotInitialized.value
      ? {
        opacity,
        backgroundColor,
        transform: enableCardFan || isUserCurrent.value
          ? [
            { translateX },
            { translateY },
            { scale }
          ]
          : [
            { translateX },
            { translateY: translateY + angleOffset },
            { rotate: `${rotate}deg` },
            { translateY: -angleOffset },
            { scale }
          ]
      }
      : {
        opacity,
        backgroundColor,
        translateY,
        translateX,
        scaleX: scale,
        scaleY: scale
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
        ]
      }
      : {
        opacity,
        transform: [
          { translateY }
        ]
      }
  }, [])

  const setDeck = useRef((frontDeck: DeckType, backDeck: DeckType) => {
    let shouldUpdateRefs = true
    if (cardImageRef.current) {
      if (
        (cardValueRef.current !== 'CB' && frontDeck !== deckFrontValueRef.current) ||
        (cardValueRef.current === 'CB' && backDeck !== deckBackValueRef.current)
      ) {
        shouldUpdateRefs = false
        deckFrontValueRef.current = frontDeck
        deckBackValueRef.current = backDeck
        cardImageRef.current?.setNativeProps({
          source: getPokerDeckCardImage(getCardDeckByValue(cardValueRef.current), cardValueRef.current)
        })
      }
    }

    if (shouldUpdateRefs) {
      deckFrontValueRef.current = frontDeck
      deckBackValueRef.current = backDeck
    }
  }).current

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    setPosition(point: StaticPoint) {
      positionX.value = point.x
      positionY.value = point.y
    },

    getCard: () => cardValueRef.current,

    setShowCardIconVisibility: (value: boolean) => {
      setShowCardVisible(value)
    },

    setCard: (value = 'CB') => {
      if (!cardImageRef.current) {
        return
      }
      const source = getPokerDeckCardImage(getCardDeckByValue(value), value)
      if (!source) { return }
      cardValueRef.current = value as CardType
      cardImageRef.current?.setNativeProps({ source })
    },

    setDeck,

    setBezel: (value) => {
      setShowBezel(value)
    },

    dimCard: (value) => {
      setCardDim(value)
    },

    showCard: async (value: CardType, animate = true, isReveal = false) => {
      isRevealCard.value = isReveal
      const source = getPokerDeckCardImage(getCardDeckByValue(value), value)
      if (animate) {
        showCardRotation.value = 0
        // 90deg rotation of current card
        const animationFinished = await animateTiming(showCardRotation, 1, { duration: DURATION_BLOCKS.DEAL_CARDS_ROTATE })
        // update card source if animation is finished, this is a fix for previous deal cards visible of opponent in iOS
        if (animationFinished) {
          cardImageRef.current?.setNativeProps({ source })
          showCardRotation.value = 2 // 270deg rotation
          await animateTiming(showCardRotation, 3, { duration: DURATION_BLOCKS.DEAL_CARDS_ROTATE })
        }
      } else {
        cardImageRef.current?.setNativeProps({ source })
      }
      cardValueRef.current = value as CardType
      showCardRotation.value = isReveal ? 0 : 3
    },

    setShowCard: (value: boolean, isReveal) => {
      showCardRotation.value = value ? 3 : 0
      isRevealCard.value = isReveal
    }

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
    <ReanimatedPressable
      testID={`game-table-block-deal-cards-${seatId}`}
      style={[styles.Container, styles.ShadowView, containerStyle]}
      onPress={onHandlerPress}
    >
      <ReanimatedCustomImage style={[styles.Card, cardStyle]} contentFit={'fill'} ref={cardImageRef} source={cardImageSource} />
      {showCardVisible && <CustomImage source={images.show_card_icon} style={styles.ShowCardIcon} />}
      <Reanimated.View entering={FadeIn} exiting={FadeOut} style={[styles.Card, styles.CardDim, cardDim && styles.ShowCardDim, cardStyle]} />
      {showBezel && (
        <Reanimated.View entering={FadeIn} exiting={FadeOut} style={[styles.BorderStyle, styles.Bezel, cardStyle]}>
          <CustomImage style={[styles.BorderStyle, styles.Highlight]} source={images.image_highlight_overlay} resizeMode="contain" />
        </Reanimated.View>
      )}
    </ReanimatedPressable>
  )
})

export interface BlockDealCardsRef {
  dealCards: (animate: boolean, userCurrentSeatId: number, frontDeckType: DeckType, backDeckType: DeckType, userSeats: any, onFinished?: () => void) => void
  openCards: (frontDeckType: DeckType, backDeckType: DeckType, isReveal: boolean, isShowDown: boolean, animate: boolean, userSeats: any, userCurrentSeatId: number, onFinished?: () => void) => void
  showCards: (frontDeckType: DeckType, backDeckType: DeckType, animate: boolean, userSeats: any, userCurrentSeatId: number, onFinished?: () => void) => void
  dimCards: (seatId: number, animate: boolean) => void
  updateCards: (frontDeckType: DeckType, backDeckType: DeckType) => void
  reset: () => void
  removeCards: (seatId: number, animate: boolean) => void
  showPercentage: (seatId: number | string, equity: number, isAhead: boolean, winOuts: number, tieOuts: number, showOutsTooltip?: boolean, isDoubleBoard?: boolean) => void
  hidePercentage: () => void
  showBestCards: (cards: CardType[]) => void
}

export interface BlockDealCardsProps {
  ref?: Ref<BlockDealCardsRef>
  duration: DURATION_TYPE
  points: PlayerPoints
  enableCardFan?: boolean
  blocksNotInitialized: SharedValue<boolean>
  onCardPress: (seatId: number, showCardDetails: any) => Promise<boolean>
}

const animateOpenProgress = async (duration: number, sharedValue: SharedValue<number>, update?: () => void) => {
  await animateTiming(sharedValue, 0.5, { duration }, update)
  await animateTiming(sharedValue, 1, { duration })
}

export const BlockDealCards = forwardRef((props: BlockDealCardsProps, ref: Ref<BlockDealCardsRef>) => {

  const { points, enableCardFan = true, blocksNotInitialized, onCardPress, duration: DURATION } = props

  const animQueue = new AsyncQueueV2()

  const cardRefs = useRef<(BlockDealCardRef | null)[]>([])
  const cardFanRefs = useRef<(BlockCardsFanRef | null)[]>([])
  const handStrengthRefs = useRef<(HandEquityRef | null)[]>([])
  const showCardDetails = useRef({})

  const showCardDetailsValue = useRef(false)

  const numberOfCards = points.numberOfCards
  const isHoldem = numberOfCards < 4

  const dealing = useSharedValue(0, true)

  const seatValues = points.seats.map((point) => {
    const openProgress = useSharedValue(0, true)
    const openBool = useSharedValue(0, true)
    const openValue = false
    const visible = useSharedValue(0, true)
    const blackout = useSharedValue(0, true)
    const isUserCurrent = useSharedValue(0, true)
    const isUserCurrentValue = false
    const fanCardOpen = useSharedValue(0, true)
    const fanCardOpenValue = false

    const params = point.params
    const seatShiftTimeline = point.seatShiftTimeline

    const style = useAnimatedStyle(() => {
      const coords = getPointCoordinates(params.value, seatShiftTimeline)

      const openToggle = interpolate(openProgress.value, [0, 0.5, 1], [1, 0, 1], Extrapolation.CLAMP)

      const diff = Device.tableWidth / 2 - Math.abs(coords.translateX)
      const centerCoords = -(DEAL_CARD_OFFSET_HORIZONTAL * (numberOfCards - 1)) / 2

      const offsetPointLeft = isHoldem ? centerCoords : -diff + CARD_WIDTH_OPPONENT / 2

      const offsetPointRight = isHoldem ? centerCoords : diff - DEAL_CARD_OFFSET_HORIZONTAL * (numberOfCards - 1) - CARD_WIDTH_OPPONENT / 2

      let offsetPointCards = 0
      if (openBool.value) {
        if (coords.translateX > 0) {
          offsetPointCards = offsetPointRight
        } else if (coords.translateX < 0) {
          offsetPointCards = offsetPointLeft
        } else {
          offsetPointCards = isUserCurrent.value ? DEAL_CARD_OFFSET_HORIZONTAL_SELF : DEAL_CARD_OFFSET_HORIZONTAL
        }
      } else {
        offsetPointCards = DEAL_CARD_PLAYER_OFFSET_HORIZONTAL
      }

      const opacity = visible.value * openToggle

      const translateX = offsetPointCards + (openProgress.value * isUserCurrent.value * DEAL_CARD_PLAYER_CURRENT_OFFSET_HORIZONTAL)
      const translateY = coords.translateY - (openBool.value > 0 ? 0 : 4 * Device.tableScale)
      return Device.isIOS || blocksNotInitialized.value
        ? {
          opacity,
          transform: [
            { translateY },
            { translateX: coords.translateX },
            { translateX },
            { scale: openToggle }
          ]
        }
        : {
          opacity,
          translateY,
          translateX: coords.translateX + translateX,
          scaleX: openToggle,
          scaleY: openToggle
        }

    })

    return { openProgress, openBool, openValue, isUserCurrentValue, visible, blackout, isUserCurrent, fanCardOpen, fanCardOpenValue, style }
  })

  const _dealCards = async (animate: boolean, frontDeckType: DeckType, backDeckType: DeckType, userSeats = [], userCurrentSeatId = -1, onFinished?: FunctionType) => {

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

    // set all card value to CB initially, this will fix the issue previous hands cards were showing
    cardRefs.current.forEach(cardRef => {
      cardRef?.setDeck(frontDeckType, backDeckType)
      cardRef?.setCard('CB')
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

      Array(points.numberOfCards).fill(0).forEach((_, cardIndex) => {
        const cardId = seatId + cardIndex * points.numberOfSeats
        const cardRef = cardRefs.current[cardId]
        if (cardRef) {
          const point = points.seats[seatId]
          const coords = getPointCoordinates(point.params.value, point.seatShiftTimeline)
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
        const user: any = userSeats.find((seat: any) => seat.seatId === userCurrentSeatId)
        seat.openProgress.value = 1

        // dividing dealing animation in such a way, that when current user receives a card, the card should get open
        for (let index = 0; index < points.numberOfCards; index++) {
          const { to } = dealingAnimationRange(index, userCurrentSeatId, points.numberOfCards, points.numberOfSeats)
          const duration = totalDuration * (to - dx)
          dx = to
          await animateTiming(dealing, to, { duration, easing: Easing.linear })

          const cardId = userCurrentSeatId + index * points.numberOfSeats
          const cardRef = cardRefs.current[cardId]
          cardRef?.setDeck(frontDeckType, backDeckType)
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

    return animQueue.acknowledgement('Deal Cards - Deal Cards')
  }

  const _openCards = async (frontDeckType: DeckType, backDeckType: DeckType, animate = true, userSeats: ObjectType[] = [], userCurrentSeatId = -1, isReveal = true, isShowDown = false, onFinished?: FunctionType) => {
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
      const cards = info.cards.filter((card: CardType) => (card !== 'CB'))

      if (cards.length <= 0 && (!enableCardFan || seat.fanCardOpenValue)) return

      if (!seat.isUserCurrentValue && userCurrentSeatId === info.seatId) {
        seat.isUserCurrent.value = 1
        seat.isUserCurrentValue = true
      }

      // Case - Players cards are not updating if reset event is missed
      let previousCard = ''

      Array(points.numberOfCards).fill(0).forEach((_, cardIndex) => {
        const cardId = info.seatId + cardIndex * points.numberOfSeats
        const cardRef = cardRefs.current[cardId]
        previousCard += cardRef?.getCard()
      })

      const haveCardsChanged = previousCard !== info.cards.join('')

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
          info.cards.forEach((card: CardType, index: number) => {
            const cardId = info.seatId + index * points.numberOfSeats
            const cardRef = cardRefs.current[cardId]
            const point = points.seats[info.seatId]

            const coords = getPointCoordinates(point.params.value, point.seatShiftTimeline)
            cardRef?.setPosition({ y: coords.translateY, x: coords.translateX })
            if (shouldSetCards) {
              cardRef?.setCard(card)
              if (card && card !== 'CB') {
                cardRef?.setDeck(frontDeckType, backDeckType)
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

        info.cards.forEach((card: CardType, index: number) => {
          const cardId = info.seatId + index * points.numberOfSeats
          const cardRef = cardRefs.current[cardId]

          cardRef?.setDeck(frontDeckType, backDeckType)
          if ((card && card !== 'CB') || (cardRef?.getCard() && cardRef?.getCard() !== 'CB')) {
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

  const _removeCards = async (seatId: number, animate = true) => {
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

  const _reset = () => {
    showCardDetailsValue.current = false

    seatValues.forEach((seat) => {
      seat.openBool.value = 0
      seat.openValue = false
      seat.openProgress.value = 0
      seat.visible.value = 0
      seat.blackout.value = 0
      seat.isUserCurrent.value = 0
      seat.fanCardOpen.value = 0
      seat.fanCardOpenValue = false
      seat.isUserCurrentValue = false
    })

    handStrengthRefs.current.forEach((percentage) => percentage?.hide())
    showCardDetails.current = {}

    cardRefs.current.forEach((card) => {
      card?.setShowCardIconVisibility(false)
      card?.setBezel(false)
      card?.setShowCard(false, true)
      card?.setCard('CB')
      card?.dimCard(false)
    })

    dealing.value = 0

    animQueue.acknowledgement('Deal Cards - Reset')

  }

  const _dimCards = async (seatId: number, animate = true) => {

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

  const _showBestCards = (cards: CardType[]): void => {
    cardRefs.current.forEach((cardRef) => {
      const card = cardRef?.getCard()
      card && cardRef?.dimCard(!cards?.includes(card as CardType))
    })
    animQueue.acknowledgement('Deal Cards - showBestCards')
  }

  const _highlight = (highlightCards: CardType[]) => {
    cardRefs.current.forEach((cardRef) => {
      const card = cardRef?.getCard()
      card && cardRef?.setBezel(highlightCards?.includes(card))
    })
    animQueue.acknowledgement('Deal Cards - highlightCards')
  }

  // userInfo schema {seatId, cards: [{index, card}]}
  const _showCards = async (userInfo: ObjectType, frontDeckType: DeckType, backDeckType: DeckType, animate = true, userCurrentSeatId = -1, onFinished?: FunctionType) => {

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

      await _openCards(frontDeckType, backDeckType, true, [{ seatId: userInfo.seatId, cards }], userCurrentSeatId, false, false, onFinished)
    } else {
      userInfo.cards.forEach((e: any) => {
        // show card with animation
        const cardId = userInfo.seatId + e.index * points.numberOfSeats
        const cardRef = cardRefs.current[cardId]
        cardRef?.setDeck(frontDeckType, backDeckType)
        cardRef?.showCard(e.card, animate, false)
      })
    }

    onFinished && onFinished()

    animQueue.acknowledgement('Deal Cards - Show Cards')
  }

  useImperativeHandle(ref, () => ({

    dealCards: (animate, userCurrentSeatId, frontDeckType, backDeckType, userSeats = [], onFinished = () => {}) => {
      Logger.log(`BlockDealCards::dealCards - animate: ${animate}, userCurrentSeatId: ${userCurrentSeatId}, frontDeckType: ${frontDeckType}, backDeckType: ${backDeckType}, userSeats: ${JSON.stringify(userSeats)}`)
      animQueue.enqueue(() => _dealCards(animate, frontDeckType, backDeckType, userSeats, userCurrentSeatId, onFinished), 'Deal Card - dealCards')
    },

    openCards: (frontDeckType, backDeckType, isReveal, isShowDown, animate = true, userSeats = [], userCurrentSeatId = -1, onFinished = () => {}) => {
      Logger.log(`BlockDealCards::openCards - animate: ${animate}, userCurrentSeatId: ${userCurrentSeatId}, frontDeckType: ${frontDeckType}, backDeckType: ${backDeckType}, isReveal: ${isReveal}, isShowDown:${isShowDown}, userSeats: ${JSON.stringify(userSeats)}`)
      animQueue.enqueue(() => _openCards(frontDeckType, backDeckType, animate, userSeats, userCurrentSeatId, isReveal, isShowDown, onFinished), 'Deal Card - openCards')
    },

    showCards: (frontDeckType, backDeckType, animate = true, userSeats = [], userCurrentSeatId = -1, onFinished = () => {}) => {
      Logger.log(`BlockDealCards::showCards - animate: ${animate}, userCurrentSeatId: ${userCurrentSeatId}, frontDeckType: ${frontDeckType}, backDeckType: ${backDeckType}, userSeats: ${JSON.stringify(userSeats)}`)
      animQueue.enqueue(() => _showCards(userSeats, frontDeckType, backDeckType, animate, userCurrentSeatId, onFinished), 'Deal Card - showCards')
    },

    removeCards: (seatId: number, animate = true) => {
      Logger.log(`BlockDealCards::removeCards - animate: ${animate}, seatId: ${seatId}`)
      animQueue.enqueue(() => _removeCards(seatId, animate), 'Deal Card - removeCards')
    },

    reset: () => {
      Logger.log('BlockDealCards::reset')
      animQueue.flush()
      animQueue.enqueue(_reset.bind(null), 'Deal Card - reset ')
    },

    dimCards: (seatId, animate = true) => {
      Logger.log(`BlockDealCards::dimCards - animate: ${animate}, seatId: ${seatId}`)
      animQueue.enqueue(_dimCards.bind(null, seatId, animate), 'Deal Cards - dimCards')
    },

    showBestCards: (cards: CardType[]): void => {
      Logger.log(`BlockDealCards::showBestCards - cards: ${cards}`)
      animQueue.enqueue(_showBestCards.bind(null, cards), 'Deal Cards - showBestCards')
    },

    updateCards: (frontDeckType, backDeckType) => {
      Logger.log(`BlockDealCards::updateCards - frontDeckType: ${frontDeckType}, backDeckType: ${backDeckType}`)
      cardRefs.current.forEach((cardRef) => {
        cardRef?.setDeck(frontDeckType, backDeckType)
      })
      cardFanRefs.current?.forEach(cardFanRef => cardFanRef?.setDeck(backDeckType))
    },

    showPercentage: (seatId, equity, isAhead, winOuts, tieOuts, showOutsTooltip = false, isDoubleBoard = false) => {
      Logger.log(`BlockDealCards::showPercentage - seatId: ${seatId}, equity: ${equity}, isAhead: ${isAhead}, winOuts: ${winOuts}, tieOuts: ${tieOuts}, showOutsTooltip: ${showOutsTooltip}, isDoubleBoard: ${isDoubleBoard}`)
      const percentage = handStrengthRefs.current[Number(seatId)]
      const seat = seatValues[seatId]
      if (!seat || !percentage) return
      percentage.show(equity, isAhead, winOuts, tieOuts, seat.isUserCurrentValue, showOutsTooltip, isDoubleBoard)
    },

    hidePercentage: () => {
      Logger.log('BlockDealCards::hidePercentage')
      handStrengthRefs.current.forEach((percentage) => percentage?.hide())
    },

    highlightCards: (highlightCards: CardType[]) => {
      Logger.log(`BlockDealCards::highlightCards - highlightCards: ${JSON.stringify(highlightCards)}`)
      animQueue.enqueue(_highlight.bind(null, highlightCards))
    }

  }))

  const components = seatValues.map((values, seatIndex) => {
    const key = `block-deal-cards-${seatIndex}`
    const seatId = seatIndex % points.numberOfSeats
    const seat = seatValues[seatId]
    const point = points.seats[seatId]

    const dealCards = Array(points.numberOfCards).fill(0).map((_, cardIndex) => {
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
          fanCardOpen={seat.fanCardOpen}
          ref={(ref) => { cardRefs.current[cardId] = ref }}
        />
      )
    })

    dealCards.push(
      <HandEquity
        key={`block-hand-strength-${seatIndex}`}
        point={point}
        isUserCurrent={seat.isUserCurrent}
        numberOfCards={points.numberOfCards}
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

    return (
      <Reanimated.View pointerEvents={'box-none'} key={key} style={[styles.Wrapper, values.style]}>
        {dealCards}
      </Reanimated.View>
    )
  })

  return <>{components}</>
})
