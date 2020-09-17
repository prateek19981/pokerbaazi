import * as React from 'react'
import { forwardRef, FunctionComponent, memo, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { IconCard } from '@components'
import { DealCardProps, DealCardsProps } from './block-deal-cards.props'
import { styles } from './block-deal-cards.styles'
import { useRequestAnimationFrames, useAnimatedValue, timingAnimation } from '@utils'

const DEALING_DURATION = 150
const OPEN_DURATION = 250
const CLOSE_DURATION = 250
const RESET_DURATION = 250
const HIGHLIGHT_DURATION = 200

const CardDeal: FunctionComponent<any> = memo(props => {
  const { id, seat, visibles, position, face, dealing, cardNumber } = props

  const anim = useMemo(() => {
    const from = Animated.divide(id, visibles)
    const to = Animated.divide(Animated.add(id, 1), visibles)
    const move = Animated.divide(Animated.subtract(dealing, from), Animated.subtract(to, from)).interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    })

    const moveEnd = move.interpolate({
      inputRange: [0, 0.9, 1],
      outputRange: [0, 0, 1],
    })

    const isOpen = Animated.multiply(seat.visible, Animated.multiply(moveEnd, seat.open))
    const translateX = Animated.add(Animated.multiply(move, position.x), Animated.multiply(isOpen, cardNumber * 12.5))
    const translateY = Animated.add(Animated.multiply(move, position.y), Animated.multiply(isOpen, -10))
    const angle = Animated.multiply(move, Animated.subtract(1, isOpen))
    const opacity = Animated.multiply(
      Animated.multiply(seat.visible, move),
      isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [1, 0, 1],
      }),
    )

    const deg = cardNumber * 15
    const rotate = angle.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', `${deg}deg`],
    })

    const scale = isOpen.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0.5, 0, 1],
    })

    return {
      highlight: {
        transform: [{ translateX }, { translateY }, { translateY: +10 }, { rotate }, { translateY: -10 }, { scale }],
        opacity: Animated.multiply(isOpen, seat.highlight).interpolate({
          inputRange: [0, 1],
          outputRange: [0, 0.7],
          extrapolate: 'clamp',
        }),
      },
      card: {
        transform: [{ translateX }, { translateY }, { translateY: +10 }, { rotate }, { translateY: -10 }, { scale }],
        opacity,
      },
    }
  }, [id, visibles, dealing, seat.visible, seat.open, seat.highlight, position.x, position.y, cardNumber])

  return (
    <>
      <Animated.View style={[styles.Container, styles.Highlight, anim.highlight]} />
      <Animated.View style={[styles.Container, anim.card]}>
        <IconCard style={styles.Card} card={face || 'BK'} />
      </Animated.View>
    </>
  )
})

