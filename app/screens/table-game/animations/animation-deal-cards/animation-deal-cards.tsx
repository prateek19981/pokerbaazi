import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useMemo, useRef, useState, FunctionComponent } from 'react'
import { Animated } from 'react-native'
import { IconCard } from '@components'
import { Device } from '@utils'
import { DealCardsProps, DealCardProps } from './animation-deal-cards.props'
import { styles } from './animation-deal-cards.styles'
import isNumber from 'lodash/isNumber'
import get from 'lodash/get'

const DEALING_DURATION = 2500
const OPEN_DURATION = 500
const CLOSE_DURATION = 500
const RESET_DURATION = 500
const ACTIVE_DURATION = 500

const CardDeal: FunctionComponent<DealCardProps> = memo(
  forwardRef((props, ref) => {
    const {
      position,
      open,
      face,
      dealing,
      used,
      cardNumber,
      begin,
      dealPoint = {
        x: -7.5 * Device.tableScale + Device.tableWidth / 2,
        y: -10 * Device.tableScale + Device.tableHeight / 2,
      },
    } = props

    const anim = useMemo(() => {
      const move = dealing.interpolate({
        inputRange: [0, begin, 1],
        outputRange: [0, 0, 1],
      })

      const moveEnd = move.interpolate({
        inputRange: [0, 0.9, 1],
        outputRange: [0, 0, 1],
      })
      const openEnd = open.interpolate({
        inputRange: [0, 1, 2],
        outputRange: [0, 0, 1],
      })

      const isOpen = Animated.multiply(used, Animated.multiply(moveEnd, open))
      const translateX = Animated.add(Animated.multiply(move, position.x), Animated.multiply(isOpen, cardNumber * 12.5))
      const translateY = Animated.add(Animated.multiply(move, position.y), Animated.multiply(isOpen, -10))
      const angle = Animated.multiply(move, Animated.subtract(1, isOpen))
      const opacity = Animated.multiply(Animated.multiply(used, move), isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [1, 0, 1],
      }))

      const deg = (cardNumber * 15)
      const rotate = angle.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', `${deg}deg`]
      })

      const scale = isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0.5, 0, 1],
      })

      return {
        dealPoint: {
          left: dealPoint.x,
          top: dealPoint.y,
        },
        small: {
          transform: [
            { translateX },
            { translateY },
            { translateY: +10 },
            { rotate },
            { translateY: -10 },
            { scale },
          ],
          opacity: opacity
        },
        big: {
          transform: [
            { translateX },
            { translateY },
            { rotate },
            // { scale: scaleOpen },
          ],
          opacity: open
        }
      }
    }, [
      cardNumber,
      begin,
    ])

    return (
      <>
        <Animated.View style={[styles.Container, anim.dealPoint, styles.CardSmall, anim.small]}>
          <IconCard style={styles.CardBig} card={face || 'BK'}/>
        </Animated.View>
        {/* <Animated.View style={[styles.Container, anim.dealPoint, styles.CardSmall, anim.small]}>
          <IconCard style={styles.CardSmall} card={'BK'}/>
        </Animated.View>
        <Animated.View style={[styles.Container, anim.dealPoint, anim.big]}>
          <IconCard style={styles.CardBig} card={face || 'BK'}/>
        </Animated.View> */}
      </>
    )
  }),
)

