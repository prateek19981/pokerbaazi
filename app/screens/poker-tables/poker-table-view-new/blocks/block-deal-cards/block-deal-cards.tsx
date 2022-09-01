import React, { forwardRef, useRef, useImperativeHandle, Ref } from 'react'
import Animated, { useSharedValue, useAnimatedStyle, interpolate, Easing } from 'react-native-reanimated'
import { PlayerPoints } from '../../import/use-game-points'
import { BlockDealCard, BlockDealCardRef, DeckType, CardType, ALL_DECKS, ALL_CARDS } from './block-deal-card'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { styles, CARD_WIDTH, DEAL_CARD_PLAYER_OFFSET_HORIZONTAL, DEAL_CARD_OFFSET_HORIZONTAL } from './block-deal-cards.styles'
import { Device } from '@utils'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { BlockHandStrength, BlockHandStrengthRef } from './block-hand-strength/block-hand-strength'
import { animateTiming } from '../common/common'

export interface BlockDealCardsRef {
  dealCards: (animation: boolean, userSeats: any, userCurrentSeatId?: number, onFinished?: () => void) => Promise<void>
  openCards: (animation: boolean, userSeats: any, userCurrentSeatId?: number, onFinished?: () => void) => Promise<void>
  dimCards: (animation: boolean, seatId: number) => Promise<void>
  updateCards: (frontDeckType: DeckType, backDeckType: DeckType) => void
  reset: (animation: boolean) => Promise<void>
  removeCards: (animation: boolean, seatId: number) => Promise<void>
  showPercentage: (seatId: number, text: string, maxWinPercent?: boolean) => Promise<void>,
  hidePercentage: () => Promise<void>,
  bump: (animate: boolean, seatId: any) => Promise<void>
}

export interface BlockDealCardsProps {
  ref?: Ref<BlockDealCardsRef>
  duration: DURATION_TYPE
  points: PlayerPoints
  onCardPress?: (seatId: number, showCardDetails: any) => Promise<boolean>,
}

export { DeckType, CardType, ALL_DECKS, ALL_CARDS }