export const BlockDealCards: FunctionComponent<DealCardsProps> = memo(
  forwardRef((props, ref) => {
    const {
      points,
      numberOfSeats,
      numberOfCards,
      onOpenAnimationStart,
      onOpenAnimationEnd,
      onHighlightAnimationStart,
      onHighlightAnimationEnd,
      onRemoveAnimationStart,
      onRemoveAnimationEnd,
      onResetAnimationStart,
      onResetAnimationEnd,
      onDealAnimationStart,
      onDealAnimationEnd,
    } = props

    const animationRequests = useRequestAnimationFrames()
    const [openCardList, setOpen] = useState([])
    const dealing = useAnimatedValue(0)
    const visibles = useAnimatedValue(1)
    const dealingStatus = useRef<number>(0)
    const cardBack = ['CB', 'BK']

    const seats = useMemo(() => Array(numberOfSeats).fill(0).map(() => ({
      open: new Animated.Value(0),
      visible: new Animated.Value(0),
      highlight: new Animated.Value(0),
    })), [numberOfSeats])

    const metadata = useMemo(
      () => {
        return Array(numberOfCards * numberOfSeats)
          .fill(0)
          .map((_, id) => {
            const seatID = id % numberOfSeats
            return {
              seatID,
              seat: seats[seatID],
              id: new Animated.Value(0),
              cardNumber: Math.floor(id / numberOfSeats),
              position: points.playerCards[seatID],
            }
          })
      },
      [numberOfCards, numberOfSeats, points.playerCards, seats],
    )

    const openCards = (time, opens = []) => {
      const newOpenList = [...openCardList]
      const closeList = []
      const openList = []
      const highlights = []
      const closeValue = 0.5
      const openValue = 1

      if (dealingStatus.current < 2) {
        console.log('[openCards] Cards not yet dealt')
        return null
      }
      onOpenAnimationStart && onOpenAnimationStart()
      opens.forEach(({ seatId, bestHandCards = [], userCards = [] }) => {
        const seat = seats[seatId]
        if (seat) {
          closeList.push(
            timingAnimation(seat.open, {
              time,
              toValue: closeValue,
              duration: CLOSE_DURATION,
            }),
          )
          openList.push(
            timingAnimation(seat.open, {
              time,
              toValue: openValue,
              duration: OPEN_DURATION
            })
          )
        }

        userCards.forEach((card, index) => {
          const id = seatId + index * numberOfSeats
          const meta = metadata[id]
          if (!meta || cardBack.includes(card)) {
            return null
          }
          newOpenList[id] = card
        })
      })
      animationRequests.create('openCards', () => {
        Animated.parallel(closeList).start(() => {
          animationRequests.clear('openCards')
          setOpen(newOpenList)
          requestAnimationFrame(() => {
            Animated.parallel(openList).start(({ finished }) => {
              onOpenAnimationEnd && onOpenAnimationEnd()
              finished && Animated.parallel(highlights).start()
            })
          })
        })
      })
    }

    const highlightCards = (time, seatId) => {
      const seat = seats[seatId]
      if (dealingStatus.current < 2) {
        console.log('[openCards] Cards not yet dealt')
        return null
      }
      onHighlightAnimationStart && onHighlightAnimationStart()
      if (!seat) {
        return null
      }
      animationRequests.create('status', () => {
        timingAnimation(seat.highlight, {
          time,
          duration: HIGHLIGHT_DURATION,
          easing: Easing.linear,
        }).start(() => onHighlightAnimationEnd && onHighlightAnimationEnd())
      })
    }

    const removeCards = (time, seatId) => {
      const seat = seats[seatId]
      if (dealingStatus.current < 2) {
        console.log('[removeCards] Cards not yet dealt')
        return null
      }
      onRemoveAnimationStart && onRemoveAnimationStart()
      if (!seats[seatId]) {
        return null
      }
      animationRequests.create('removeCards', () => {
        timingAnimation(seat.visible, {
          time,
          up: false,
          duration: RESET_DURATION
        }).start(() => {
          animationRequests.clear('removeCards')
          seat.highlight.setValue(0)
          seat.open.setValue(0)
          onRemoveAnimationEnd && onRemoveAnimationEnd()
        })
      })
    }

    const resetCards = () => {
      dealingStatus.current = 0
      onResetAnimationStart && onResetAnimationStart()

      const anims = seats.map((seat) => timingAnimation(seat.visible, {
        up: false,
        duration: RESET_DURATION
      }))

      animationRequests.create('resetCards', () => {
        Animated.parallel(anims).start(() => {
          animationRequests.clear('resetCards')
          dealing.setValue(0)
          seats.forEach(meta => {
            meta.highlight.setValue(0)
            meta.open.setValue(0)
          })
          setOpen([])
          onResetAnimationEnd && onResetAnimationEnd()
        })
      })
    }

    const dealCards = (time, seatIndices, cards, cardUser) => {
      if (dealingStatus.current !== 0) {
        console.log('[dealCards] Cards have already been dealt')
        return null
      }
      const cardsCount = seatIndices.length * cards
      const duration = DEALING_DURATION * cardsCount

      onDealAnimationStart && onDealAnimationStart()
      dealingStatus.current = 1
      visibles.setValue(cardsCount)
      const indices = seatIndices.sort()
      indices.sort().forEach((seat) => {
        seats[seat] && seats[seat].visible.setValue(1)
      })
      indices.sort().forEach((seat, index) => {
        Array(cards)
          .fill(0)
          .map((_, card) => {
            const id = seat + card * numberOfSeats
            const meta = metadata[id]
            if (meta) {
              meta.id.setValue(index + card * seatIndices.length)
            }
          })
      })

      animationRequests.create('dealCards', () => {
        timingAnimation(dealing, {
          time,
          duration,
          easing: Easing.linear,
        }).start(({ finished }) => {
          animationRequests.clear('dealCards')
          onDealAnimationEnd && onDealAnimationEnd()
          if (finished) {
            dealingStatus.current = 2
            const start = time > duration ? time - duration : 0
            cardUser && openCards(start, cardUser)
          }
        })
      })
    }

    useImperativeHandle(ref, () => ({ dealCards, openCards, removeCards, resetCards, highlightCards }))

    const components = useMemo(
      () =>
        metadata.map((meta, key) => {
          const cardFace = openCardList[key]
          return (
            <CardDeal
              id={meta.id}
              seat={meta.seat}
              visibles={visibles}
              dealing={dealing}
              seatID={meta.seatID}
              cardNumber={meta.cardNumber}
              position={meta.position}
              face={cardFace}
              key={`CardDeal-${key}`}
            />
          )
        }),
      [metadata, openCardList, visibles, dealing],
    )

    return <>{components}</>
  }),
  () => true,
)
