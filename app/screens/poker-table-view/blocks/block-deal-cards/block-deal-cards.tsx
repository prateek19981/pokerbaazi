import * as React from 'react'
import { forwardRef, FunctionComponent, memo, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { IconCard } from '@components'
import { Device } from '@utils'
import { DealCardProps, DealCardsProps } from './block-deal-cards.props'
import { styles } from './block-deal-cards.styles'

const DEALING_DURATION = 400
const OPEN_DURATION = 500
const CLOSE_DURATION = 500
const RESET_DURATION = 500
const ACTIVE_DURATION = 500

const CardDeal: FunctionComponent<DealCardProps> = memo(forwardRef((props, ref) => {
  const {
    id,
    visibles,
    position,
    open,
    face,
    dealing,
    visible,
    cardNumber,
    dealPoint = {
      x: -7.5 * Device.tableScale + Device.tableWidth / 2,
      y: -10 * Device.tableScale + Device.tableHeight / 2,
    },
  } = props

  const anim = useMemo(() => {
    const from = Animated.divide(id, visibles)
    const to = Animated.divide(Animated.add(id, 1), visibles)
    const move = Animated.divide(
      Animated.subtract(dealing, from),
      Animated.subtract(to, from)
    ).interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp'
    })

    const moveEnd = move.interpolate({
      inputRange: [0, 0.9, 1],
      outputRange: [0, 0, 1],
    })

    const isOpen = Animated.multiply(visible, Animated.multiply(moveEnd, open))
    const translateX = Animated.add(Animated.multiply(move, position.x), Animated.multiply(isOpen, cardNumber * 12.5))
    const translateY = Animated.add(Animated.multiply(move, position.y), Animated.multiply(isOpen, -10))
    const angle = Animated.multiply(move, Animated.subtract(1, isOpen))
    const opacity = Animated.multiply(Animated.multiply(visible, move), isOpen.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 0, 1],
    }))

    const deg = (cardNumber * 15)
    const rotate = angle.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', `${deg}deg`],
    })

    const scale = isOpen.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0.5, 0, 1],
    })

    return {
      left: dealPoint.x,
      top: dealPoint.y,
      transform: [
        { translateX },
        { translateY },
        { translateY: +10 },
        { rotate },
        { translateY: -10 },
        { scale },
      ],
      opacity,
    }
  }, [id, visibles, dealing, visible, open, position.x, position.y, cardNumber, dealPoint.x, dealPoint.y])

  return (
    <>
      <Animated.View style={[styles.Container, anim]}>
        <IconCard style={styles.Card} card={face || 'BK'}/>
      </Animated.View>
    </>
  )
}))

export const BlockDealCards: FunctionComponent<DealCardsProps> = memo(forwardRef((props, ref) => {
  const {
    points,
    numberOfSeats,
    numberOfCards,
    dealPoint,
  } = props

  const [openCardList, setOpen] = useState([])
  const { current: dealing } = useRef<Animated.Value>(new Animated.Value(0))
  const { current: visibles } = useRef<Animated.Value>(new Animated.Value(1))
  const dealingStatus = useRef<number>(0)
  const cardBack = ['CB', 'BK']

  const metadata = useMemo(() => Array(numberOfCards * numberOfSeats).fill(0).map((_, id) => {
    const seatID = id % numberOfSeats
    return {
      seatID,
      id: new Animated.Value(0),
      open: new Animated.Value(0),
      visible: new Animated.Value(0),
      cardNumber: Math.floor(id / numberOfSeats),
      position: points.playerCards[seatID]
    }
  }), [numberOfCards, numberOfSeats, points.playerCards])

  const openCards = (time, userPositionId, cards) => {
    const newOpenList = [...openCardList]
    const closeList = []
    const openList = []
    const closeValue = 0.5
    const openValue = 1
    if (dealingStatus.current < 2) {
      console.log('[openCards] Cards not yet dealt')
      return null
    }
    cards.forEach((card, index) => {
      const id = (userPositionId + index * numberOfSeats)
      const meta = metadata[id]
      if (!meta || cardBack.includes(card)) {
        return null
      }
      newOpenList[id] = card
      if (time < CLOSE_DURATION) {
        meta.open.setValue((time / CLOSE_DURATION) / closeValue)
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

      if (time < OPEN_DURATION) {
        meta.open.setValue((time / OPEN_DURATION) / openValue)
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
    Animated.parallel(closeList).start(() => {
      setOpen(newOpenList)
      requestAnimationFrame(() => {
        Animated.parallel(openList).start()
      })
    })
  }

  const removeCards = (userPositionId) => {
    const anims = []
    if (dealingStatus.current < 2) {
      console.log('[removeCards] Cards not yet dealt')
      return null
    }
    metadata.forEach(meta => {
      if (meta.seatID === userPositionId) {
        anims.push(
          Animated.timing(meta.visible, {
            toValue: 0,
            duration: RESET_DURATION,
            useNativeDriver: true,
          }),
        )
      }
    })
    Animated.parallel(anims).start()
  }

  const resetCards = () => {
    const anims = []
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
        meta.open.setValue(0)
      })
      setOpen([])
    })
  }

  const dealCards = (time, seatIndices, cards, user) => {
    const anims = []
    const cardsCount = seatIndices.length * numberOfCards
    const duration = DEALING_DURATION * cardsCount
    if (dealingStatus.current !== 0) {
      console.log('[dealCards] already been launched')
      return null
    }
    dealingStatus.current = 1
    visibles.setValue(cardsCount)
    seatIndices.sort().forEach((seat, index) => {
      Array(cards).fill(0).map((_, card) => {
        const id = (seat + card * numberOfSeats)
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
                easing: Easing.linear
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
          easing: Easing.linear
        }),
      )
    } else {
      dealing.setValue(1)
    }
    requestAnimationFrame(() => {
      Animated.parallel(anims).start(({ finished }) => {
        if (finished) {
          dealingStatus.current = 2
          const start = time > duration ? time - duration : 0
          finished && user && openCards(start, user.seatId, user.cards)
        }
      })
    })
  }

  useImperativeHandle(ref, () => ({ dealCards, openCards, removeCards, resetCards }))

  const components = useMemo(
    () => metadata.map(
      (meta, key) => {
        const cardFace = openCardList[key]
        return (
          <CardDeal
            id={meta.id}
            visibles={visibles}
            dealPoint={dealPoint}
            dealing={dealing}
            open={meta.open}
            seatID={meta.seatID}
            visible={meta.visible}
            cardNumber={meta.cardNumber}
            position={meta.position}
            face={cardFace}
            key={`CardDeal-${key}`}/>
        )
      }), [metadata, openCardList, visibles, dealPoint, dealing])

  return (<>{components}</>)
}), () => true)
