import * as React from 'react'
import { forwardRef, FunctionComponent, memo, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing, InteractionManager } from 'react-native'
import { IconCard } from '@components'
import { DealCardsProps } from './block-deal-cards.props'
import { styles } from './block-deal-cards.styles'
import { Device, isNumber, useAnimatedValue, useRequestAnimationFrames } from '@utils'
import { colors } from '@theme'

const DEALING_DURATION = 75
const OPEN_DURATION = 150
const CLOSE_DURATION = 75
const RESET_DURATION = 75
const HIGHLIGHT_DURATION = 150

const trunc = (v) => Animated.subtract(v, Animated.modulo(v, 1))

const shadow = animatedValue => ({
  shadowColor: colors.palette.shadowColor,
  shadowOpacity: animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.25, 0.34],
  }),
  shadowRadius: animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [3.84, 6.27],
  }),
  shadowOffset: {
    width: 0,
    height: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [2, 5],
    }),
  },

  elevation: animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [3, 10],
  }),
})

const CardDeal: FunctionComponent<any> = memo(props => {
  const { id, seat, visibleToggle, visibleCount, position, face, dealing, numberOfCards, cardNumber, highlightAll } = props

  const margins = 12.5 * Device.tableScale
  const center = ((margins * numberOfCards) / 2) + 16
  const start = 0.5
  const modo = (a, n) => Animated.subtract(a, Animated.multiply(n, trunc(Animated.divide(a, n))))
  const anim = useMemo(() => {
    const numberOfSeats = Animated.divide(visibleCount, numberOfCards)
    const number = modo(id, numberOfSeats)
    const numberOfRounds = Animated.divide(visibleCount, numberOfSeats)
    const currentOfRounds = trunc(Animated.divide(id, numberOfSeats))
    const lengthOfRounds = Animated.divide(1, numberOfRounds)
    const impositionOfRounds = Animated.multiply(lengthOfRounds, 0.85) // %
    const fromOfRounds = Animated.multiply(Animated.subtract(lengthOfRounds, impositionOfRounds), currentOfRounds)
    const speed = Animated.divide(Animated.add(lengthOfRounds, impositionOfRounds), numberOfSeats)
    const impositionOfCard = Animated.multiply(speed, 0.5) // %
    const from = Animated.add(
      fromOfRounds,
      Animated.multiply(number,
        Animated.subtract(speed, impositionOfCard)
      )
    )
    const to = Animated.add(
      from,
      Animated.add(speed, impositionOfCard)
    )

    const move = Animated.divide(Animated.subtract(dealing, from), Animated.subtract(to, from))
      .interpolate({
        inputRange: [0, 1],
        outputRange: [start, 1],
        extrapolate: 'clamp',
      })
    const moveEnd = move.interpolate({
      inputRange: [0, 0.9, 1],
      outputRange: [0, 0, 1],
    })

    const isOpen = Animated.multiply(moveEnd, seat.open)
    const isVisible = Animated.multiply(seat.visible, visibleToggle)
    const notCurrentUser = Animated.subtract(1, seat.isCurrentUser)
    const isHighlight = Animated.multiply(Animated.multiply(highlightAll, seat.highlight), isOpen)

    const translateY = Animated.add(Animated.multiply(move, position.y), 0)
    const translateX = Animated.subtract(
      Animated.multiply(move, position.x),
      Animated.multiply(isOpen,
        Animated.subtract(
          Animated.multiply(notCurrentUser, center),
          cardNumber * margins
        )
      )
    )

    const opacity = Animated.multiply(
      Animated.multiply(isVisible, move.interpolate({
        inputRange: [start, 1],
        outputRange: [0, 1],
        extrapolate: 'clamp',
      })),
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
      isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.4, 0, 1],
      }),
      Animated.multiply(Animated.multiply(notCurrentUser, isOpen), (1 - 0.85))
    )
    const animatedShadow = move.interpolate({
      inputRange: [start, 0.5 + (start / 2), 1],
      outputRange: [0, 1, 0],
      extrapolate: 'clamp',
    })

    return {
      highlight: {
        transform: [{ translateX }, { translateY }, { translateY: +10 }, { rotate }, { translateY: -10 }, { scale }],
        opacity: Animated.multiply(opacity, isHighlight).interpolate({
          inputRange: [0, 1],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        }),
      },
      shadow: animatedShadow,
      card: {
        transform: [{ translateX }, { translateY }, { translateY: +10 }, { rotate }, { translateY: -10 }, { scale }],
        opacity,
      },
    }
  }, [id, visibleCount, dealing, seat, position, center, cardNumber])

  return (
    <>
      <Animated.View style={[styles.Container, styles.Highlight, anim.highlight]} />
      <Animated.View style={[styles.Container, anim.card, shadow(anim.shadow)]}>
        <IconCard style={styles.Card} card={face || 'BK'} />
      </Animated.View>
    </>
  )
})

