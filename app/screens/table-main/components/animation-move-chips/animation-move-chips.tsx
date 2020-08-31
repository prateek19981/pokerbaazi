import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState, useEffect } from 'react'
import { Animated, Easing } from 'react-native'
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
  userPositionId: number
  amount: number
}

interface Props {
  ref?: Ref<{
     betChips: (time: number, seats: Seat[]) => void
     collectChips: (time: number, stacks: number[]) => void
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

const getSum = amounts => amounts.reduce((prev, c) => prev + c, 0)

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

    const animatedBet = useRef(new Value(0)).current
    const animatedChipMoving = useRef(new Value(0)).current
    const animatedBank = useRef(new Value(0)).current

    const stacks = useStacks(bankPosition)

    useEffect(() => {
      return () => {
        if (self.betAnimationRequest) {
          cancelAnimationFrame(self.betAnimationRequest)
        }
        if (self.winAnimationRequest) {
          cancelAnimationFrame(self.betAnimationRequest)
        }
      }
    }, [])

    const resetChips = () => {
      animatedBet.setValue(0)
      animatedChipMoving.setValue(0)
      chipsActivity.forEach((el) => el.setValue(0))
      setChipsAmounts([...initialChips])
    }

    const betChips = (time, positionsAmounts = []) => {
      const newAmounts = [...chipsAmounts]

      positionsAmounts.forEach(({ userPositionId, amount }) => {
        chipsActivity[userPositionId].setValue(1)
        newAmounts[userPositionId] = amount
      })

      setChipsAmounts(newAmounts)

      if (self.betAnimationRequest) {
        cancelAnimationFrame(self.betAnimationRequest)
        self.betAnimationRequest = null
      }

      if (self.betAnimation) {
        self.betAnimation.stop()
        self.betAnimation = null
      }

      if (isNumber(time) && time < BET_DURATION) {
        self.betAnimationRequest = requestAnimationFrame(() => {
          !!onBetAnimationStart && onBetAnimationStart()
          animatedBet.setValue(time)
          Animated.timing(animatedBet, {
            toValue: BET_DURATION,
            duration: BET_DURATION - time,
            useNativeDriver: true,
          }).start(() => {
            self.betAnimationRequest = null
            self.betAnimation = null
            !!onBetAnimationEnd && onBetAnimationEnd()
          })
        })
      } else {
        animatedBet.setValue(BET_DURATION)
      }
    }

    const collectChips = (time, newStacks) => {
      if (self.collectAnimation) {
        self.collectAnimation.stop()
        self.collectAnimation = null
      }

      if (isNumber(time) && time < COLLECTION_DURATION) {
        animatedChipMoving.setValue(time)
        !!onCollectAnimationStart && onCollectAnimationStart()
        self.collectAnimation = Animated.sequence([
          Animated.timing(animatedChipMoving, {
            toValue: COLLECTION_DURATION,
            duration: COLLECTION_DURATION - time,
            useNativeDriver: true,
          }),
          // bank bump
          Animated.timing(animatedBank, {
            toValue: 1,
            duration: BANK_ANIMATION_DURATION,
            useNativeDriver: true,
            easing: Easing.out(Easing.ease),
          }),
          Animated.timing(animatedBank, {
            toValue: 0,
            duration: BANK_ANIMATION_DURATION,
            useNativeDriver: true,
            easing: Easing.in(Easing.ease),
          })
        ]).start(({ finished }) => {
          self.collectAnimation = null
          stacks.update(time > COLLECTION_DURATION ? time - COLLECTION_DURATION : 0, newStacks)
          setChipsAmounts([...initialChips])
          !!onCollectAnimationEnd && onCollectAnimationEnd()
        })
      } else {
        animatedChipMoving.setValue(COLLECTION_DURATION)

        // clear chips amount data
        setChipsAmounts([...initialChips])
        stacks.update(null, newStacks)
      }
    }

    const winChips = (time, positionsAmounts = [], stackIndex) => {
      const newChipsAmounts = [...chipsAmounts]

      const keys = keyBy(positionsAmounts, 'userPositionId')
      animatedBet.setValue(BET_DURATION)
      // set active chips
      chipsActivity.forEach((value, index) => {
        const winPosition = get(keys, index, null)
        value.setValue(winPosition ? 1 : 0)
        newChipsAmounts[index] = get(winPosition, 'amount', 0)
      })

      setChipsAmounts(newChipsAmounts)
      stacks.setAmounts(stacks.amounts.filter((el, index) => index !== stackIndex))

      if (self.winAnimationRequest) {
        cancelAnimationFrame(self.winAnimationRequest)
        self.winAnimationRequest = null
      }

      if (self.winAnimation) {
        self.winAnimation.stop()
        self.winAnimation = null
      }

      if (isNumber(time) && time < COLLECTION_DURATION) {
        animatedChipMoving.setValue(BET_DURATION)

        self.winAnimationRequest = requestAnimationFrame(() => {
          !!onWinAnimationStart && onWinAnimationStart()
          self.winAnimation = Animated.sequence([
            Animated.parallel([
              // Move winning chips to users
              Animated.timing(animatedChipMoving, {
                toValue: 0,
                duration: COLLECTION_DURATION - time,
                useNativeDriver: true,
              }),
              Animated.timing(stacks.activity[stackIndex], {
                toValue: 0,
                duration: COLLECTION_DURATION - time,
                useNativeDriver: true,
              })
            ]),
            // Hide all chips after moving finished
            Animated.timing(animatedBet, {
              delay: 500,
              toValue: BET_DURATION * 2,
              duration: BET_DURATION,
              useNativeDriver: true,
            })
          ]).start(({ finished }) => {
            self.winAnimation = null
            self.winAnimationRequest = null
            resetChips()
            !!onWinAnimationEnd && onWinAnimationEnd()
          })
        })
      } else {
        animatedChipMoving.setValue(0)
        stacks.activity[stackIndex].setValue(0)
        resetChips()
      }
    }

    useImperativeHandle(ref, () => {
      return {
        betChips,
        collectChips,
        winChips,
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
    }), [stacks.amounts])

    const chipsComponents = useMemo(() => chipsActivity.map((isActive, index) => {
      const position = get(userPositions, index, { x: 0, y: 0 })
      const amount = get(chipsAmounts, index, 0)

      return (
        <Chip
          key={index}
          position={position}
          positionBank={bankPosition}
          isActive={isActive}
          animatedBet={animatedBet.interpolate({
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
    }), [chipsAmounts])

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
