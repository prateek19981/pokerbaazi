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
const ACTIVE_DURATION = 500

export const AnimationDealCards: React.FunctionComponent<Props> = memo(
  forwardRef((props, ref) => {
    const {
      userPositions,
      numberOfSeats,
      numberOfCards,
      center,
    } = props

    const [opneList, setOpen] = useState([])
    const cardsCount = numberOfCards * numberOfSeats
    const { current: dealing } = useRef<Animated.Value>(new Animated.Value(0))

    const metadata = useMemo(() => Array(cardsCount).fill(0).map((_, id) => {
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
      const anims = []
      const newOpenList = [...opneList]

      cards.forEach(item => {
        item.cards.forEach((val, index) => {
          const id = (item.userPositionId + index * numberOfSeats)
          const meta = metadata[id]
          if (meta) {
            if (val !== 'BK') {
              newOpenList[id] = val
              meta.open.setValue(1)
            }
            if (isNumber(time) && time < ACTIVE_DURATION) {
              dealing.setValue(time / ACTIVE_DURATION)
              anims.push(
                Animated.timing(meta.active, {
                  toValue: 1,
                  duration: ACTIVE_DURATION - time,
                  useNativeDriver: true,
                })
              )
            } else {
              meta.active.setValue(1)
            }
          } else {
            console.log('[dealCards] Not Found Cards:', item.userPositionId, index)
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
        requestAnimationFrame(() => {
          Animated.parallel(anims).start()
        })
      } else {
        dealing.setValue(1)
      }

      if (newOpenList.length) {
        setOpen(newOpenList)
      }
    }

    const openCards = (time, userPositionId, cards) => {
      console.log(time, userPositionId, cards)
      const newOpenList = [...opneList]
      cards.forEach((card, index) => {
        const id = (userPositionId + index * numberOfSeats)
        const meta = metadata[id]
        if (!meta) {
          console.log('[openCards] Not Found Cards:', userPositionId, index)
          return null
        }
        newOpenList[id] = card
        if (isNumber(time) && time < OPEN_DURATION) {
          requestAnimationFrame(() => {
            meta.open.setValue(time / OPEN_DURATION)
            Animated.timing(meta.open, {
              toValue: 1,
              duration: OPEN_DURATION - time,
              useNativeDriver: true,
            }).start()
          })
        } else {
          meta.open.setValue(1)
        }
      })
      setOpen(newOpenList)
    }

    const removeCards = (userPositionId) => {
      const anims = []
      metadata.forEach(meta => {
        if (meta.seatID === userPositionId) {
          anims.push(
            Animated.timing(meta.active, {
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
          Animated.timing(meta.active, {
            toValue: 0,
            duration: RESET_DURATION,
            useNativeDriver: true,
          })
        )
      })
      Animated.parallel(anims).start(() => {
        dealing.setValue(0)
        opneList.forEach((_, cardID) => {
          metadata[cardID].open.setValue(0)
        })
        setOpen([])
      })
    }

    useImperativeHandle(ref, () => ({ dealCards, openCards, removeCards, resetCards }))

    const components = useMemo(
      () => metadata.map(
        (meta) => {
          const cardFace = get(opneList, meta.id)
          return (
            <CardDeal
              cardsCount={cardsCount}
              center={center}
              begin={meta.begin}
              dealing={dealing}
              open={meta.open}
              seatID={meta.seatID}
              active={meta.active}
              numberSeatCard={meta.numberSeatCard}
              position={meta.position}
              face={cardFace}
              key={meta.id}/>
          )
        }), [opneList])

    return (<>{components}</>)
  }), () => true
)
