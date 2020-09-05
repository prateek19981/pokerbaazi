import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated } from 'react-native'
import get from 'lodash/get'
import isNumber from 'lodash/isNumber'
import keyBy from 'lodash/keyBy'

import { Chip } from './components/chip/chip'
import { styles } from './animation-move-chips.style'
import { useStacks } from './use-stacks'

const BET_DURATION = 150
const COLLECTION_DURATION = 500
const BANK_ANIMATION_DURATION = 50

const {
  Value,
} = Animated

type AnimatedValue = Animated.AnimatedInterpolation | Animated.AnimatedValue

interface Position {
  x: AnimatedValue,
  y: AnimatedValue
}
interface Seat {
  seatId: number
  amount: number
}

interface Props {
  ref?: Ref<{
     betChips: (time: number, seats: Seat[]) => void
     collectChips: (time: number) => void
     winChips: (time: number, seats: Seat[], stackIndex: number) => void
     reset: () => void
  }>
  userPositions: Position[]
  bankPosition: Position
  onCollectAnimationStart?: () => void
  onCollectAnimationEnd?: () => void
  onBetAnimationStart?: () => void
  onBetAnimationEnd?: () => void
  onWinAnimationStart?: () => void
  onWinAnimationEnd?: () => void
}

const initialChips = new Array(8).fill(0)

const getSum = amounts => Math.round(amounts.reduce((prev, c) => c ? prev + c : prev, 0))

