import * as React from 'react'
import { forwardRef, FunctionComponent, memo, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { IconCard } from '@components'
import { DealCardProps, DealCardsProps } from './block-deal-cards.props'
import { styles } from './block-deal-cards.styles'

const DEALING_DURATION = 200
const OPEN_DURATION = 500
const CLOSE_DURATION = 500
const RESET_DURATION = 500
const ACTIVE_DURATION = 500
const HIGHLIGHT_DURATION = 200

const CardDeal: FunctionComponent<DealCardProps> = memo(
  forwardRef((props, ref) => {
    const { id, visibles, position, open, face, dealing, visible, cardNumber, highlight } = props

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

      const isOpen = Animated.multiply(visible, Animated.multiply(moveEnd, open))
      const translateX = Animated.add(Animated.multiply(move, position.x), Animated.multiply(isOpen, cardNumber * 12.5))
      const translateY = Animated.add(Animated.multiply(move, position.y), Animated.multiply(isOpen, -10))
      const angle = Animated.multiply(move, Animated.subtract(1, isOpen))
      const opacity = Animated.multiply(
        Animated.multiply(visible, move),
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
          opacity: Animated.multiply(isOpen, highlight).interpolate({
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
    }, [id, visibles, dealing, visible, open, position.x, position.y, cardNumber, highlight])

    return (
      <>
        <Animated.View style={[styles.Container, styles.Highlight, anim.highlight]} />
        <Animated.View style={[styles.Container, anim.card]}>
          <IconCard style={styles.Card} card={face || 'BK'} />
        </Animated.View>
      </>
    )
  }),
)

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

    const [openCardList, setOpen] = useState([])
    const dealing = useRef<Animated.Value>(new Animated.Value(0)).current
    const visibles = useRef<Animated.Value>(new Animated.Value(1)).current
    const dealingStatus = useRef<number>(0)
    const cardBack = ['CB', 'BK']

    const metadata = useMemo(
      () =>
        Array(numberOfCards * numberOfSeats)
          .fill(0)
          .map((_, id) => {
            const seatID = id % numberOfSeats
            return {
              seatID,
              id: new Animated.Value(0),
              open: new Animated.Value(0),
              visible: new Animated.Value(0),
              highlight: new Animated.Value(0),
              cardNumber: Math.floor(id / numberOfSeats),
              position: points.playerCards[seatID],
            }
          }),
      [numberOfCards, numberOfSeats, points.playerCards],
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

      opens.forEach(({ seatId = 0, bestHandCards = [], userCards = [] }) => {
        userCards.forEach((card, index) => {
          const id = seatId + index * numberOfSeats
          const meta = metadata[id]
          if (!meta || cardBack.includes(card)) {
            return null
          }
          newOpenList[id] = card
          if (time < CLOSE_DURATION) {
            meta.open.setValue(time / CLOSE_DURATION / closeValue)
            closeList.push(
              Animated.timing(meta.open, {
                toValue: closeValue,
                duration: CLOSE_DURATION - time,
                useNativeDriver: true,
              }),
            )
          } else {
            meta.open.setValue(closeValue)
          }

          if (bestHandCards.includes(card)) {
            if (time < HIGHLIGHT_DURATION) {
              if (time > 0) {
                meta.highlight.setValue(time / HIGHLIGHT_DURATION)
              }
              highlights.push(
                Animated.timing(meta.highlight, {
                  toValue: 1,
                  duration: HIGHLIGHT_DURATION - time,
                  useNativeDriver: true,
                  easing: Easing.linear,
                }),
              )
            } else {
              meta.highlight.setValue(1)
            }
          }

          if (time < OPEN_DURATION) {
            meta.open.setValue(time / OPEN_DURATION / openValue)
            openList.push(
              Animated.timing(meta.open, {
                toValue: openValue,
                duration: OPEN_DURATION - time,
                useNativeDriver: true,
              }),
            )
          } else {
            meta.open.setValue(openValue)
          }
        })
      })

      Animated.parallel(closeList).start(() => {
        setOpen(newOpenList)
        requestAnimationFrame(() => {
          Animated.parallel(openList).start(({ finished }) => {
            onOpenAnimationEnd && onOpenAnimationEnd()
            finished && Animated.parallel(highlights).start()
          })
        })
      })
    }

    const highlightCards = (time, userPositionId, cards) => {
      const anims = []
      if (dealingStatus.current < 2) {
        console.log('[openCards] Cards not yet dealt')
        return null
      }
      onHighlightAnimationStart && onHighlightAnimationStart()
      cards.forEach((card, index) => {
        const id = userPositionId + index * numberOfSeats
        const meta = metadata[id]
        if (meta) {
          if (time < HIGHLIGHT_DURATION) {
            if (time > 0) {
              meta.highlight.setValue(time / HIGHLIGHT_DURATION)
            }
            anims.push(
              Animated.timing(meta.highlight, {
                toValue: 1,
                duration: HIGHLIGHT_DURATION - time,
                useNativeDriver: true,
                easing: Easing.linear,
              }),
            )
          } else {
            meta.highlight.setValue(1)
          }
        }
      })
      Animated.parallel(anims).start(() => onHighlightAnimationEnd && onHighlightAnimationEnd())
    }

    const removeCards = (time, userPositionId) => {
      const anims = []
      if (dealingStatus.current < 2) {
        console.log('[removeCards] Cards not yet dealt')
        return null
      }
      onRemoveAnimationStart && onRemoveAnimationStart()
      metadata.forEach(meta => {
        if (meta.seatID === Number(userPositionId)) {
          if (time < RESET_DURATION) {
            if (time > 0) {
              meta.visible.setValue(time / RESET_DURATION)
            }
            anims.push(
              Animated.timing(meta.visible, {
                toValue: 0,
                duration: RESET_DURATION,
                useNativeDriver: true,
              }),
            )
          } else {
            meta.visible.setValue(0)
          }
        }
      })
      Animated.parallel(anims).start(() => onRemoveAnimationEnd && onRemoveAnimationEnd())
    }

    const resetCards = () => {
      const anims = []
      onResetAnimationStart && onResetAnimationStart()
      metadata.forEach(meta => {
        anims.push(
          Animated.timing(meta.visible, {
            toValue: 0,
            duration: RESET_DURATION,
            useNativeDriver: true,
          }),
        )
      })
      Animated.parallel(anims).start(() => {
        dealingStatus.current = 0
        dealing.setValue(0)
        metadata.forEach(meta => {
          meta.highlight.setValue(0)
          meta.open.setValue(0)
        })
        setOpen([])
        onResetAnimationEnd && onResetAnimationEnd()
      })
    }

    const dealCards = (time, seatIndices, cards, cardUser) => {
      if (dealingStatus.current !== 0) {
        console.log('[dealCards] Cards have already been dealt')
        return null
      }
      const anims = []
      const cardsCount = seatIndices.length * cards
      const duration = DEALING_DURATION * cardsCount

      onDealAnimationStart && onDealAnimationStart()
      dealingStatus.current = 1
      visibles.setValue(cardsCount)
      seatIndices.sort().forEach((seat, index) => {
        Array(cards)
          .fill(0)
          .map((_, card) => {
            const id = seat + card * numberOfSeats
            const meta = metadata[id]
            if (meta) {
              meta.id.setValue(index + card * seatIndices.length)
              if (time < ACTIVE_DURATION) {
                if (time > 0) {
                  dealing.setValue(time / ACTIVE_DURATION)
                }
                anims.push(
                  Animated.timing(meta.visible, {
                    toValue: 1,
                    duration: ACTIVE_DURATION - time,
                    useNativeDriver: true,
                    easing: Easing.linear,
                  }),
                )
              } else {
                meta.visible.setValue(1)
              }
            }
          })
      })
      if (time < duration) {
        if (time > 0) {
          dealing.setValue(time / duration)
        }
        anims.push(
          Animated.timing(dealing, {
            toValue: 1,
            duration: duration - time,
            useNativeDriver: true,
            easing: Easing.linear,
          }),
        )
      } else {
        dealing.setValue(1)
      }
      requestAnimationFrame(() => {
        Animated.parallel(anims).start(({ finished }) => {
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
              visibles={visibles}
              dealing={dealing}
              open={meta.open}
              seatID={meta.seatID}
              visible={meta.visible}
              cardNumber={meta.cardNumber}
              position={meta.position}
              highlight={meta.highlight}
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
