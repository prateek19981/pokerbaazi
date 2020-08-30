import * as React from 'react'
import { forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import { CardDeal } from './components/card'
import Props from './animation-deal-cards.props'
import { styles } from './animation-deal-cards.styles'
import isNumber from 'lodash/isNumber'
import get from 'lodash/get'

const DEALING_DURATION = 2500
const OPEN_DURATION = 500
const RESET_DURATION = 500

export const AnimationDealCards: React.FunctionComponent<Props> = memo(
  forwardRef((props, ref) => {
    const { current: dealing } = useRef<Animated.Value>(new Animated.Value(0))
    const { userPositions, numberOfSeats, numberOfCards } = props
    const [opneList, setOpen] = useState([])

    const cardsCount = numberOfCards * numberOfSeats
    const cardsAnimated = useMemo(() => Array(cardsCount).fill(0).map((_, id) => {
      const seatID = id % numberOfSeats
      const position = get(userPositions, seatID)
      const active = new Animated.Value(0)

      const open = new Animated.Value(0)
      const isOpen = Animated.multiply(active, open)

      const numberSeatCard = Math.floor(id / numberOfSeats)
      const move = Animated.multiply(active, dealing).interpolate({
        inputRange: [0, (id / cardsCount), 1],
        outputRange: [0, 0, 1],
      })
      const x = Animated.add(Animated.multiply(move, position.x), Animated.multiply(isOpen, numberSeatCard * 35))
      const y = Animated.add(Animated.multiply(move, position.y), Animated.multiply(isOpen, -10))
      const rotate = Animated.multiply(move, Animated.subtract(1, isOpen))

      const opacity = Animated.multiply(active, Animated.subtract(1, isOpen))

      const angle = rotate.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', (numberSeatCard % 2 === 0) ? '15deg' : '-15deg']
      })
      const scale = isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [1, 0, 0],
      })
      const scaleOpen = isOpen.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0, 0, 1],
      })

      return {
        id,
        open,
        angle,
        scale,
        active,
        opacity,
        scaleOpen,
        position: { x, y },
      }
    }), [numberOfSeats, numberOfCards])

    const dealCards = (time, cards) => {
      if (isNumber(time) && time < DEALING_DURATION) {
        dealing.setValue(time / DEALING_DURATION)
        cards.forEach(item => {
          item.cards.forEach((val, index) => {
            const id = item.userPositionId + index * numberOfSeats
            const anim = cardsAnimated[id]
            if (anim) {
              Animated.timing(anim.active, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
              }).start()
            }
          })
        })
        Animated.timing(dealing, {
          toValue: 1,
          duration: DEALING_DURATION - time,
          useNativeDriver: true,
        }).start()
      } else {
        dealing.setValue(1)
      }
    }

    const openCards = (time, userPositionId, cards) => {
      const newOpenList = [...opneList]
      cards.forEach((card, index) => {
        const id = userPositionId + index * numberOfSeats
        const anim = cardsAnimated[id]
        if (!anim) {
          return null
        }
        newOpenList[id] = card
        if (isNumber(time) && time < OPEN_DURATION) {
          anim.open.setValue(time / OPEN_DURATION)
          Animated.timing(anim.open, {
            toValue: 1,
            duration: OPEN_DURATION - time,
            useNativeDriver: true,
          }).start()
        } else {
          anim.open.setValue(1)
        }
        setOpen(newOpenList)
      })
    }

    const resetCards = () => {
      const animateds = []
      cardsAnimated.forEach(anim => {
        animateds.push(
          Animated.timing(anim.active, {
            toValue: 0,
            duration: RESET_DURATION,
            useNativeDriver: true,
          })
        )
        setOpen([])
      })
      Animated.parallel(animateds).start(() => {
        dealing.setValue(0)
        opneList.forEach((_, cardID) => {
          cardsAnimated[cardID].open.setValue(0)
        })
      })
    }

    useImperativeHandle(ref, () => ({ dealCards, openCards, resetCards }))

    const cardsComponents = useMemo(
      () => cardsAnimated.map(
        (card) => {
          const cardFace = get(opneList, card.id)

          return (
            <CardDeal
              angle={card.angle}
              opacity={card.opacity}
              scale={card.scale}
              scaleOpen={card.scaleOpen}
              open={card.open}
              position={card.position}
              face={cardFace}
              key={card.id}/>
          )
        }), [opneList])

    return (<>{cardsComponents}</>)
  }), () => true
)