export const AnimationMoveChips: React.FunctionComponent<Props> = memo(
  forwardRef((props: Props, ref) => {
    const {
      userPositions = [],
      bankPosition,
      onBetAnimationStart,
      onBetAnimationEnd,
      onCollectAnimationStart,
      onCollectAnimationEnd,
      onWinAnimationStart,
      onWinAnimationEnd,
    } = props

    const self = useRef({
      betAnimationRequest: null,
      winAnimationRequest: null,
      betAnimation: null,
      collectAnimation: null,
      winAnimation: null
    }).current

    const chipsActivity = useRef(initialChips.map(() => new Value(0))).current
    const [chipsAmounts, setChipsAmounts] = useState(initialChips)

    const chipsBet = useRef(initialChips.map(() => new Value(0))).current
    const animatedChipMoving = useRef(new Value(0)).current
    const animatedBank = useRef(new Value(0)).current

    const resetChips = () => {
      chipsBet.forEach(value => value.setValue(0))
      chipsActivity.forEach((el) => el.setValue(0))
      animatedChipMoving.setValue(0)
      setChipsAmounts([...initialChips])
    }

    const stacks = useStacks(bankPosition, animatedBank)

    useEffect(() => {
      return () => {
        if (self.betAnimationRequest) {
          cancelAnimationFrame(self.betAnimationRequest)
        }
        if (self.winAnimationRequest) {
          cancelAnimationFrame(self.betAnimationRequest)
        }
      }
    }, [self.betAnimationRequest, self.winAnimationRequest])

    const betChips = (time, positionsAmounts = []) => {
      const newAmounts = [...chipsAmounts]
      animatedChipMoving.setValue(0)
      const animatedChips = positionsAmounts.map(({ seatId, amount }) => {
        chipsActivity[seatId].setValue(1)

        newAmounts[seatId] = amount

        return chipsBet[seatId]
      })
      setChipsAmounts(newAmounts)

      if (self.betAnimationRequest) {
        cancelAnimationFrame(self.betAnimationRequest)
        self.betAnimationRequest = null
      }

      if (isNumber(time) && time < BET_DURATION) {
        self.betAnimationRequest = requestAnimationFrame(() => {
          !!onBetAnimationStart && onBetAnimationStart()

          if (time) {
            animatedChips.forEach(value => {
              value.setValue(time)
            })
          }

          self.betAnimation = Animated.parallel(animatedChips.map(value => (
            Animated.timing(value, {
              toValue: BET_DURATION,
              duration: BET_DURATION - time,
              useNativeDriver: true,
            })
          ))).start(() => {
            self.betAnimationRequest = null
            self.betAnimation = null
            !!onBetAnimationEnd && onBetAnimationEnd()
          })
        })
      } else {
        animatedChips.forEach(value => {
          value.setValue(BET_DURATION)
        })
      }
    }

    const collectChips = (time) => {
      if (self.collectAnimation) {
        self.collectAnimation.stop()
        self.collectAnimation = null
      }

      if (isNumber(time) && time < COLLECTION_DURATION) {
        animatedChipMoving.setValue(time)
        !!onCollectAnimationStart && onCollectAnimationStart()
        self.collectAnimation = Animated.timing(animatedChipMoving, {
          toValue: COLLECTION_DURATION,
          duration: COLLECTION_DURATION - time,
          useNativeDriver: true,
        }).start(() => {
          self.collectAnimation = null
          chipsActivity.forEach(value => value.setValue(0))
          setChipsAmounts([...initialChips])
          !!onCollectAnimationEnd && onCollectAnimationEnd()
        })
      } else {
        animatedChipMoving.setValue(COLLECTION_DURATION)
        chipsActivity.forEach(value => value.setValue(0))

        // clear chips amount data
        setChipsAmounts([...initialChips])
      }
    }

    const winChips = (time, positionsAmounts = []) => {
      const newChipsAmounts = [...chipsAmounts]

      const keys = keyBy(positionsAmounts, 'seatId')
      // set active chips

      chipsActivity.forEach((value, index) => {
        const winPosition = get(keys, index, null)
        value.setValue(winPosition ? 1 : 0)
        chipsBet[index].setValue(winPosition ? 1 : 0)

        newChipsAmounts[index] = get(winPosition, 'amount', 0)
      })

      setChipsAmounts(newChipsAmounts)

      if (self.winAnimationRequest) {
        cancelAnimationFrame(self.winAnimationRequest)
        self.winAnimationRequest = null
      }

      if (self.winAnimation) {
        self.winAnimation.stop()
        self.winAnimation = null
      }

      if (isNumber(time) && time < COLLECTION_DURATION) {
        animatedChipMoving.setValue(COLLECTION_DURATION)

        self.winAnimationRequest = requestAnimationFrame(() => {
          !!onWinAnimationStart && onWinAnimationStart()
          self.winAnimation = Animated.timing(animatedChipMoving, {
            toValue: 0,
            duration: COLLECTION_DURATION - time,
            useNativeDriver: true,
          }).start(({ finished }) => {
            self.winAnimation = null
            self.winAnimationRequest = null
            resetChips()
            !!onWinAnimationEnd && onWinAnimationEnd()
          })
        })
      } else {
        animatedChipMoving.setValue(0)
        resetChips()
      }
    }

    useImperativeHandle(ref, () => {
      return {
        betChips,
        collectChips,
        winChips,
        updateStacks: stacks.update,
        reset: () => {
          resetChips()
          stacks.reset()
        },
      }
    })

    const stacksComponents = useMemo(() => stacks.activity.map((isActive, index) => {
      const amount = get(stacks.amounts, index, 0)
      const currentBankPosition = get(stacks.positions, index, 0)

      return (
        <Chip
          key={index}
          isBankComponent
          positionBank={currentBankPosition}
          animatedBank={animatedBank}
          isActive={isActive}
          amount={amount}
        />
      )
    }), [animatedBank, stacks.activity, stacks.amounts, stacks.positions])

    const chipsComponents = useMemo(() => chipsActivity.map((isActive, index) => {
      const position = get(userPositions, index, { x: 0, y: 0 })
      const amount = get(chipsAmounts, index, 0)
      const bet = get(chipsBet, index, 0)

      return (
        <Chip
          key={index}
          position={position}
          positionBank={bankPosition}
          isActive={isActive}
          animatedBet={bet.interpolate({
            inputRange: [0, BET_DURATION],
            outputRange: [0, 1],
          })}
          animatedChipMoving={animatedChipMoving.interpolate({
            inputRange: [0, COLLECTION_DURATION],
            outputRange: [0, 1],
            extrapolate: 'clamp'
          })}
          amount={amount}
        />
      )
    }), [animatedChipMoving, bankPosition, chipsActivity, chipsAmounts, chipsBet, userPositions])

    return (
      <>
        <Animated.Text style={styles.Text}>
          Total Pot {getSum(chipsAmounts) + getSum(stacks.amounts)}
        </Animated.Text>
        {stacksComponents}
        {chipsComponents}
      </>

    )
  }),
  () => true)
