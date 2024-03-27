import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import Animated, { Easing, Extrapolate, interpolate, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CustomImage, ReanimatedCustomImage } from '../../../../../components'
import { colors } from '../../../../../theme'
import {
  animateTiming,
  AsyncQueue,
  CardFanType,
  CardType,
  DeckType,
  Device,
  getPokerDeckCardFanImage,
  getPokerDeckCardImage,
} from '../../../../../utils'

import { StaticPoint } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { DURATION_TYPE } from '../../poker-table-view.config'

import {
  CARD_HEIGHT,
  CARD_WIDTH,
  DEAL_CARD_OFFSET_HORIZONTAL,
  DEAL_CARD_PLAYER_CURRENT_OFFSET_HORIZONTAL,
  DEAL_CARD_PLAYER_OFFSET_HORIZONTAL,
  DEAL_CARD_SCALE,
  DEAL_CARD_SCALE_OPEN,
  DEAL_CARD_SCALE_OPEN_USER_CURRENT,
  styles,
} from './block-deal-cards.styles'

export { CARD_HEIGHT, CARD_WIDTH }

export interface BlockHandStrengthRef {
  reset: (animate?: boolean) => Promise<void>
  show: (text: string, isUserCurrent: boolean, maxWinPercent?: boolean, animate?: boolean) => Promise<void>
  hide: (animate?: boolean) => Promise<void>
}

export interface BlockCardsFanRef {
  setDeck: (backDeck: DeckType) => void
}

export interface BlockCardsFanProps {
  ref?: Ref<BlockDealCardRef>
  numberOfCards: number
  fanCardOpen: Animated.SharedValue<number>
}

export const BlockCardsFan = forwardRef((props: BlockCardsFanProps, ref: ForwardedRef<BlockCardsFanRef>) => {
  const { numberOfCards, fanCardOpen } = props

  const [source, setSource] = useState(getPokerDeckCardFanImage('classic', numberOfCards as CardFanType))

  const cardStyle = useAnimatedStyle(() => {
    return {
      opacity: fanCardOpen.value,
      transform: [{ scale: fanCardOpen.value }],
    }
  }, [fanCardOpen])

  useImperativeHandle(ref, () => ({
    setDeck: (backDeckType: DeckType) => setSource(getPokerDeckCardFanImage(backDeckType, numberOfCards as CardFanType)),
  }))

  return (
    <Animated.View style={[styles.CardFan, cardStyle]}>
      <CustomImage style={styles.CardFan} resizeMode={'contain'} source={source} />
    </Animated.View>
  )
})

export interface BlockDealCardRef {
  getCard: () => CardType
  setCard: (card: CardType) => void
  getDeck: () => DeckType
  setShowCardIcon: (value: number) => void
  setDeck: (backDeck: DeckType, frontDeck?: DeckType) => void
  setPosition: (point: StaticPoint) => void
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
  onPress?: (seatId: number, showCardDetails: any) => Promise<boolean>
}