export const BlockDealCards: FunctionComponent<DealCardsProps> = memo(
  forwardRef((props, ref) => {
    const {
      points,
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

    const dealing = useAnimatedValue(0)
    const visibleToggle = useAnimatedValue(0)
    const visibleCount = useAnimatedValue(1)
    const highlightAll = useAnimatedValue(1)
    const dealingStatus = useRef<number>(0)
    const isOpen = cardId => !!(cardsUsers[cardId])

    const seats = useMemo(() => Array(points.numberOfSeats).fill(0).map(() => ({
      open: new Animated.Value(0),
      visible: new Animated.Value(0),
      isCurrentUser: new Animated.Value(0),
      highlight: new Animated.Value(0),
    })), [points.numberOfSeats])

    const metadata = useMemo(
      () => {
        return Array(points.numberOfCards * points.numberOfSeats)
          .fill(0)
          .map((_, id) => {
            const seatID = id % points.numberOfSeats
            return {
              seatID,
              seat: seats[seatID],
              id: new Animated.Value(0),
              cardNumber: Math.floor(id / points.numberOfSeats),
              position: points.playerCards[seatID],

            }
          })
      },
      [points.numberOfCards, points.numberOfSeats, points.playerCards, seats],
    )

    const cardUsersMerge = (cards) => {
      InteractionManager.runAfterInteractions(() => {
        setCardUsers(oldCards => {
          const newCards = [...oldCards]
          cards.forEach((card, id) => {
            newCards[id] = card
          })
          return newCards
        })
      })
    }
    const openCards = (time, cards = [], isCurrentUser = false) => {
      const closeAnims = []
      const openAnims = []
      const opens = [...cardsUsers]
      if (dealingStatus.current < 2) {
        return null
      }

      cards.forEach(({ seatId, userCards = [] }) => {
        const seat = seats[seatId]
        const cards = userCards.filter((card, index) => {
          const id = seatId + index * points.numberOfSeats
          const meta = metadata[id]
          if (!meta || card === 'CB' || isOpen(id)) {
            return false
          }

          opens[id] = card
          return true
        })

        if (seat && cards.length > 0) {
          isCurrentUser && seat.isCurrentUser.setValue(1)
          if (isNumber(time) && time < CLOSE_DURATION) {
            time > 0 && seat.open.setValue(time / CLOSE_DURATION / 0.5)
            closeAnims.push(
              Animated.timing(seat.open, {
                toValue: 0.5,
                duration: CLOSE_DURATION - time,
                useNativeDriver: true,
                easing: Easing.linear,
              }),
            )
          } else {
            seat.open.setValue(0.5)
          }

          const duration = OPEN_DURATION + (CLOSE_DURATION - time)

          if (isNumber(time) && time < duration) {
            time > 0 && seat.open.setValue(time / duration)
            openAnims.push(
              Animated.timing(seat.open, {
                toValue: 1,
                duration: duration - time,
                useNativeDriver: true,
                easing: Easing.linear,
              })
            )
          } else {
            seat.open.setValue(1)
          }
        }
      })

      const _open = () => {
        InteractionManager.runAfterInteractions(() => {
          cardUsersMerge(opens)
        })
        animationRequests.create('openCardsList', () => {
          Animated.parallel(openAnims).start(() => {
            animationRequests.clear('openCardsList')
            onOpenAnimationEnd && onOpenAnimationEnd()
          })
        })
      }

      if (closeAnims.length) {
        onOpenAnimationStart && onOpenAnimationStart()
        Animated.parallel(closeAnims)
          .start(() => {
            animationRequests.clear('openCards')
            _open()
          })
      } else {
        _open()
      }
    }

    const highlightCards = (time, cards) => {
      if (dealingStatus.current < 2) {
        return null
      }
      cards.forEach(({ seatId, userCards = [], winCards }) => {
        const seat = seats[seatId]
        userCards.forEach(card => {
          if (seat && winCards && winCards.length > 0 && winCards.indexOf(card)) {
            !!seat.highlight && seat.highlight.setValue(1)
          }
        })
      })
      if (isNumber(time) && time < HIGHLIGHT_DURATION) {
        onHighlightAnimationStart && onHighlightAnimationStart()
        animationRequests.create('status', () => {
          time > 0 && highlightAll.setValue(time / HIGHLIGHT_DURATION)
          Animated.timing(highlightAll, {
            toValue: 1,
            duration: HIGHLIGHT_DURATION - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => onHighlightAnimationEnd && onHighlightAnimationEnd())
        })
      } else {
        highlightAll.setValue(1)
      }
    }

    const removeCards = (time, seatId) => {
      const seat = seats[seatId]
      if (dealingStatus.current < 2) {
        return null
      }
      if (!seats[seatId]) {
        return null
      }
      if (isNumber(time) && time < RESET_DURATION) {
        onRemoveAnimationStart && onRemoveAnimationStart()
        animationRequests.create('removeCards', () => {
          const start = 1 - (time / RESET_DURATION)
          time > 0 && seat.visible.setValue(start)

          Animated.timing(seat.visible, {
            toValue: 0,
            duration: RESET_DURATION - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            animationRequests.clear('removeCards')
            seat.highlight.setValue(0)
            seat.open.setValue(0)
            onRemoveAnimationEnd && onRemoveAnimationEnd()
          })
        })
      } else {
        seat.visible.setValue(0)
      }
    }

    const resetCards = (time) => {
      dealingStatus.current = 0
      onResetAnimationStart && onResetAnimationStart()
      animationRequests.create('resetCards', () => {
        Animated.timing(visibleToggle, {
          toValue: 0,
          duration: RESET_DURATION - time,
          useNativeDriver: true,
          easing: Easing.linear
        }).start(() => {
          animationRequests.clear('resetCards')
          dealing.setValue(0)
          highlightAll.setValue(0)
          seats.forEach(seat => {
            seat.visible.setValue(0)
            seat.open.setValue(0)
            seat.highlight.setValue(0)
          })
          setCardUsers([])
          onResetAnimationEnd && onResetAnimationEnd()
        })
      })
    }

    const dealCards = (time, seatIndices, cards, cardUser = []) => {
      if (dealingStatus.current !== 0) {
        return null
      }
      const cardsCount = seatIndices.length * cards
      const duration = DEALING_DURATION * cardsCount
      dealingStatus.current = 1
      visibleCount.setValue(cardsCount === 0 ? 1 : cardsCount)
      visibleToggle.setValue(1)

      seatIndices
        .sort()
        .reduce((prev, seat, index) => {
          seats[seat] && seats[seat].visible.setValue(1)
          Array(cards).fill(0).map((_, card) => {
            const id = seat + card * points.numberOfSeats
            prev.push({ id, value: index + card * seatIndices.length, })
          })
          return prev
        }, [])
        .sort((a, b) => a.value - b.value)
        .map(({ id, value }) => {
          const meta = metadata[id]
          if (meta) {
            meta.id.setValue(value)
          }
        })

      if (isNumber(time) && time < duration) {
        animationRequests.create('dealCards', () => {
          onDealAnimationStart && onDealAnimationStart()
          time > 0 && dealing.setValue(time / duration)
          Animated.timing(dealing, {
            toValue: 1,
            duration: duration - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(({ finished }) => {
            animationRequests.clear('dealCards')
            onDealAnimationEnd && onDealAnimationEnd()
            if (finished) {
              dealingStatus.current = 2
              const start = time > duration ? time - duration : 0
              cardUser.length > 0 && openCards(start, cardUser, true)
            }
          })
        })
      } else {
        dealingStatus.current = 2
        dealing.setValue(1)
      }
    }

    useImperativeHandle(ref, () => ({ dealCards, openCards, removeCards, resetCards, highlightCards }))

    const components = useMemo(
      () =>
        metadata.map((meta, key) => {
          const cardFace = cardsUsers[key]
          return (
            <CardDeal
              id={meta.id}
              seat={meta.seat}
              visibleToggle={visibleToggle}
              visibleCount={visibleCount}
              dealing={dealing}
              seatID={meta.seatID}
              numberOfSeats={points.numberOfSeats}
              numberOfCards={points.numberOfCards}
              cardNumber={meta.cardNumber}
              position={meta.position}
              highlightAll={highlightAll}
              face={cardFace}
              key={`CardDeal-${key}`}
            />
          )
        }),
      [metadata, cardsUsers, visibleCount, dealing, points.numberOfCards],
    )

    return <>{components}</>
  }),
  () => true,
)