export const AnimationDealCards: FunctionComponent<DealCardsProps> = memo(
  forwardRef((props, ref) => {
    const {
      cardPositions,
      numberOfSeats,
      numberOfCards,
      dealPoint,
    } = props

    const [openCardList, setOpen] = useState([])
    const cardsCount = numberOfCards * numberOfSeats
    const { current: dealing } = useRef<Animated.Value>(new Animated.Value(0))
    const cardBack = ['CB', 'BK']

    const metadata = useMemo(() => Array(cardsCount).fill(0).map((_, id) => {
      const seatID = id % numberOfSeats
      const position = get(cardPositions, seatID)
      const cardNumber = Math.floor(id / numberOfSeats)
      const used = new Animated.Value(0)
      const open = new Animated.Value(0)
      return {
        id,
        open,
        seatID,
        used,
        cardNumber,
        position,
        begin: (id / cardsCount)
      }
    }), [numberOfSeats, numberOfCards])

    const openCards = (time, userPositionId, cards) => {
      const newOpenList = [...openCardList]
      const closeList = []
      const openList = []
      const closeValue = 0.5
      const openValue = 1
      cards.forEach((card, index) => {
        const id = (userPositionId + index * numberOfSeats)
        const meta = metadata[id]
        if (!meta || cardBack.includes(card)) {
          return null
        }
        newOpenList[id] = card

        if (isNumber(time) && time < CLOSE_DURATION) {
          meta.open.setValue((time / CLOSE_DURATION) / closeValue)
          closeList.push(
            Animated.timing(meta.open, {
              toValue: closeValue,
              duration: CLOSE_DURATION - time,
              useNativeDriver: true,
            })
          )
        } else {
          meta.open.setValue(closeValue)
        }

        if (isNumber(time) && time < OPEN_DURATION) {
          meta.open.setValue((time / OPEN_DURATION) / openValue)
          openList.push(
            Animated.timing(meta.open, {
              toValue: openValue,
              duration: OPEN_DURATION - time,
              useNativeDriver: true,
            })
          )
        } else {
          meta.open.setValue(openValue)
        }
      })
      Animated.parallel(closeList).start(() => {
        setOpen(newOpenList)
        requestAnimationFrame(() => {
          Animated.parallel(openList).start()
        })
      })
    }

    const dealCards = (time, seatIndices, cards, user) => {
      const anims = []
      seatIndices.forEach(seat => {
        Array(cards).fill(0).map((_, index) => {
          const id = (seat + index * numberOfSeats)
          const meta = metadata[id]
          if (meta) {
            if (isNumber(time) && time < ACTIVE_DURATION) {
              dealing.setValue(time / ACTIVE_DURATION)
              anims.push(
                Animated.timing(meta.used, {
                  toValue: 1,
                  duration: ACTIVE_DURATION - time,
                  useNativeDriver: true,
                })
              )
            } else {
              meta.used.setValue(1)
            }
          }
        })
      })
      if (isNumber(time) && time < DEALING_DURATION) {
        dealing.setValue(time / DEALING_DURATION)
        anims.push(
          Animated.timing(dealing, {
            toValue: 1,
            duration: DEALING_DURATION - time,
            useNativeDriver: true,
          })
        )
      } else {
        dealing.setValue(1)
      }
      requestAnimationFrame(() => {
        Animated.parallel(anims).start(() => {
          const start = time > DEALING_DURATION ? time - DEALING_DURATION : 0
          user && openCards(start, user.seatId, user.cards)
        })
      })
    }

    const removeCards = (userPositionId) => {
      const anims = []
      metadata.forEach(meta => {
        if (meta.seatID === userPositionId) {
          anims.push(
            Animated.timing(meta.used, {
              toValue: 0,
              duration: RESET_DURATION,
              useNativeDriver: true,
            })
          )
        }
      })
      Animated.parallel(anims).start()
    }

    const resetCards = () => {
      const anims = []
      metadata.forEach(meta => {
        anims.push(
          Animated.timing(meta.used, {
            toValue: 0,
            duration: RESET_DURATION,
            useNativeDriver: true,
          })
        )
      })
      Animated.parallel(anims).start(() => {
        dealing.setValue(0)
        openCardList.forEach((_, cardID) => {
          metadata[cardID].open.setValue(0)
        })
        setOpen([])
      })
    }

    useImperativeHandle(ref, () => ({ dealCards, openCards, removeCards, resetCards }))

    const components = useMemo(
      () => metadata.map(
        (meta) => {
          const cardFace = get(openCardList, meta.id)
          return (
            <CardDeal
              cardsCount={cardsCount}
              dealPoint={dealPoint}
              begin={meta.begin}
              dealing={dealing}
              open={meta.open}
              seatID={meta.seatID}
              used={meta.used}
              cardNumber={meta.cardNumber}
              position={meta.position}
              face={cardFace}
              key={meta.id}/>
          )
        }), [openCardList])

    return (<>{components}</>)
  }), () => true
)