export const BlockDealCards: React.FunctionComponent<BlockDealCardsProps> = forwardRef((
  props: BlockDealCardsProps,
  ref: React.RefObject<BlockDealCardsRef>) => {

  const { points, duration: DURATION } = props

  const cardRefs = useRef<BlockDealCardRef[]>([])
  const handStrengthRefs = useRef<BlockHandStrengthRef[]>([])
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
        [0, 1],
        [
          DEAL_CARD_PLAYER_OFFSET_HORIZONTAL,
          // isUserCurrent.value * interpolate(coords.translateX, [-tableWidth, 0, tableWidth], [offsetPointLeft, DEAL_CARD_OFFSET_HORIZONTAL, offsetPointRight])+
          interpolate(coords.translateX, [-tableWidth, 0, tableWidth], [offsetPointLeft, DEAL_CARD_OFFSET_HORIZONTAL, offsetPointRight])
        ]
      )

      const scale = interpolate(scaleProgress.value, [0, 0.25, 1], [1, 1.35, 1])

      return {
        opacity: visible.value,
        transform: [
          { translateY: coords.translateY },
          { translateX: coords.translateX },
          { translateX: offsetPointCards * scale },
          { scale }
        ]
      }
    })

    return { open, visible, blackout, isUserCurrent, scaleProgress, style }
  })

  useImperativeHandle(ref, () => ({

    dealCards: async (animation, userSeats = [], userCurrentSeatId, onFinished) => {

      console.log('  dealCards/userSeats: ', userSeats, userCurrentSeatId)

      const seatIds = userSeats.map((seat: any) => seat.seatId).sort()

      console.log('  dealCards/seatIds: ', seatIds)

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
          cardRef.setPosition({ y: coords.translateY, x: coords.translateX })
        })
      })

      const end = () => onFinished && onFinished()

      if (animation) {
        await animateTiming(dealing, 1, { duration, easing: Easing.linear }, end)
      } else {
        dealing.value = 1
        end()
      }

    },

    openCards: async (animation = true, userSeats = [], userCurrentSeatId = -1, onFinished) => {

      console.log('  openCards/userSeats: ', userSeats, userCurrentSeatId)

      const openSeats = userSeats.reduce((total, info) => {
        const length = info.cards.filter(card => card !== 'CB').length
        return !length ? total : total.concat({ cards: info.cards, seatId: info.seatId })
      }, [])

      console.log('  openCards/openSeats: ', openSeats, !openSeats.length ? '===== RETURN' : 'opening...')

      if (!openSeats.length) return

      const duration = DURATION.DEAL_CARDS_OPEN + DURATION.DEAL_CARDS_OPEN

      const promises = userSeats.map(async info => {
        const seat = seatValues[info.seatId]
        const numberOfCards = info.cards.length
        const numberOfBacks = info.cards.filter((card) => (card === 'CB')).length

        if (seat.open.value) return

        if (numberOfCards === numberOfBacks || seat.open.value) return

        seat.visible.value = 1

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
          // cardRef.setCard(card)
        })
      })

      const end = () => onFinished && onFinished()

      const update = () => {
        openSeats.forEach(info => {
          info.cards.forEach((card, index) => {
            const cardId = info.seatId + index * points.numberOfSeats
            const cardRef = cardRefs.current[cardId]
            cardRef.setCard(card)
          })
        })

        seat.visible.value = 1

        if (animation) {
          await animateTiming(seat.open, 0.5, { duration }, update)
          await animateTiming(seat.open, 1, { duration })
          return null
        }

        await Promise.all(openSeats.map(async (info) => {
          const seat = seatValues[info.seatId]
          if (seat.open.value) return null
          await animateTiming(seat.open, 0.5, { duration }, update)
          await animateTiming(seat.open, 1, { duration }, end)
        }))

      } else {
        update()
        openSeats.forEach((info) => {
          const seat = seatValues[info.seatId]
          if (seat.open.value) return null
          seat.open.value = 1
        })
        end()
      }

    },

    bump: async (animate = true, userSeats = []): Promise<void> => {

      const duration = 1000
      const delay = DURATION.BANK_CHIPS_WIN * 0.6

      await Promise.all(
        userSeats.map(async (user: any) => {
          const seat = seatValues[user.seatId]

          if (!seat) return

          seat.scaleProgress.value = 0

          await animateTiming(seat.scaleProgress, 1, animate && { delay, duration, easing: Easing.bounce })
        })
      )

    },

    removeCards: async (animation = true, seatId: number) => {

      const duration = DURATION.DEAL_CARDS_REMOVE
      const seat = seatValues[seatId]

      if (!seat) return

      const end = () => {
        seat.open.value = 0
        seat.visible.value = 0
        seat.blackout.value = 0
        seat.isUserCurrent.value = 0
      }
      if (animation) {
        await animateTiming(seat.visible, 0, { duration }, end)
      } else {
        seat.visible.value = 0
        end()
      }

    },

    reset: async (animation = true) => {

      console.log('  reset/animation: ', animation)

      const duration = DURATION.RESET
      await Promise.all(
        seatValues.map(async (seat) => {
          const end = () => {
            seat.open.value = 0
            seat.visible.value = 0
            seat.blackout.value = 0
            seat.isUserCurrent.value = 0
            return null
          }
          if (animation) {
            // seat.visible.value = withTiming(0, { duration }, () => runOnJS(end)())
            await animateTiming(seat.visible, 0, { duration }, end)
          } else {
            seat.visible.value = 0
            end()
          }
        }).concat(
          handStrengthRefs.current.map((percentage) => percentage.reset(animation))
        )
      )
      dealing.value = 0

    },

    dimCards: async (animation = true, seatId) => {
      const duration = DURATION.DEAL_CARDS_DIM
      const seat = seatValues[seatId]

      if (!seat) return

      if (animation) {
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

    showPercentage: async (seatId, text, maxWinPercent, animation = true) => {
      const percentage = handStrengthRefs.current[seatId]
      const seat = seatValues[seatId]
      if (!seat || !percentage || seat.open.value !== 1) return

      await percentage.show(text, !!seat.isUserCurrent.value, maxWinPercent, animation)
    },

    hidePercentage: async (animation = true) => {
      await Promise.all(
        handStrengthRefs.current.map((percentage) => percentage.hide(animation))
      )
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
          seatId={seatId}
          cardIndex={cardIndex}
          numberOfCards={points.numberOfCards}
          numberOfSeats={points.numberOfSeats}
          dealing={dealing}
          seatOpen={seat.open}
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

    return (<Animated.View pointerEvents={'none'} key={key} style={[styles.Wrapper, values.style]}>{cards}</Animated.View>)
  })

  return (<>{components}</>)
})
