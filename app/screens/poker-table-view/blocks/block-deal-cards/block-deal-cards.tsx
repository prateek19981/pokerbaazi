import * as React from 'react'
import {
  forwardRef,
  FunctionComponent,
  memo,
  useImperativeHandle,
  useCallback,
  useMemo,
  useEffect,
  useRef,
} from 'react'
import { Animated, Easing, InteractionManager, View } from 'react-native'
import { IconCard } from '@components'
import { DealCardsProps } from './block-deal-cards.props'
import { styles } from './block-deal-cards.styles'
import { Device, isNumber } from '@utils'

const trunc = v => Animated.subtract(v, Animated.modulo(v, 1))
const modo = (a, n) => Animated.subtract(a, Animated.multiply(n, trunc(Animated.divide(a, n))))
const useRequestAnimationFrames = () => {
  const tasks = useRef({}).current
  useEffect(() => () => Object.keys(tasks).forEach(key => cancelAnimationFrame(tasks[key])), [])
  return useCallback((name, task) => {
    tasks[name] = requestAnimationFrame(() => {
      task()
      cancelAnimationFrame(tasks[name])
      tasks[name] = null
    })
  }, [])
}

const CardDeal: FunctionComponent<any> = memo(props => {
  const {
    id,
    seat,
    cardRef,
    visibleToggle,
    visibleCount,
    position,
    dealing,
    numberOfCards,
    cardNumber,
    highlightAll,
  } = props

  const margins = 17 * Device.tableScale
  const center = (margins * numberOfCards) / 2 + 15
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
      Animated.multiply(Animated.multiply(notCurrentUser, isOpen), 1 - 0.85),
    )
    const translateX = Animated.subtract(
      Animated.multiply(move, position.x),
      Animated.multiply(isOpen, Animated.subtract(
        Animated.multiply(notCurrentUser, numberOfCards >= 5
          ? position.x.interpolate({
            inputRange: [-10, 0, 35],
            outputRange: [margins * 2, 0, center + margins],
            extrapolate: 'clamp',
          }) : center
        ),
        Animated.multiply(cardNumber, margins)
      )),
    )

    const opacity = Animated.multiply(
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
          <IconCard ref={cardRef} supportDim supportHighlight style={styles.Card} card={'BK'} />
        </View>
      </Animated.View>
    </>
  )
})

export const BlockDealCards: FunctionComponent<DealCardsProps> = memo(
  forwardRef((props, ref) => {
    const {
      points,
      duration,
      onOpenAnimationStart,
      onOpenAnimationEnd,
      onRemoveAnimationStart,
      onRemoveAnimationEnd,
      onResetAnimationStart,
      onResetAnimationEnd,
      onDealAnimationStart,
      onDealAnimationEnd,
    } = props

    const animationRequests = useRequestAnimationFrames()

    const dealing = useRef(new Animated.Value(0)).current
    const visibleToggle = useRef(new Animated.Value(0)).current
    const visibleCount = useRef(new Animated.Value(1)).current
    const highlightAll = useRef(new Animated.Value(1)).current
    const dealingStatus = useRef<number>(0)

    const animations = useRef({
      reset: null,
      deal: null,
    }).current

    const seats = useMemo(
      () =>
        Array(points.numberOfSeats)
          .fill(0)
          .map(() => ({
            open: new Animated.Value(0),
            visible: new Animated.Value(0),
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
          const cardRef = { current: null }
          return {
            seatID,
            cardRef,
            seat: seats[seatID],
            id: new Animated.Value(0),
            cardNumber: Math.floor(id / points.numberOfSeats),
            position: points.playerCards[seatID],
          }
        })
    }, [points.numberOfCards, points.numberOfSeats, points.playerCards, seats])

    const cleanCards = () => {
      dealing.setValue(0)
      highlightAll.setValue(0)
      seats.forEach(seat => {
        seat.visible.setValue(0)
        seat.open.setValue(0)
        seat.highlight.setValue(0)
      })
      metadata.forEach(meta => {
        if (meta.cardRef.current) {
          meta.cardRef.current.setDim(false, duration.DEAL_CARDS_DIM, null)
          meta.cardRef.current.setIcon('CB')
        }
      })
    }

    const setCard = (id, icon) => {
      const meta = metadata[id]
      if (meta) {
        meta.cardRef.current && meta.cardRef.current.setIcon(icon)
      }
    }

    const openCards = (time, userSeats = [], userCurrentSeatId = -1) => {
      const scaleAnims = []
      const openAnims = []
      const opens = []

      if (dealingStatus.current < 2) {
        return null
      }

      userSeats.forEach(({ seatId, cards = [] }) => {
        const seat = seats[seatId]
        const userCards = cards.filter((card, index) => {
          const id = seatId + index * points.numberOfSeats
          const meta = metadata[id]
          if (!meta || card === 'CB') {
            return false
          }

          opens.push({ id, card })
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
        if (!openAnims.length) {
          return null
        }
        opens.forEach(item => setCard(item.id, item.card))

        animationRequests('openCardsList', () => {
          Animated.parallel(openAnims).start(() => {
            onOpenAnimationEnd && onOpenAnimationEnd()
          })
        })
      }

      if (scaleAnims.length) {
        onOpenAnimationStart && onOpenAnimationStart()
        Animated.parallel(scaleAnims).start(() => {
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
      const seatIDS = cards.map(card => card.seatId)
      metadata
        .filter(meta => seatIDS.includes(meta.seatID))
        .forEach(meta => {
          meta.cardRef.current && meta.cardRef.current.setHighlight(true, duration.DEAL_CARDS_DIM, time)
        })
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
        animationRequests('removeCards', () => {
          const start = 1 - time / duration.DEAL_CARDS_REMOVE
          time > 0 && seat.visible.setValue(start)

          Animated.timing(seat.visible, {
            toValue: 0,
            duration: duration.DEAL_CARDS_REMOVE - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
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
        .map((seat: any) => seat.seatId)
        .sort()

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
        animationRequests('dealCards', () => {
          onDealAnimationStart && onDealAnimationStart()
          time > 0 && dealing.setValue(time / durationCards)
          animations.deal = Animated.timing(dealing, {
            toValue: 1,
            duration: durationCards - time,
            useNativeDriver: true,
            easing: Easing.linear,
          })
          animations.deal.start(({ finished }) => {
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

    const dimCards = (time, seatID) => {
      if (dealingStatus.current < 2) {
        return null
      }
      if (!seats[seatID]) {
        return null
      }

      metadata
        .filter(meta => meta.seatID === seatID)
        .forEach(meta => {
          meta.cardRef.current && meta.cardRef.current.setDim(true, duration.DEAL_CARDS_DIM, time)
        })
    }

    useImperativeHandle(ref, () => ({ dealCards, openCards, removeCards, dimCards, resetCards, highlightCards }))

    const components = useMemo(
      () =>
        metadata.map((meta, key) => {
          return (
            <CardDeal
              id={meta.id}
              cardRef={meta.cardRef}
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
              key={`CardDeal-${key}`}
            />
          )
        }),
      [metadata, visibleCount, dealing, points.numberOfCards],
    )

    return <>{components}</>
  }),
  () => true,
)
