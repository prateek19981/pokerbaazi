import * as React from 'react'
import { forwardRef, FunctionComponent, memo, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { IconCard } from '@components'
import { DealCardsProps } from './block-deal-cards.props'
import { styles, cardWidth } from './block-deal-cards.styles'
import { useRequestAnimationFrames, useAnimatedValue, Device, timingAnimation } from '@utils'

const DEALING_DURATION = 150
const OPEN_DURATION = 250
const CLOSE_DURATION = 250
const RESET_DURATION = 250
const HIGHLIGHT_DURATION = 200

const CardDeal: FunctionComponent<any> = memo(props => {
  const { id, seat, visibleToggle, visibleCount, position, face, dealing, numberOfCards, cardNumber } = props

  const marging = 12.5 * Device.tableScale
  const center = ((marging * numberOfCards) / 2) + (cardWidth - marging)

  const anim = useMemo(() => {
    const from = Animated.divide(id, visibleCount)
    const to = Animated.divide(Animated.add(id, 1), visibleCount)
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
    const isVisible = Animated.multiply(seat.visible, visibleToggle)
    const notCurrenUser = Animated.subtract(1, seat.isCurrenUser)

    const translateY = Animated.add(Animated.multiply(move, position.y), 0)
    const translateX = Animated.subtract(
      Animated.multiply(move, position.x),
      Animated.multiply(isOpen,
        Animated.subtract(
          Animated.multiply(notCurrenUser, center),
          cardNumber * marging
        )
      )
    )

    const opacity = Animated.multiply(
      Animated.multiply(isVisible, move),
      isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [1, 0, 1],
      }),
    )

    const deg = cardNumber * 15
    const angle = Animated.multiply(move, Animated.subtract(1, isOpen))
    const rotate = angle.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', `${deg}deg`],
    })

    const scale = Animated.subtract(
      isOpen,
      Animated.multiply(notCurrenUser, 0.1)
    ).interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0.3, 0, 1],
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
  }, [id, visibleCount, dealing, seat, position, center, cardNumber])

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
    const [cardsUsers, setCardUsers] = useState([])
    const [cardsCurrentUser, setCardsCurrentUser] = useState([])
    const dealing = useAnimatedValue(0)
    const visibleToggle = useAnimatedValue(0)
    const visibleCount = useAnimatedValue(1)
    const dealingStatus = useRef<number>(0)

    const seats = useMemo(() => Array(numberOfSeats).fill(0).map(() => ({
      open: new Animated.Value(0),
      visible: new Animated.Value(0),
      highlight: new Animated.Value(0),
      isCurrenUser: new Animated.Value(0),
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

    const openCards = (time, cards = [], isCurrenUser = false) => {
      const closeAnims = []
      const openAnims = []
      const opens = [...(isCurrenUser ? cardsCurrentUser : cardsUsers)]

      if (dealingStatus.current < 2) {
        // console.log('[openCards] Cards not yet dealt')
        return null
      }
      onOpenAnimationStart && onOpenAnimationStart()
      cards.forEach(({ seatId, userCards = [] }) => {
        const seat = seats[seatId]
        const cards = userCards.filter((card, index) => {
          const id = seatId + index * numberOfSeats
          const meta = metadata[id]
          if (!meta || card === 'CB') {
            return false
          }
          opens[id] = card
          return true
        })

        if (seat && cards.length > 0) {
          isCurrenUser && seat.isCurrenUser.setValue(1)
          closeAnims.push(
            timingAnimation(seat.open, {
              time,
              toValue: 0.5,
              duration: CLOSE_DURATION,
            }),
          )
          openAnims.push(
            timingAnimation(seat.open, {
              time,
              toValue: 1,
              duration: OPEN_DURATION
            })
          )
        }
      })
      animationRequests.create('openCards', () => {
        Animated.parallel(closeAnims).start(() => {
          animationRequests.clear('openCards')
          isCurrenUser ? setCardsCurrentUser(opens) : setCardUsers(opens)
          animationRequests.create('openCardsList', () => {
            Animated.parallel(openAnims).start(() => {
              animationRequests.clear('openCardsList')
              onOpenAnimationEnd && onOpenAnimationEnd()
            })
          })
        })
      })
    }

    const highlightCards = (time, seatId) => {
      const seat = seats[seatId]
      if (dealingStatus.current < 2) {
        // console.log('[openCards] Cards not yet dealt')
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
        // console.log('[removeCards] Cards not yet dealt')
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

      // const anims = seats.map((seat) => timingAnimation(seat.visible, {
      //   up: false,
      //   duration: RESET_DURATION
      // }))

      animationRequests.create('resetCards', () => {
      // Animated.parallel(anims)
        timingAnimation(visibleToggle, {
          up: false,
          duration: RESET_DURATION
        }).start(() => {
          animationRequests.clear('resetCards')
          dealing.setValue(0)
          seats.forEach(seat => {
            seat.visible.setValue(0)
            seat.highlight.setValue(0)
            seat.open.setValue(0)
          })
          setCardUsers([])
          setCardsCurrentUser([])
          onResetAnimationEnd && onResetAnimationEnd()
        })
      })
    }

    const dealCards = (time, seatIndices, cards, cardUser) => {
      if (dealingStatus.current !== 0) {
        // console.log('[dealCards] Cards have already been dealt')
        return null
      }
      const cardsCount = seatIndices.length * cards
      const duration = DEALING_DURATION * cardsCount

      onDealAnimationStart && onDealAnimationStart()
      dealingStatus.current = 1
      visibleCount.setValue(cardsCount)
      visibleToggle.setValue(1)
      seatIndices.sort().forEach((seat, index) => {
        seats[seat] && seats[seat].visible.setValue(1)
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
            cardUser && openCards(start, cardUser, true)
          }
        })
      })
    }

    useImperativeHandle(ref, () => ({ dealCards, openCards, removeCards, resetCards, highlightCards }))

    const components = useMemo(
      () =>
        metadata.map((meta, key) => {
          const cardFace = cardsCurrentUser[key] || cardsUsers[key]
          return (
            <CardDeal
              id={meta.id}
              seat={meta.seat}
              visibleToggle={visibleToggle}
              visibleCount={visibleCount}
              dealing={dealing}
              seatID={meta.seatID}
              numberOfCards={numberOfCards}
              cardNumber={meta.cardNumber}
              position={meta.position}
              face={cardFace}
              key={`CardDeal-${key}`}
            />
          )
        }),
      [metadata, cardsCurrentUser, cardsUsers, visibleCount, dealing, numberOfCards],
    )

    return <>{components}</>
  }),
  () => true,
)
