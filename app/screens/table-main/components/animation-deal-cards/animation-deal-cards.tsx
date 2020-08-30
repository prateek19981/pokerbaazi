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
    const {
      userPositions,
      numberOfSeats,
      numberOfCards
    } = props

    const [opneList, setOpen] = useState([])
    const cardsCount = numberOfCards * numberOfSeats
    const { current: dealing } = useRef<Animated.Value>(new Animated.Value(0))

    const metadatas = useMemo(() => Array(cardsCount).fill(0).map((_, id) => {
      const seatID = id % numberOfSeats
      const position = get(userPositions, seatID)
      const numberSeatCard = Math.floor(id / numberOfSeats)
      const active = new Animated.Value(0)
      const open = new Animated.Value(0)
      return {
        id,
        open,
        seatID,
        active,
        numberSeatCard,
        position,
        begin: (id / cardsCount)
      }
    }), [numberOfSeats, numberOfCards])

    const dealCards = (time, cards) => {
      if (isNumber(time) && time < DEALING_DURATION) {
        dealing.setValue(time / DEALING_DURATION)
        cards.forEach(item => {
          item.cards.forEach((val, index) => {
            const id = item.userPositionId + index * numberOfSeats
            const meta = metadatas[id]
            if (meta) {
              Animated.timing(meta.active, {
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
        const meta = metadatas[id]
        if (!meta) {
          return null
        }
        newOpenList[id] = card
        if (isNumber(time) && time < OPEN_DURATION) {
          meta.open.setValue(time / OPEN_DURATION)
          Animated.timing(meta.open, {
            toValue: 1,
            duration: OPEN_DURATION - time,
            useNativeDriver: true,
          }).start()
        } else {
          meta.open.setValue(1)
        }
        setOpen(newOpenList)
      })
    }

    const resetCards = () => {
      const animateds = []
      metadatas.forEach(meta => {
        animateds.push(
          Animated.timing(meta.active, {
            toValue: 0,
            duration: RESET_DURATION,
            useNativeDriver: true,
          })
        )
      })
      Animated.parallel(animateds).start(() => {
        dealing.setValue(0)
        opneList.forEach((_, cardID) => {
          metadatas[cardID].open.setValue(0)
        })
        setOpen([])
      })
    }

    useImperativeHandle(ref, () => ({ dealCards, openCards, resetCards }))

    const components = useMemo(
      () => metadatas.map(
        (card) => {
          const cardFace = get(opneList, card.id)
          return (
            <CardDeal
              begin={card.begin}
              dealing={dealing}
              open={card.open}
              seatID={card.seatID}
              active={card.active}
              numberSeatCard={card.numberSeatCard}
              position={card.position}
              face={cardFace}
              key={card.id}/>
          )
        }), [opneList])

    return (<>{components}</>)
  }), () => true
)
