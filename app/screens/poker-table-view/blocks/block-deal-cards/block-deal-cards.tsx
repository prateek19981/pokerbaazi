import * as React from 'react'
import { forwardRef, FunctionComponent, memo, useImperativeHandle, useCallback, useMemo, useEffect, useRef } from 'react'
import { Animated, Easing, TextInput, TouchableOpacity, View } from 'react-native'
import { CustomImage, IconCard } from '@components'
import { DealCardProps, DealCardsProps } from './block-deal-cards.props'
import { percentageWidth, styles } from './block-deal-cards.styles'
import { Device, isNumber, images } from '@utils'

const formatCardNo = (index) => `showCardNo${index + 1}`

const useRequestAnimationFrames = () => {
  const tasks = useRef({}).current
  useEffect(() => () => Object.keys(tasks).forEach(key => cancelAnimationFrame(tasks[key])), [])
  return useCallback((name, task) => {
    tasks[name] = requestAnimationFrame(() => {
      task()
      cancelAnimationFrame(tasks[name])
      delete tasks[name]
    })
  }, [])
}

const showCardIcon = images['show-card-icon']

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
    showPercentage,
    percentageRef,
    showCardIconRef,
    openAllCards,
    numberOfSeats,
    showAllPercentages,
    onCardPress,
    showCardSelected,
    showCardDetails
  } = props

  const start = 0.5
  const currentPlayerOffset = 12 * Device.tableScale
  const margins = 17 * Device.tableScale
  const percentageWidth = 38 * Device.tableScale
  const percentageCenterOffset = 16 * Device.tableScale
  const centerOffset = 2 * Device.tableScale

  const center = (margins * numberOfCards) / 2 + margins
  const marginOffset = (margins * numberOfCards)
  const currentUserPercentageCenterOffset = marginOffset + margins + percentageWidth - percentageCenterOffset / 2

  const anim = useMemo(() => {
    const number = id % numberOfSeats
    const currentRound = Math.floor(id / numberOfSeats)
    const lengthOfRounds = 0.5
    const impositionOfRounds = lengthOfRounds * 0.80 // %
    const fromOfRounds = (lengthOfRounds - impositionOfRounds) * currentRound
    const speed = (lengthOfRounds + impositionOfRounds) / numberOfSeats
    const impositionOfCard = speed * 0.5 // %
    const from = fromOfRounds + (number * (speed - impositionOfCard))
    const to = from + speed + impositionOfCard

    const move = dealing.interpolate({
      inputRange: [from, to],
      outputRange: [start, 1],
      extrapolate: 'clamp',
    })

    const moveEnd = move.interpolate({
      inputRange: [0, 0.9, 1],
      outputRange: [0, 0, 1],
    })

    const isOpen = Animated.multiply(moveEnd, Animated.multiply(seat.open, Animated.diffClamp(Animated.add(openAllCards, seat.isCurrentUser), 0, 1)))
    const isVisible = Animated.multiply(seat.visible, visibleToggle)
    const notCurrentUser = Animated.subtract(1, seat.isCurrentUser)

    const translateY = Animated.multiply(move, position.y)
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
              inputRange: [-1, 0, 1],
              outputRange: [(2 * margins) + (8 * Device.tableScale), 0, center + (numberOfCards === 4 ? 10 * Device.tableScale : margins - (10 * Device.tableScale))],
              extrapolate: 'clamp',
            })
            : center
        ),
        Animated.add(cardNumber * margins, Animated.multiply(seat.isCurrentUser, currentPlayerOffset))
      ))
    )

    const percentageTranslateY = Animated.add(position.y, Animated.multiply(seat.isCurrentUser, 3))
    const percentageTranslateX = Animated.add(
      cardTranslateX, position.x.interpolate(
        {
          inputRange: [0, 1],
          outputRange: [(numberOfCards * margins) + percentageWidth - (4 * Device.tableScale), -((percentageWidth / 2) - Device.tableScale)],
          extrapolate: 'clamp',
        }
      ))

    const opacity = Animated.multiply(
      Animated.multiply(
        isVisible,
        move.interpolate({
          inputRange: [start, 1],
          outputRange: [0, 1],
          extrapolate: 'clamp',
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
        opacity: Animated.multiply(seat.percentVisible, showAllPercentages)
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
        <TouchableOpacity
          style={styles.Shadow}
          onPress={async() => {
            showCardSelected.current = !showCardSelected.current // Toggling card clicked value
            showCardDetails.current[formatCardNo(cardNumber)] = showCardSelected.current ? 1 : 0
            const isCurrentUserCard = await onCardPress(id % numberOfSeats, showCardDetails.current)
            if (isCurrentUserCard) {
              showCardIconRef.current && showCardIconRef.current.setNativeProps({
                display: showCardSelected.current ? 'flex' : 'none',
                style: { position: showCardSelected.current ? 'absolute' : 'relative' },
              })
            }
          }}
          activeOpacity={1}
        >
          <IconCard ref={cardRef} card={face.current || 'CB'} supportDim supportHighlight style={styles.Card} />
          <CustomImage ref={showCardIconRef} source={showCardIcon} style={styles.ShowCardIcon}/>
        </TouchableOpacity>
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
      onCardPress
    } = props

    const animationRequests = useRequestAnimationFrames()

    const dealing = useRef(new Animated.Value(0)).current
    const visibleToggle = useRef(new Animated.Value(0)).current
    const visibleCount = useRef(new Animated.Value(1)).current
    const openAllCards = useRef(new Animated.Value(0)).current
    const showAllPercentages = useRef(new Animated.Value(0)).current
    const dealingStatus = useRef<number>(0)
    const showCardDetails = useRef({})
    const animations = useRef({
      reset: null,
      deal: null,
      percentage: null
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
            currentUser: false
          })),
      [points.numberOfSeats],
    )

    const metadata = useMemo(() => {
      return Array(points.numberOfCards * points.numberOfSeats)
        .fill(0)
        .map((_, index) => {

          const seatID = index % points.numberOfSeats
          const cardNumber = Math.floor(index / points.numberOfSeats)
          const cardRef = { current: null }
          const percentageRef: {current: TextInput} = { current: null }
          const showCardIconRef = { current: null }
          const face = { current: null }
          const showCardSelected = { current: false } // State of card whether card is selected to show at game end or not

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
            showCardIconRef,
            setCard,
            updateDeckType,
            face,
            cardNumber,
            showCardSelected,
            showPercentage: cardNumber === 0,
            seat: seats[seatID],
            position: points.playerCards[seatID],
          }
        })

    }, [points.numberOfCards, points.numberOfSeats, points.playerCards, seats])

    const setInitialShowCardsDetails = () => {
      Array(points.numberOfCards).fill(0).forEach((_, index) => {
        showCardDetails.current[formatCardNo(index)] = 0
      })
    }

    const initialShowCardsDetails = useMemo(() => {
      setInitialShowCardsDetails()
    }, [points.numberOfCards])

    const cleanCards = () => {
      setInitialShowCardsDetails()
      dealing.setValue(0)
      openAllCards.setValue(0)
      seats.forEach(seat => {
        seat.visible.setValue(0)
        seat.open.setValue(0)
        seat.isCurrentUser.setValue(0)
      })
      metadata.forEach(meta => {
        if (meta.cardRef.current) {
          meta.cardRef.current.setDim(false, duration.DEAL_CARDS_DIM, null)
          meta.cardRef.current.setHighlight(false, duration.DEAL_CARDS_DIM, null)
          meta.showCardIconRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
          meta.showCardSelected.current = false
          meta.setCard(null)
        }
      })
    }

    const openCards = (time, userSeats = [], userCurrentSeatId = -1, frontDeckType: string, isDealing = false, onDealAnimationFinished) => {
      if (dealingStatus.current < 2) return null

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
        }).filter(card => card.meta && !card.meta.face.current && card.face !== 'CB')
        return (!cards.length || !meta)
          ? total
          : total.concat({
            cards,
            meta,
            seatId: info.seatId,
            current: info.seatId === userCurrentSeatId,
          })
      }, [])

      const open = (animationValue) => {

        openSeats.reduce((total, { current, cards, meta }) => {
          if ((animationValue === openAllCards) && current) { meta.isCurrentUser.setValue(1); meta.currentUser = true }
          return total.concat(cards)
        }, [])
          .forEach(({ meta, face }) => { meta.setCard(face, frontDeckType) })

        if (isNumber(time) && time < durationCards) {
          time > 0 && openAllCards.setValue(time / durationCards)

          Animated.timing(animationValue, {
            toValue: 1,
            duration: durationCards - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            onOpenAnimationEnd && onOpenAnimationEnd()
            if (isDealing) {
              onDealAnimationFinished && onDealAnimationFinished()
            }
          })

        } else {
          animationValue.setValue(1)
          if (isDealing) {
            onDealAnimationFinished && onDealAnimationFinished()
          }
        }
      }

      openSeats.length && animationRequests('openCards', () => {
        const animationValue = (openSeats.length === 1 && openSeats[0].current) ? openSeats[0].meta.isCurrentUser : openAllCards
        onOpenAnimationStart && onOpenAnimationStart()

        openSeats.map(seat => seat.meta.open.setValue(1))

        if (isNumber(time) && time < duration.DEAL_CARDS_SCALE) {
          time > 0 && openAllCards.setValue(time / duration.DEAL_CARDS_SCALE / 0.5)

          Animated.timing(animationValue, {
            toValue: 0.5,
            duration: duration.DEAL_CARDS_SCALE - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(
            () => open(animationValue)
          )

        } else {
          open(animationValue)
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

    const removeCards = (time: number, seatId: number) => {
      const seat = seats[seatId]
      if (dealingStatus.current < 2) {
        return null
      }
      if (!seats[seatId]) {
        return null
      }
      if (isNumber(time) && time < duration.DEAL_CARDS_REMOVE) {
        onRemoveAnimationStart && onRemoveAnimationStart()
        animationRequests(`removeCards-${seatId}`, () => {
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

    const dealCards = (time, userSeats = [], userCurrentSeatId, frontDeckType: string, backDecktype: string, isDealing: boolean, onDealAnimationFinished) => {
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

      if (!seatIndices.length) { return null }

      const cardsCount = seatIndices.length * points.numberOfCards
      const durationCards = duration.DEAL_CARDS_DEALING * (seatIndices.length + points.numberOfCards)
      dealingStatus.current = 1
      visibleCount.setValue(cardsCount === 0 ? 1 : cardsCount)
      visibleToggle.setValue(1)

      seatIndices
        .reduce((prev, seat, index) => {
          seats[seat] && seats[seat].visible.setValue(1)
          Array(points.numberOfCards)
            .fill(0)
            .map((_, cardIndex) => {
              const id = seat + cardIndex * points.numberOfSeats
              prev.push({ id, value: index + cardIndex * seatIndices.length })
            })
          return prev
        }, [])
        .sort((a, b) => a.value - b.value)
        .map(({ id, value }) => {
          const meta = metadata[id]
          if (meta) {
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
              openCards(start, userSeats, userCurrentSeatId, frontDeckType, isDealing, onDealAnimationFinished)
            }
          })
        })
      } else {
        dealingStatus.current = 2
        dealing.setValue(1)
        openCards(null, userSeats, userCurrentSeatId, frontDeckType, isDealing, onDealAnimationFinished)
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

    const showPercentage = useRef((winPercentage: string[], time: number | null) => {
      metadata.forEach(meta => {
        if (meta.showPercentage && winPercentage[meta.seatID] && meta.percentageRef.current) {
          meta.percentageRef.current.setNativeProps({ text: `${winPercentage[meta.seatID]}%` })
          meta.seat.percentVisible.setValue(1)
        }
      })
      animationRequests('showPercentage', () => {
        const animationDuration = (isNumber(time) && time < duration.PERCENTAGE_SHOW) ? (duration.PERCENTAGE_SHOW - time) : 0
        Animated.timing(showAllPercentages, {
          toValue: 1,
          duration: animationDuration,
          useNativeDriver: true,
          easing: Easing.linear,
        }).start()
      })

    }).current

    const resetPercentage = useRef(() => {
      showAllPercentages.setValue(0)
      metadata.forEach(meta => meta.showPercentage && meta.percentageRef.current && meta.seat.percentVisible.setValue(0))
    }).current

    useImperativeHandle(ref, () => ({ dealCards, openCards, removeCards, dimCards, resetCards, highlightCards, updateCards, showPercentage, resetPercentage }))

    const component = useMemo(
      () =>
        metadata.map((meta, cardIndex) => {
          return (
            <CardDeal
              key={`CardDeal-${cardIndex}`}
              id={cardIndex}
              face={meta.face}
              cardRef={meta.cardRef}
              percentageRef={meta.percentageRef}
              showCardIconRef={meta.showCardIconRef}
              seat={meta.seat}
              visibleToggle={visibleToggle}
              visibleCount={visibleCount}
              dealing={dealing}
              numberOfCards={points.numberOfCards}
              cardNumber={meta.cardNumber}
              position={meta.position}
              showPercentage={meta.showPercentage}
              openAllCards={openAllCards}
              showAllPercentages={showAllPercentages}
              numberOfSeats={points.numberOfSeats}
              showCardSelected={meta.showCardSelected}
              onCardPress={onCardPress}
              showCardDetails={showCardDetails}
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