export const BlockDealCard = forwardRef((props: BlockDealCardProps, ref: ForwardedRef<BlockDealCardRef>) => {
  const {
    seatId,
    cardIndex,
    numberOfCards,
    numberOfSeats,
    dealing,
    seatOpen,
    seatBlackout,
    isUserCurrent,
    enableCardFan,
    position = { x: 0, y: 0 },
  } = props

  const cardValueRef = useRef<CardType>('CB')
  const deckValueRef = useRef<DeckType>('classic')
  const showCardSelected = useRef(false)

  const positionX = useSharedValue(position.x)
  const positionY = useSharedValue(position.y)
  const showCardIconVisible = useSharedValue(0)

  const [cardImageSource, setCardImageSource] = useState(getPokerDeckCardImage(deckValueRef.current, cardValueRef.current))

  const dealRotate = 15
  const dealAlpha = (dealRotate * (numberOfCards - 1)) / 2
  const dealAngle = cardIndex * dealRotate - dealAlpha

  const offsetMove = 0.5
  const lengthOfRounds = 0.5
  const impositionOfRounds = lengthOfRounds * 0.8 // %
  const fromOfRounds = (lengthOfRounds - impositionOfRounds) * cardIndex
  const speed = (lengthOfRounds + impositionOfRounds) / numberOfSeats
  const impositionOfCard = speed * 0.5 // %
  const from = fromOfRounds + seatId * (speed - impositionOfCard)
  const to = Math.min(from + speed + impositionOfCard, 1)

  const containerStyle = useAnimatedStyle(() => {
    const open = seatOpen.value
    const move = interpolate(dealing.value, [from, to], [offsetMove, 1], Extrapolate.CLAMP)

    const scale = interpolate(
      open,
      [0, 1],
      [DEAL_CARD_SCALE, isUserCurrent.value ? DEAL_CARD_SCALE_OPEN_USER_CURRENT : DEAL_CARD_SCALE_OPEN],
      Extrapolate.CLAMP,
    )

    const rotate = open <= 0.5 ? dealAngle : 0
    const opacity = interpolate(move, [offsetMove, 1], [0, 1], Extrapolate.CLAMP) // * interpolate(open, [0, 0.25, 1], [1, 0, 1], Extrapolate.CLAMP)
    const offsetPointCard = interpolate(open, [0.5, 1], [0, cardIndex * DEAL_CARD_OFFSET_HORIZONTAL], Extrapolate.CLAMP)
    const angleOffset = (CARD_HEIGHT / 2) * scale

    const translateY = -1 * positionY.value * (1 - move) // + (open * badgeY)
    const translateX = -1 * positionX.value * (1 - move) + offsetPointCard

    return {
      opacity,
      backgroundColor: seatBlackout.value ? colors.palette.black00 : 'transparent',
      transform: enableCardFan
        ? [{ translateX }, { translateY }, { scale }]
        : [{ translateX }, { translateY: translateY + angleOffset }, { rotate: `${rotate}deg` }, { translateY: -angleOffset }, { scale }],
    }
  }, [seatOpen, dealing, isUserCurrent, positionX, positionY, seatBlackout])

  const cardStyle = useAnimatedStyle(() => {
    return { opacity: interpolate(seatBlackout.value, [0, 1], [1, 0.35]) }
  }, [seatBlackout])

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
      if (!cardImageSource) {
        return
      }
      if (cardImageSource && value !== cardValueRef.current) {
        if (!getPokerDeckCardImage(deckValueRef.current, value)) {
          return
        }
        cardValueRef.current = value as CardType
        setCardImageSource(getPokerDeckCardImage(deckValueRef.current, cardValueRef.current))
      }
    },

    getDeck: () => {
      return deckValueRef.current
    },

    setDeck: (value: DeckType) => {
      if (cardImageSource && value !== deckValueRef.current) {
        deckValueRef.current = value
        setCardImageSource(getPokerDeckCardImage(deckValueRef.current, cardValueRef.current))
      }
    },
  }))

  return (
    <Animated.View style={[styles.Container, styles.Shadow, containerStyle]}>
      <ReanimatedCustomImage style={[styles.Card, cardStyle]} resizeMode={'stretch'} source={cardImageSource} />
    </Animated.View>
  )
})

export interface BlockDealCardsRef {
  dealCards: (animate: boolean, userSeats: any, userCurrentSeatId: number, backDeckType: DeckType, onFinished?: () => void) => Promise<void>
  openCards: (
    userSeats: any,
    userCurrentSeatId: number,
    frontDeckType: DeckType,
    onFinished?: () => void,
  ) => Promise<void>
  dimCards: (animate: boolean, seatId: number) => Promise<void>
  reset: (animate: boolean) => Promise<void>
  removeCards: (animate: boolean, seatId: number) => Promise<void>
}

export interface BlockDealCardsProps {
  ref?: Ref<BlockDealCardsRef>
  duration: DURATION_TYPE
  numberOfCards: number
  seats: any
  numberOfSeats: number
  enableCardFan?: boolean
  onCardPress?: (seatId: number, showCardDetails: any) => Promise<boolean>
}

