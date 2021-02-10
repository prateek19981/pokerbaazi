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
import { Animated, Easing, InteractionManager, TextInput, View } from 'react-native'
import { IconCard } from '@components'
import { DealCardProps, DealCardsProps } from './block-deal-cards.props'
import { percentageWidth, styles } from './block-deal-cards.styles'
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

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

const CardDeal: FunctionComponent<DealCardProps> = memo(props => {
  const {
    id,
    seat,
    face,
    cardRef,
    visibleToggle,
    visibleCount,
    position,
    dealing,
    numberOfCards,
    cardNumber,
    percentageRef,
    showPercentage
  } = props

  const start = 0.5
  const currentPlayerOffset = 12 * Device.tableScale
  const margins = 17 * Device.tableScale
  const percentageWidth = 38 * Device.tableScale
  const percentageCenterOffset = 16 * Device.tableScale
  const centerOffset = 2 * Device.tableScale

  const center = (margins * numberOfCards) / 2 + margins
  const marginOffset = (margins * numberOfCards) + 2
  const currentUserPercentageCenterOffset = marginOffset + margins + percentageWidth - percentageCenterOffset / 2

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

    const translateY = Animated.add(Animated.multiply(move, position.y), 0) // Why to add 0 here ??
    const scale = Animated.subtract(
      isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.4, 0, 1],
      }),
      Animated.multiply(Animated.multiply(notCurrentUser, isOpen), 1 - 0.85),
    )

    const cardTranslateX = Animated.subtract(
      Animated.multiply(move, position.x),
      Animated.multiply(isOpen, Animated.subtract(
        Animated.multiply(notCurrentUser,
          numberOfCards >= 4
            ? position.x.interpolate({
              inputRange: [-10, 0, 35],
              outputRange: [2 * margins, 0, center + (numberOfCards === 4 ? 10 * Device.tableScale : margins)],
              extrapolate: 'clamp',
            })
            : center
        ),
        Animated.add(cardNumber * margins, Animated.multiply(Animated.subtract(1, notCurrentUser), currentPlayerOffset))
      ))
    )

    const percentageTranslateY = Animated.add(position.y, Animated.multiply(seat.isCurrentUser, 3))
    const percentageTranslateX = Animated.subtract(
      position.x,
      Animated.subtract(
        Animated.multiply(notCurrentUser, numberOfCards >= 4
          ? position.x.interpolate({
            inputRange: [-10, 0, 35],
            outputRange: [-marginOffset, -3.38 * marginOffset - 2 * percentageWidth - percentageCenterOffset, marginOffset + percentageCenterOffset / 2],
            extrapolate: 'clamp',
          }) : position.x.interpolate({
            inputRange: [-10, 0, 35],
            outputRange: [-marginOffset, -3.6 * marginOffset - 2 * percentageWidth + centerOffset, marginOffset + percentageCenterOffset],
            extrapolate: 'clamp',
          })
        ),
        Animated.multiply(Animated.subtract(1, notCurrentUser), currentUserPercentageCenterOffset)
      ))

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

    const cardTransform = [{ translateX: cardTranslateX }, { translateY }, { translateY: +10 }, { rotate }, { translateY: -10 }, { scale }]
    const percentageTransform = [{ translateX: percentageTranslateX }, { translateY: percentageTranslateY }]

    return {
      card: {
        transform: cardTransform,
        opacity
      },
      percentage: {
        transform: percentageTransform,
        opacity: seat.percentVisible
      }
    }
  }, [id, visibleCount, dealing, seat, position, center, cardNumber])

  return (
    <>
      {showPercentage
        ? <AnimatedTextInput
          ref={percentageRef}
          style={[styles.Input, anim.percentage]}
          editable={false}
          underlineColorAndroid={null}
        />
        : null}
      <Animated.View style={[styles.Container, anim.card]}>
        <View style={styles.Shadow}>
          <IconCard ref={cardRef} card={face.current || 'CB'} supportDim supportHighlight style={styles.Card} />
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
    const dealingStatus = useRef<number>(0)

    const animations = useRef({
      reset: null,
      deal: null,
      percentage: null,
    }).current

    const seats = useMemo(
      () =>
        Array(points.numberOfSeats)
          .fill(0)
          .map(() => ({
            open: new Animated.Value(0),
            visible: new Animated.Value(0),
            percentVisible: new Animated.Value(0),
            isCurrentUser: new Animated.Value(0),
          })),
      [points.numberOfSeats],
    )

    const metadata = useMemo(() => {
      return Array(points.numberOfCards * points.numberOfSeats)
        .fill(0)
        .map((_, id) => {

          const seatID = id % points.numberOfSeats
          const cardNumber = Math.floor(id / points.numberOfSeats)
          const cardRef = { current: null }
          const percentageRef: {current: TextInput} = { current: null }
          const face = { current: null }

          const setCard = (icon?: string, cardType?: string) => {
            if (cardRef.current) {
              face.current = icon
              cardRef.current.setIcon(icon || 'CB', cardType)
            }
          }

          const updateDeckType = (cardType: string) => {
            if (cardRef.current) {
              cardRef.current.setDeckType(cardType)
            }
          }

          return {
            seatID,
            cardRef,
            percentageRef,
            setCard,
            updateDeckType,
            face,
            cardNumber,
            showPercentage: cardNumber === 0,
            seat: seats[seatID],
            id: new Animated.Value(0),
            position: points.playerCards[seatID],
          }
        })

    }, [points.numberOfCards, points.numberOfSeats, points.playerCards, seats])

    const cleanCards = () => {
      dealing.setValue(0)
      seats.forEach(seat => {
        seat.visible.setValue(0)
        seat.open.setValue(0)
      })
      metadata.forEach(meta => {
        if (meta.cardRef.current) {
          meta.cardRef.current.setDim(false, duration.DEAL_CARDS_DIM, null)
          meta.cardRef.current.setHighlight(false, duration.DEAL_CARDS_DIM, null)
          meta.setCard(null)
        }
      })
    }

    const openCards = (time, userSeats = [], userCurrentSeatId = -1, frontDeckType: string) => {
      if (dealingStatus.current < 2) {
        return null
      }

      const durationCards = duration.DEAL_CARDS_OPEN + (duration.DEAL_CARDS_OPEN - time)
      const openSeats = userSeats.reduce((total, info) => {
        const meta = seats[info.seatId]
        const cards = info.cards.map((face: string, index: number) => {
          const cardId = info.seatId + index * points.numberOfSeats
          return {
            face,
            cardId,
            meta: metadata[cardId],
            seatId: info.seatId,
          }
        })
          .filter(card => card.meta && !card.meta.face.current && card.face !== 'CB')

        return (!cards.length || !meta)
          ? total
          : total.concat({
            cards,
            meta,
            seatId: info.seatId,
            current: info.seatId === userCurrentSeatId,
          })
      }, [])

      openSeats.reduce((total, { current, cards, meta }) => {
        current && meta.isCurrentUser.setValue(1)
        return total.concat(cards)
      }, [])
        .forEach(({ meta, face }) => { meta.setCard(face, frontDeckType) })

      const open = () => {

        if (isNumber(time) && time < durationCards) {
          const anims = openSeats.map(
            ({ meta }) => {
              time > 0 && meta.open.setValue(time / durationCards)
              return Animated.timing(meta.open, {
                toValue: 1,
                duration: durationCards - time,
                useNativeDriver: true,
                easing: Easing.linear,
              })
            }
          )
          Animated.parallel(anims).start(() => {
            onOpenAnimationEnd && onOpenAnimationEnd()
          })
        } else {
          openSeats.forEach(({ meta }) => meta.open.setValue(1))
        }
      }

      animationRequests('openCards', () => {
        if (isNumber(time) && time < duration.DEAL_CARDS_SCALE) {
          onOpenAnimationStart && onOpenAnimationStart()
          const anims = openSeats.map(({ meta }) => {
            time > 0 && meta.open.setValue(time / duration.DEAL_CARDS_SCALE / 0.5)
            return Animated.timing(meta.open, {
              toValue: 0.5,
              duration: duration.DEAL_CARDS_SCALE - time,
              useNativeDriver: true,
              easing: Easing.linear,
            })
          })
          Animated.parallel(anims).start(open)
        } else {
          open()
        }
      })
    }

    const highlightCards = (time, cards) => {
      if (dealingStatus.current < 2) {
        return null
      }
      const seatIDS = cards.map(card => card.seatId)
      const winCards = { }
      cards.forEach(user => { winCards[user.seatId] = user.userWinCards })

      animationRequests('highlightCards', () => {
        metadata
          .filter(meta => seatIDS.includes(meta.seatID) && meta.face.current)
          .forEach(meta => {
            if (meta.cardRef.current && winCards[meta.seatID].includes(meta.face.current)) {
              meta.cardRef.current.setHighlight(true, duration.DEAL_CARDS_DIM, time)
            }
          })
      })
    }

    const updateCards = useCallback((frontDeckType: string, backDeckType: string) => {
      metadata.forEach(meta => {
        if (meta.face.current && meta.face.current !== 'CB') {
          meta.updateDeckType(frontDeckType)
        } else {
          meta.updateDeckType(backDeckType)
        }
      })
    }, [metadata])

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
            seat.open.setValue(0)
            metadata
              .filter(meta => meta.seatID === seatId)
              .forEach(meta => meta.cardRef.current && meta.cardRef.current.setHighlight(false, duration.DEAL_CARDS_DIM, null))
            onRemoveAnimationEnd && onRemoveAnimationEnd()
          })
        })
      } else {
        seat.visible.setValue(0)
      }
    }

    const resetCards = (time: number | null) => {
      dealingStatus.current = 0
      onResetAnimationStart && onResetAnimationStart()
      cleanCards()

      if (isNumber(time) && time < duration.DEAL_CARDS_RESET) {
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
      } else {
        visibleToggle.setValue(0)
      }
    }

    const dealCards = (time, userSeats = [], userCurrentSeatId, frontDeckType: string, backDecktype: string) => {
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
            meta.setCard(null, backDecktype)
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
              openCards(start, userSeats, userCurrentSeatId, frontDeckType)
            }
          })
        })
      } else {
        dealingStatus.current = 2
        dealing.setValue(1)
        openCards(null, userSeats, userCurrentSeatId, frontDeckType)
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

    const showPercentage = useRef((winPercentage: unknown[], time: number | null) => {
      animationRequests('showPercentage', () => {
        animations.percentage = Animated.parallel(metadata
          .filter(meta => {
            if (meta.showPercentage && winPercentage[meta.seatID] && meta.percentageRef.current) {
              meta.percentageRef.current.setNativeProps({ text: `${winPercentage[meta.seatID]}%` })
              return true
            }
            return false
          })
          .map(meta => {
            const animationDuration = (isNumber(time) && time < duration.PERCENTAGE_SHOW) ? (duration.PERCENTAGE_SHOW - time) : 0
            return (
              Animated.timing(meta.seat.percentVisible, {
                toValue: 1,
                duration: animationDuration,
                useNativeDriver: true,
                easing: Easing.linear,
              })
            )
          }))

        animations.percentage.start(() => {
          animations.percentage = null
        })

      })

    }).current

    const resetPrecentage = useRef(() => {
      metadata.forEach(meta => {
        if (meta.showPercentage && meta.percentageRef.current) {
          meta.seat.percentVisible.setValue(0)
        }
      })
    }).current

    useImperativeHandle(ref, () => ({ dealCards, openCards, removeCards, dimCards, resetCards, highlightCards, updateCards, showPercentage, resetPrecentage }))

    const component = useMemo(
      () =>
        metadata.map((meta, key) => {
          return (
            <CardDeal
              key={`CardDeal-${key}`}
              id={meta.id}
              face={meta.face}
              cardRef={meta.cardRef}
              percentageRef={meta.percentageRef}
              seat={meta.seat}
              visibleToggle={visibleToggle}
              visibleCount={visibleCount}
              dealing={dealing}
              numberOfCards={points.numberOfCards}
              cardNumber={meta.cardNumber}
              position={meta.position}
              showPercentage={meta.showPercentage}
            />
          )
        }),
      [points.numberOfCards, points.numberOfSeats]
    )

    return <>
      {component}
    </>
  }),
  () => true,
)
