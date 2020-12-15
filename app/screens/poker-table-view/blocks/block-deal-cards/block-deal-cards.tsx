import * as React from 'react'
import { forwardRef, FunctionComponent, memo, useImperativeHandle, useCallback, useMemo, useEffect, useRef, useState } from 'react'
import { Animated, Easing, InteractionManager, View } from 'react-native'
import { IconCard } from '@components'
import { DealCardsProps } from './block-deal-cards.props'
import { styles } from './block-deal-cards.styles'
import { Device, isNumber } from '@utils'

const trunc = v => Animated.subtract(v, Animated.modulo(v, 1))
const modo = (a, n) => Animated.subtract(a, Animated.multiply(n, trunc(Animated.divide(a, n))))

const CardDeal: FunctionComponent<any> = memo(props => {
  const {
    id,
    seat,
    visibleToggle,
    visibleCount,
    position,
    face,
    dealing,
    numberOfCards,
    cardNumber,
    highlightAll,
  } = props

  const margins = 17 * Device.tableScale
  const center = (margins * numberOfCards) / 2 + 16
  const start = 0.5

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
    const from = Animated.add(fromOfRounds, Animated.multiply(number, Animated.subtract(speed, impositionOfCard)))
    const to = Animated.add(from, Animated.add(speed, impositionOfCard))

    const move = Animated.divide(Animated.subtract(dealing, from), Animated.subtract(to, from)).interpolate({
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
    const scale = Animated.subtract(
      isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.4, 0, 1],
      }),
      Animated.multiply(Animated.multiply(notCurrentUser, isOpen), 1 - 0.85)
    )
    const translateX = Animated.subtract(
      Animated.multiply(move, position.x),
      Animated.multiply(isOpen, Animated.subtract(
        Animated.multiply(notCurrentUser, center),
        Animated.multiply(cardNumber, Animated.multiply(margins, scale))
      )),
    )

    const opacity = Animated.multiply(
      Animated.multiply(seat.dim, isOpen)
        .interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0.75],
        }),
      Animated.multiply(
        Animated.multiply(
          isVisible,
          move.interpolate({
            inputRange: [start, 1],
            extrapolate: 'clamp',
            outputRange: [0, 1],
          }),
        ),
        isOpen.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [1, 0, 1],
        }),
      ),
    )

    const offset = 15
    const initAlpha = (offset * (numberOfCards - 1)) / 2
    const deg = cardNumber * offset - initAlpha
    const angle = Animated.multiply(move, Animated.subtract(1, isOpen))
    const rotate = angle.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', `${deg}deg`],
    })

    const transform = [{ translateX }, { translateY }, { translateY: +10 }, { rotate }, { translateY: -10 }, { scale }]

    return {
      highlight: {
        transform,
        opacity: Animated.multiply(opacity, isHighlight).interpolate({
          inputRange: [0, 1],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        }),
      },
      card: {
        transform,
        opacity,
      },
    }
  }, [id, visibleCount, dealing, seat, position, center, cardNumber])

  return (
    <>
      <Animated.View style={[styles.Container, styles.Highlight, anim.highlight]} />
      <Animated.View style={[styles.Container, anim.card]}>
        <View style={styles.Shadow}>
          <IconCard style={styles.Card} card={face || 'BK'} />
        </View>
      </Animated.View>
    </>
  )
})

const useAfterInteractions = () => {
  const tasks = useRef([]).current
  useEffect(() => () => tasks.forEach(task => task.cancel()), [])
  return useCallback(cb => tasks.push(InteractionManager.runAfterInteractions(cb)), [])
}

const useRequestAnimationFrames = () => {
  const requests = useRef({}).current

  useEffect(() => {
    return () => {
      const arrRequests = Object.keys(requests)

      if (arrRequests.length) {
        arrRequests.forEach(key => {
          cancelAnimationFrame(requests[key])
        })
      }
    }
  }, [])

  const clear = useCallback(name => {
    if (requests[name]) {
      cancelAnimationFrame(requests[name])
      requests[name] = null
    }

  }, [])

  const create = useCallback((name, cb) => {
    requests[name] = requestAnimationFrame(cb)
  }, [])

  return {
    clear,
    create,
  }
}

