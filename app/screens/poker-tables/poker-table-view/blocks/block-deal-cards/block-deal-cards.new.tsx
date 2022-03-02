import React, { forwardRef, FunctionComponent, memo, useCallback, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, Easing, TextInput } from 'react-native'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { Device, images, isNumber } from '@utils'

import { DealCardProps, DealCardsProps } from './block-deal-cards.props'
import { cardHeight, cardWidth, styles } from './block-deal-cards.styles'
import Card from '../block-open-cards/components/card'
import { distanceToTable, perspective, scaleRatio } from '../block-open-cards/block-open-cards.styles'
import { colors } from '@theme'

const formatCardNo = (index) => `showCardNo${index + 1}`

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

const CardDeal: FunctionComponent<DealCardProps> = memo(props => {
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
    showPercentage,
    percentageRef,
    showCardIconRef,
    openAllCards,
    numberOfSeats,
    showAllPercentages,
    onCardPress,
    showCardSelected,
    showCardDetails,
    face
  } = props

  const start = 0.5
  const currentPlayerOffset = 12 * Device.tableScale
  const margins = 17 * Device.tableScale
  const percentageWidth = 38 * Device.tableScale

  const center = (margins * numberOfCards) / 2 + margins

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
      inputRange: [from, to > 1 ? 1 : to],
      outputRange: [start, 1],
      extrapolate: 'clamp',
    })

    const moveEnd = move.interpolate({
      inputRange: [0, 0.9, 1],
      outputRange: [0, 0, 1],
    })

    // const isOpen = Animated.multiply(moveEnd, Animated.multiply(seat.open, Animated.diffClamp(Animated.add(seat.isAlreadyOpen, Animated.add(openAllCards, seat.isCurrentUser)), 0, 1)))
    const isOpen = Animated.multiply(moveEnd, Animated.multiply(seat.open, Animated.add(seat.isAlreadyOpen, Animated.add(openAllCards, seat.isCurrentUser)).interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    }))) // Using interpolation becuase diffClamp changes value when openAllCards value changes even when seat.isAlreadyOpen is set to 1
    const isVisible = Animated.multiply(seat.visible, visibleToggle)
    const notCurrentUser = Animated.subtract(1, seat.isCurrentUser)

    const translateY = Animated.multiply(move, position.y)
    const scale = Animated.subtract(
      isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.4, 1, 1],
      }),
      Animated.multiply(Animated.multiply(notCurrentUser, isOpen), 1 - 0.85),
    )

    const getShadow = card => ({
      backgroundColor: 'transparent',
      shadowColor: colors.palette.shadowColor,
      shadowOpacity: card.interpolate({
        inputRange: [0, 1],
        outputRange: [0.34, 0.58],
      }),
      shadowRadius: card.interpolate({
        inputRange: [0, 1],
        outputRange: [6.27, 16.0],
      }),
      shadowOffset: {
        width: 0,
        height: card.interpolate({
          inputRange: [0, 1],
          outputRange: [5, 12],
        }),
      },

      elevation: card.interpolate({
        inputRange: [0, 1],
        outputRange: [10, 24],
      }),
    })

    const shadow = getShadow(
      isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0, 1, 0],
        extrapolate: 'clamp',
      }),
    )

    const initialFlipAnimatedValue = Animated.add(Animated.multiply(moveEnd, Animated.multiply(seat.open, openAllCards)), seat.isAlreadyOpen).interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp'
    })

    const updatedCardFlipAnimatedValue = Animated.multiply(face.cardUpdated, Animated.multiply(moveEnd, Animated.multiply(seat.open, openAllCards)))

    const flipAnimationValue = Animated.add(initialFlipAnimatedValue, updatedCardFlipAnimatedValue).interpolate({
      inputRange: [0, 0.5, 1, 1.5, 2],
      outputRange: [0, 0, 1, 1, 2],
    })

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
        outputRange: [1, 1, 1],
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
        opacity: Animated.multiply(Animated.multiply(seat.percentVisible, showAllPercentages), isOpen.interpolate({
          inputRange: [0.9, 1],
          outputRange: [0, 1],
        }))
      },
      flipAnimationValue,
      shadow
    }
  }, [id, visibleCount, dealing, seat, position, center, cardNumber])

  const size = {
    width: cardWidth,
    height: cardHeight,
  }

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
        <CustomTouchableOpacity
          style={styles.CardContainerShadow}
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
          {/* <IconCard ref={cardRef} card={face.current || 'CB'} supportDim supportHighlight={false} style={styles.Card} /> */}
          <Card
            {...size}
            // key={`card-${key}`}
            cardRef={cardRef}
            type={'turn'}
            shadow={anim.shadow}
            scaleRatio={scaleRatio}
            perspective={perspective}
            translateZValue={distanceToTable}
            animatedValue={anim.flipAnimationValue}
            supportHighlight={false}
          />
          <CustomImage ref={showCardIconRef} source={images['show-card-icon']} style={[styles.ShowCardIcon, styles.ShowCardIconNew]}/>
        </CustomTouchableOpacity>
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

    const dealing = useRef(new Animated.Value(0)).current
    const visibleToggle = useRef(new Animated.Value(0)).current
    const visibleCount = useRef(new Animated.Value(1)).current
    const openAllCards = useRef(new Animated.Value(0)).current
    const showAllPercentages = useRef(new Animated.Value(0)).current
    // const dealingStatus = useRef<number>(0)
    const showCardDetails = useRef({})
    const animations = useRef({
      open: null,
      reset: null,
      deal: null
    }).current

    const seats = useMemo(
      () =>
        Array(points.numberOfSeats)
          .fill(0)
          .map(() => ({
            open: new Animated.Value(0),
            visible: new Animated.Value(0),
            isAlreadyOpen: new Animated.Value(0), // It will track whether the card is already open or not
            percentVisible: new Animated.Value(0),
            isCurrentUser: new Animated.Value(0),
            currentUser: false,
            forcedFlip: false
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
          const face = { current: null, cardUpdated: new Animated.Value(0) }
          const showCardSelected = { current: false } // State of card whether card is selected to show at game end or not

          const setCard = (icon?: string, cardType?: string) => {
            if (cardRef.current) {
              face.current = icon
              cardRef.current.setIcon(icon || 'CB', cardType)
            }
          }

          const resetUpdatedCard = () => {
            face.cardUpdated.setValue(0)
          }

          const updateCard = (frontIcon: string, backIcon: string, cardType?: string) => {
            if (cardRef.current) {
              face.current = frontIcon
              cardRef.current.setIcons(frontIcon || 'CB', backIcon || 'CB', cardType)
              face.cardUpdated.setValue(1)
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
            updateCard,
            updateDeckType,
            resetUpdatedCard,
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

    useMemo(() => {
      setInitialShowCardsDetails()
    }, [points.numberOfCards])

    const cleanCards = () => {
      setInitialShowCardsDetails()
      dealing.setValue(0)
      openAllCards.setValue(0)
      seats.forEach(seat => {
        seat.visible.setValue(0)
        seat.open.setValue(0)
        seat.isAlreadyOpen.setValue(0)
        seat.isCurrentUser.setValue(0)
      })
      metadata.forEach(meta => {
        if (meta.cardRef.current) {
          // meta.cardRef.current.setDim(false, duration.DEAL_CARDS_DIM, null)
          meta.showCardIconRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
          meta.showCardSelected.current = false
          meta.setCard(null)
          meta.resetUpdatedCard()
        }
      })
    }

    const openCards = (time, userSeats = [], userCurrentSeatId = -1, frontDeckType: string, isDealing = false, onDealAnimationFinished) => {
      // if (dealingStatus.current < 2) return null

      const durationCards = duration.DEAL_CARDS_OPEN + (duration.DEAL_CARDS_OPEN - time)
      const openSeats = userSeats.reduce((total, info) => {
        const meta = seats[info.seatId]
        meta.forcedFlip = !!info.forcedFlip

        const cards = info.cards.map((face: string, index: number) => {
          const cardId = info.seatId + index * points.numberOfSeats
          return {
            face,
            cardId,
            meta: metadata[cardId],
            seatId: info.seatId,
          }
        }).filter(card => card.meta && (card.seatId === userCurrentSeatId || (!card.meta.face.current && card.face !== 'CB')))
        return (!cards.length || !meta)
          ? total
          : total.concat({
            cards,
            meta,
            seatId: info.seatId,
            current: info.seatId === userCurrentSeatId,
          })
      }, [])

      const open = (animationValue: Animated.Value, shouldSetAnimationValue?: boolean) => {

        openSeats.reduce((total, { current, cards, meta }) => {
          if ((animationValue === openAllCards) && current) {
            meta.isCurrentUser.setValue(1)
            meta.currentUser = true
          }
          return total.concat(cards)
        }, [])
          .forEach(({ meta, face }) => {
            if (!(meta?.face?.current && (meta?.face?.current !== face || meta.seat.forcedFlip))) {
              meta.setCard(face, frontDeckType)
            }
          })

        if (isNumber(time) && time < durationCards) {
          if (time > 0 && shouldSetAnimationValue) animationValue.setValue(time / durationCards)

          Animated.timing(animationValue, {
            toValue: 1,
            duration: durationCards - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            openSeats.forEach(seat => seat.meta.isAlreadyOpen.setValue(1)) // Setting the card is already open
            onOpenAnimationEnd && onOpenAnimationEnd()
            if (isDealing) {
              onDealAnimationFinished && onDealAnimationFinished()
            }
          })
        } else {
          animationValue.setValue(1)
          openSeats.forEach(seat => seat.meta.isAlreadyOpen.setValue(1)) // Setting the card is already open
          if (isDealing) {
            onDealAnimationFinished && onDealAnimationFinished()
          }
        }
      }

      if (openSeats.length) {
        const animationValue = openAllCards
        onOpenAnimationStart && onOpenAnimationStart()

        openSeats.forEach(seat => {
          seat.cards.forEach(({ meta, face }) => {
            if (meta?.face?.current && (meta?.face?.current !== face || seat.meta.forcedFlip)) {
              meta.updateCard(meta?.face?.current, face, frontDeckType)
            }
          })
          seat.meta.open.setValue(1)
        })

        if (isNumber(time) && time < duration.DEAL_CARDS_SCALE) {

          time > 0 && animationValue.setValue((time / duration.DEAL_CARDS_SCALE) * 0.5) // Limiting the animation value between the range

          if (!animations.open) {
            animations.open = Animated.timing(animationValue, {
              toValue: 0.5,
              duration: duration.DEAL_CARDS_SCALE - time,
              useNativeDriver: true,
              easing: Easing.linear,
            })

            animations.open.start(() => {
              animations.open = null
              openSeats.forEach(seat => { seat.meta.visible.setValue(1) })
              open(animationValue)
            })
          }
        } else {
          openSeats.forEach(seat => { seat.meta.visible.setValue(1) })
          open(animationValue, true)
        }
      }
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
      // if (dealingStatus.current < 2) {
      //   return null
      // }
      if (!seats[seatId]) {
        return null
      }
      if (isNumber(time) && time < duration.DEAL_CARDS_REMOVE) {
        onRemoveAnimationStart && onRemoveAnimationStart()
        const start = 1 - time / duration.DEAL_CARDS_REMOVE
        time > 0 && seat.visible.setValue(start)

        Animated.timing(seat.visible, {
          toValue: 0,
          duration: duration.DEAL_CARDS_REMOVE - time,
          useNativeDriver: true,
          easing: Easing.linear,
        }).start(() => {
          seat.open.setValue(0)
          seat.isAlreadyOpen.setValue(0)
          onRemoveAnimationEnd && onRemoveAnimationEnd()
        })
      } else {
        seat.visible.setValue(0)
        seat.isAlreadyOpen.setValue(0)
        // seat.open.setValue(0) // ??
      }
    }

    const resetCards = (time: number | null) => {
      // dealingStatus.current = 0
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

    const dealCards = (time, userSeats = [], userCurrentSeatId, frontDeckType: string, backDeckType: string, isDealing: boolean, onDealAnimationFinished) => {
      cleanCards()
      //
      // if (dealingStatus.current !== 0) {
      //   return null
      // }

      if (animations.reset) {
        animations.reset.stop()
        animations.reset = null
      }

      const seatIndices = userSeats
        .filter((seat: any) => seat.cards.length > 0 && (userCurrentSeatId === seat.seatId || seat.state !== 'fold'))
        .map((seat: any) => seat.seatId)
        .sort()

      if (!seatIndices.length) { return null }

      const cardsCount = seatIndices.length * points.numberOfCards
      const durationCards = duration.DEAL_CARDS_DEALING * (seatIndices.length + points.numberOfCards)
      // dealingStatus.current = 1
      visibleCount.setValue(cardsCount === 0 ? 1 : cardsCount)
      visibleToggle.setValue(1)

      seatIndices
        .reduce((prev, seat, index) => {
          seats[seat] && seats[seat].visible.setValue(1)
          Array(points.numberOfCards)
            .fill(0)
            .forEach((_, cardIndex) => {
              const id = seat + cardIndex * points.numberOfSeats
              prev.push({ id, value: index + cardIndex * seatIndices.length })
            })
          return prev
        }, [])
        .sort((a, b) => a.value - b.value)
        .forEach(({ id }) => {
          const meta = metadata[id]
          if (meta) {
            meta.setCard(null, backDeckType)
          }
        })

      if (isNumber(time) && time < durationCards) {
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
            // dealingStatus.current = 2
            const start = time > durationCards ? time - durationCards : 0
            openCards(start, userSeats, userCurrentSeatId, frontDeckType, isDealing, onDealAnimationFinished)
          }
        })
      } else {
        // dealingStatus.current = 2
        dealing.setValue(1)
        openCards(null, userSeats, userCurrentSeatId, frontDeckType, isDealing, onDealAnimationFinished)
      }
    }

    const dimCards = (time, seatID) => {
      // if (dealingStatus.current < 2) {
      //   return null
      // }
      if (!seats[seatID]) {
        return null
      }

      // metadata
      //   .filter(meta => meta.seatID === seatID)
      //   .forEach(meta => {
      //     meta.cardRef.current && meta.cardRef.current.setDim(true, duration.DEAL_CARDS_DIM, time)
      //   })
    }

    const showPercentage = useRef((winPercentage: string[], time: number | null) => {
      metadata.forEach(meta => {
        if (meta.showPercentage && winPercentage[meta.seatID] && meta.percentageRef.current) {
          meta.percentageRef.current.setNativeProps({ text: `${winPercentage[meta.seatID]}%` })
          meta.seat.percentVisible.setValue(1)
        }
      })
      const animationDuration = (isNumber(time) && time < duration.PERCENTAGE_SHOW) ? (duration.PERCENTAGE_SHOW - time) : 0
      Animated.timing(showAllPercentages, {
        toValue: 1,
        duration: animationDuration,
        useNativeDriver: true,
        easing: Easing.linear,
      }).start()

    }).current

    const resetPercentage = useRef(() => {
      showAllPercentages.setValue(0)
      metadata.forEach(meta => meta.showPercentage && meta.percentageRef.current && meta.seat.percentVisible.setValue(0))
    }).current

    useImperativeHandle(ref, () => ({ dealCards, openCards, removeCards, dimCards, resetCards, updateCards, showPercentage, resetPercentage }))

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