export const BlockDealCards: React.FunctionComponent<BlockDealCardsProps> = forwardRef((props: BlockDealCardsProps, ref) => {
  const { numberOfCards, seats, numberOfSeats, enableCardFan = true, onCardPress, duration: DURATION } = props

  const animQueue = new AsyncQueue()

  const cardRefs = useRef<BlockDealCardRef[]>([])
  const cardFanRefs = useRef<BlockCardsFanRef[]>([])
  const handStrengthRefs = useRef<BlockHandStrengthRef[]>([])
  const showCardDetails = useRef({})

  const showCardDetailsValue = useRef(false)

  const PLAYER_WIDTH = 62 * Device.tableScale
  const tableWidth = 140 * Device.tableScale

  const isCenterOrEdge = numberOfCards < 4
  const offsetPointLeft = isCenterOrEdge
    ? -(DEAL_CARD_OFFSET_HORIZONTAL * (numberOfCards - 1)) / 2
    : -(PLAYER_WIDTH / 2 - DEAL_CARD_OFFSET_HORIZONTAL)

  const offsetPointRight = isCenterOrEdge
    ? -(DEAL_CARD_OFFSET_HORIZONTAL * (numberOfCards - 1)) / 2
    : PLAYER_WIDTH / 2 - DEAL_CARD_OFFSET_HORIZONTAL * numberOfCards

  const dealing = useSharedValue(0)

  const seatValues = seats.map((point) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const openProgress = useSharedValue(0)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const openBool = useSharedValue(0)
    const openValue = false
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const visible = useSharedValue(0)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const blackout = useSharedValue(0)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const isUserCurrent = useSharedValue(0)
    const isUserCurrentValue = true
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const scaleProgress = useSharedValue(0)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const fanCardOpen = useSharedValue(0)
    const fanCardOpenValue = false

    // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
    // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
    const params = point.params
    const seatShiftTimeline = point.seatShiftTimeline
    const spreadingTimeline = point.spreadingTimeline

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const style = useAnimatedStyle(() => {
      const coords = getPointCoordinates(params.value, seatShiftTimeline, spreadingTimeline)

      const openToggle = interpolate(openProgress.value, [0, 0.5, 1], [1, 0, 1], Extrapolate.CLAMP)

      const offsetPointCards = interpolate(
        openBool.value,
        [0, 1],
        [
          DEAL_CARD_PLAYER_OFFSET_HORIZONTAL,
          interpolate(coords.translateX, [-tableWidth, 0, tableWidth], [offsetPointLeft, DEAL_CARD_OFFSET_HORIZONTAL, offsetPointRight]),
        ],
        Extrapolate.CLAMP,
      )

      const opacity = visible.value * openToggle

      const scaleBump = interpolate(scaleProgress.value, [0, 0.25, 1], [1, 1.35, 1])

      const scaleOpenAndBump = scaleBump * openToggle

      const translateX = offsetPointCards + openProgress.value * isUserCurrent.value * DEAL_CARD_PLAYER_CURRENT_OFFSET_HORIZONTAL

      return {
        opacity,
        transform: [
          { translateY: coords.translateY },
          { translateX: coords.translateX },
          { translateX: translateX * scaleBump },
          { scale: scaleOpenAndBump },
        ],
      }
    }, [params, openProgress, openBool, visible, scaleProgress, isUserCurrent])

    return {
      openProgress,
      openBool,
      openValue,
      isUserCurrentValue,
      visible,
      blackout,
      isUserCurrent,
      fanCardOpen,
      fanCardOpenValue,
      scaleProgress,
      style,
    }
  })

  const _dealCards = async (animate, userSeats = [], userCurrentSeatId, backDeckType: DeckType, onFinished) => {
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

    const duration = DURATION.DEAL_CARDS_DEALING * (seatIds.length + numberOfCards)

    seatIds.forEach((seatId) => {
      const seat = seatValues[seatId]

      if (!seat) return

      if (seat.openValue) return

      seat.visible.value = 1

      if (userCurrentSeatId === seatId) {
        seat.isUserCurrent.value = 1
        seat.isUserCurrentValue = true
      }

      Array(numberOfCards)
        .fill(0)
        .forEach((v, cardIndex) => {
          const cardId = seatId + cardIndex * numberOfSeats
          const cardRef = cardRefs.current[cardId]
          const point = seats[seatId]

          const coords = getPointCoordinates(
            point.params.value,
            point.seatShiftTimeline,
            point.spreadingTimeline,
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

    animQueue.acknowledgement('Deal Cards - Deal Cards')
  }

  const _openCards = async (userSeats = [], userCurrentSeatId = -1, frontDeckType: DeckType, onFinished) => {
    const duration = DURATION.DEAL_CARDS_OPEN

    if (enableCardFan) {
      Object.values(seatValues).forEach((seat: any, seatId) => {
        if (!userSeats.find((userSeat: any) => userSeat.seatId === seatId)) {
          seat.fanCardOpenValue = true
        }
      })
    }
    await Promise.all(
      userSeats.map(async (info: any) => {
        const seat = seatValues[info.seatId]
        const cards = info.cards.filter((card) => card !== 'CB')
        const animate = info.animate

        if (cards.length <= 0 && (!enableCardFan || seat.fanCardOpenValue)) return

        if (!seat.isUserCurrentValue && userCurrentSeatId === info.seatId) {
          seat.isUserCurrent.value = 1
          seat.isUserCurrentValue = true
        }

        const animateOpenProgress = async (update?: () => void) => {
          await animateTiming(seat.openProgress, 0.5, { duration }, update)
          await animateTiming(seat.openProgress, 1, { duration })
        }

        if (seat.openValue) return

        const update = () => {
          if (cards.length <= 0) {
            if (enableCardFan) {
              seat.fanCardOpen.value = 1
              seat.fanCardOpenValue = true
            }
          } else {
            seat.fanCardOpen.value = 0
            seat.fanCardOpenValue = false
            seat.openBool.value = 1
            seat.openValue = true
            info.cards.forEach((card, index) => {
              const cardId = info.seatId + index * numberOfSeats
              const cardRef = cardRefs.current[cardId]
              const point = seats[info.seatId]

              const coords = getPointCoordinates(
                point.params.value,
                point.seatShiftTimeline,
                point.spreadingTimeline,
              )
              cardRef?.setPosition({ y: coords.translateY, x: coords.translateX })
              cardRef?.setCard(card)
              if (card && card !== 'CB') {
                cardRef?.setDeck(frontDeckType)
              }
            })
          }
        }

        seat.visible.value = 1

        if (animate) {
          await animateOpenProgress(update)
        } else {
          update()
          seat.openProgress.value = 1
        }
      }),
    )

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
      seatValues
        .map(async (seat) => {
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
        })
        .concat(handStrengthRefs.current.map((percentage) => percentage.reset(animate))),
    )

    showCardDetails.current = {}

    cardRefs.current.forEach((card) => {
      card?.setShowCardIcon(0)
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

  useImperativeHandle(ref, () => ({
    dealCards: async (animate, userSeats = [], userCurrentSeatId, backDeckType: DeckType, onFinished) => {
      animQueue.enqueue(_dealCards.bind(null, animate, userSeats, userCurrentSeatId, backDeckType, onFinished), 'Deal Card - dealCards')
    },

    openCards: async (userSeats = [], userCurrentSeatId = -1, frontDeckType: DeckType, onFinished) => {
      animQueue.enqueue(_openCards.bind(null, userSeats, userCurrentSeatId, frontDeckType, onFinished), 'Deal Card - openCards')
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

  }))

  const components = seatValues.map((values, seatIndex) => {
    const key = `block-deal-cards-${seatIndex}`
    const seatId = seatIndex % numberOfSeats
    const seat = seatValues[seatId]

    const dealCards = Array(numberOfCards)
      .fill(0)
      .map((v, cardIndex) => {
        const key = `block-deal-card-${cardIndex}-${numberOfCards}`
        const cardId = seatId + cardIndex * numberOfSeats

        return (
          <BlockDealCard
            key={key}
            cardId={cardId}
            seatId={seatId}
            cardIndex={cardIndex}
            onPress={onCardPress}
            showCardDetails={showCardDetails}
            numberOfCards={numberOfCards}
            numberOfSeats={numberOfSeats}
            dealing={dealing}
            seatOpen={seat.openBool}
            seatBlackout={seat.blackout}
            isUserCurrent={seat.isUserCurrent}
            enableCardFan={enableCardFan}
            ref={(ref: any) => {
              cardRefs.current[cardId] = ref
            }}
          />
        )
      })

    if (enableCardFan) {
      dealCards.push(
        <BlockCardsFan
          key={`block-card-fan-${seatIndex}-${numberOfCards}`}
          ref={(ref: any) => {
            cardFanRefs.current[seatId] = ref
          }}
          numberOfCards={numberOfCards}
          fanCardOpen={values.fanCardOpen}
        />,
      )
    }

    return (
      <Animated.View pointerEvents={'box-none'} key={key} style={[styles.Wrapper, values.style]}>
        {dealCards}
      </Animated.View>
    )
  })

  return <>{components}</>
})