export const BlockDealCards: FunctionComponent<DealCardsProps> = memo(
  forwardRef((props, ref) => {
    const {
      points,
      duration,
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
    const createAfterInteractions = useAfterInteractions()

    const [cardsUsers, setCardUsers] = useState([])

    const dealing = useRef(new Animated.Value(0)).current
    const visibleToggle = useRef(new Animated.Value(0)).current
    const visibleCount =  useRef(new Animated.Value(1)).current
    const highlightAll = useRef(new Animated.Value(1)).current
    const dealingStatus = useRef<number>(0)
    const isOpen = cardId => !!cardsUsers[cardId]
    const animations = useRef({
      reset: null,
      deal: null
    }).current

   // const afterInteractions = useRef().current


    const seats = useMemo(
      () =>
        Array(points.numberOfSeats)
          .fill(0)
          .map(() => ({
            open: new Animated.Value(0),
            visible: new Animated.Value(0),
            dim: new Animated.Value(0),
            isCurrentUser: new Animated.Value(0),
            highlight: new Animated.Value(0),
          })),
      [points.numberOfSeats],
    )

    const metadata = useMemo(() => {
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
    }, [points.numberOfCards, points.numberOfSeats, points.playerCards, seats])

    const cardUsersMerge = cards => {
      createAfterInteractions(() => {
        setCardUsers(oldCards => {
          const newCards = [...oldCards]
          cards.forEach((card, id) => {
            newCards[id] = card
          })
          return newCards
        })
      })
    }

    const cleanCards = () => {
      createAfterInteractions(() => {
        setCardUsers([])
      })
      dealing.setValue(0)
      highlightAll.setValue(0)
      seats.forEach(seat => {
        seat.dim.setValue(0)
        seat.visible.setValue(0)
        seat.open.setValue(0)
        seat.highlight.setValue(0)
      })
    }

    const openCards = (time, userSeats = [], userCurrentSeatId = -1) => {
      const scaleAnims = []
      const openAnims = []
      const opens = [...cardsUsers]
      if (dealingStatus.current < 2) {
        return null
      }

      userSeats.forEach(({ seatId, cards = [] }) => {
        const seat = seats[seatId]
        const userCards = cards.filter((card, index) => {
          const id = seatId + index * points.numberOfSeats
          const meta = metadata[id]
          if (!meta || card === 'CB' || isOpen(id)) {
            return false
          }

          opens[id] = card
          return true
        })

        if (seat && userCards.length > 0) {
          seatId === userCurrentSeatId && seat.isCurrentUser.setValue(1)
          if (isNumber(time) && time < duration.DEAL_CARDS_SCALE) {
            time > 0 && seat.open.setValue(time / duration.DEAL_CARDS_SCALE / 0.5)
            scaleAnims.push(
              Animated.timing(seat.open, {
                toValue: 0.5,
                duration: duration.DEAL_CARDS_SCALE - time,
                useNativeDriver: true,
                easing: Easing.linear,
              }),
            )
          } else {
            seat.open.setValue(0.5)
          }

          const durationCards = duration.DEAL_CARDS_OPEN + (duration.DEAL_CARDS_OPEN - time)

          if (isNumber(time) && time < durationCards) {
            time > 0 && seat.open.setValue(time / durationCards)
            openAnims.push(
              Animated.timing(seat.open, {
                toValue: 1,
                duration: durationCards - time,
                useNativeDriver: true,
                easing: Easing.linear,
              }),
            )
          } else {
            seat.open.setValue(1)
          }
        }
      })

      const _open = () => {
        if (!opens.length) {
          return null
        }
        cardUsersMerge(opens)
        animationRequests.create('openCardsList', () => {
          Animated.parallel(openAnims).start(() => {
            animationRequests.clear('openCardsList')
            onOpenAnimationEnd && onOpenAnimationEnd()
          })
        })
      }

      if (scaleAnims.length) {
        onOpenAnimationStart && onOpenAnimationStart()
        Animated.parallel(scaleAnims).start(() => {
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
      if (isNumber(time) && time < duration.DEAL_CARDS_HIGHLIGHT) {
        onHighlightAnimationStart && onHighlightAnimationStart()
        animationRequests.create('status', () => {
          time > 0 && highlightAll.setValue(time / duration.DEAL_CARDS_HIGHLIGHT)
          Animated.timing(highlightAll, {
            toValue: 1,
            duration: duration.DEAL_CARDS_HIGHLIGHT - time,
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
      if (isNumber(time) && time < duration.DEAL_CARDS_REMOVE) {
        onRemoveAnimationStart && onRemoveAnimationStart()
        animationRequests.create('removeCards', () => {
          const start = 1 - time / duration.DEAL_CARDS_REMOVE
          time > 0 && seat.visible.setValue(start)

          Animated.timing(seat.visible, {
            toValue: 0,
            duration: duration.DEAL_CARDS_REMOVE - time,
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

    const resetCards = time => {

      dealingStatus.current = 0
      onResetAnimationStart && onResetAnimationStart()
      cleanCards()
      animations.reset = Animated.timing(visibleToggle, {
        toValue: 0,
        duration: duration.DEAL_CARDS_RESET - time,
        useNativeDriver: true,
        easing: Easing.linear,
      })
      animations.reset.start(() => {
        animations.reset = null
        onResetAnimationEnd && onResetAnimationEnd()
      })

    }

    const dealCards = (time, userSeats = [], userCurrentSeatId) => {
      if (dealingStatus.current !== 0) {
        return null
      }

      if (animations.reset) {
        animations.reset.stop()
        animations.reset = null
        cleanCards()
      }

      const seatIndices = userSeats
        .filter((seat: any) => seat.cards.length > 0 && (userCurrentSeatId === seat.seatId || seat.state !== 'fold'))
        .map((seat: any) => seat.seatId).sort()

      if (!seatIndices.length) {
        return null
      }

      const cardsCount = seatIndices.length * points.numberOfCards
      const durationCards = duration.DEAL_CARDS_DEALING * cardsCount
      dealingStatus.current = 1
      visibleCount.setValue(cardsCount === 0 ? 1 : cardsCount)
      visibleToggle.setValue(1)

      seatIndices
        .reduce((prev, seat, index) => {
          seats[seat] && seats[seat].visible.setValue(1)
          Array(points.numberOfCards)
            .fill(0)
            .map((_, card) => {
              const id = seat + card * points.numberOfSeats
              prev.push({ id, value: index + card * seatIndices.length })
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

      if (isNumber(time) && time < durationCards) {
        animationRequests.create('dealCards', () => {
          onDealAnimationStart && onDealAnimationStart()
          time > 0 && dealing.setValue(time / durationCards)
          animations.deal = Animated.timing(dealing, {
            toValue: 1,
            duration: durationCards - time,
            useNativeDriver: true,
            easing: Easing.linear,
          })
          animations.deal.start(({ finished }) => {
            animationRequests.clear('dealCards')
            onDealAnimationEnd && onDealAnimationEnd()
            animations.deal = null
            if (finished) {
              dealingStatus.current = 2
              const start = time > durationCards ? time - durationCards : 0
              openCards(start, userSeats, userCurrentSeatId)
            }
          })
        })
      } else {
        dealingStatus.current = 2
        dealing.setValue(1)
        openCards(null, userSeats, userCurrentSeatId)
      }
    }

    const dimCards = (time, seatId) => {
      const seat = seats[seatId]
      if (dealingStatus.current < 2) {
        return null
      }
      if (!seats[seatId]) {
        return null
      }
      if (isNumber(time) && time < duration.DEAL_CARDS_DIM) {
        animationRequests.create('dimCards', () => {
          time > 0 && seat.dim.setValue(time / duration.DEAL_CARDS_DIM)

          Animated.timing(seat.dim, {
            toValue: 1,
            duration: duration.DEAL_CARDS_DIM - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            animationRequests.clear('dimCards')
            onRemoveAnimationEnd && onRemoveAnimationEnd()
          })
        })

      } else {
        seat.dim.setValue(0)
      }
    }

    useImperativeHandle(ref, () => ({ dealCards, openCards, removeCards, dimCards, resetCards, highlightCards }))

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
