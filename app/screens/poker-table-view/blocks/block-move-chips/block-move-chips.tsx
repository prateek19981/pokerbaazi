import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { PlayerPoints } from '../../import/use-game-points'

import { Chip } from './components/chip/chip'
import { styles } from './block-move-chips.style'

const BET_DURATION = 150
const COLLECTION_DURATION = 500
const BANK_ANIMATION_DURATION = 50

const MOVE_STACKS_DURATION = 300

const maxSectionStacks = 7
const maxRowStacks = 3

const chipWidth = 64

const chipHeight = 20
const margin = 4

const {
  Value,
  add
} = Animated

type AnimatedValue = Animated.AnimatedInterpolation | Animated.AnimatedValue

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
  points: PlayerPoints,
  onCollectAnimationStart?: () => void
  onCollectAnimationEnd?: () => void
  onBetAnimationStart?: () => void
  onBetAnimationEnd?: () => void
  onWinAnimationStart?: () => void
  onWinAnimationEnd?: () => void
}

const initialChips = new Array(8).fill(0)

const getSum = amounts => Math.round(amounts.reduce((prev, c) => c ? prev + c : prev, 0))

const getStackInfo = (i) => {
  const section = Math.floor(i / maxSectionStacks)
  const row = (
    Math.floor((i - section * maxSectionStacks) / maxRowStacks) +
    section * maxRowStacks
  )
  return { section, row }
}

const initialStacks = new Array(14).fill(0)

export const BlockMoveChips: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref) => {
  const {
    points,
    onBetAnimationStart,
    onBetAnimationEnd,
    onCollectAnimationStart,
    onCollectAnimationEnd,
    onWinAnimationStart,
    onWinAnimationEnd,
  } = props

  const userAnimatedPoints = points.playerChips
  const bankAnimatedPoint = points.bank

  const self = useRef({
    betAnimationRequest: null,
    winAnimationRequest: null,
    betAnimation: null,
    collectAnimation: null,
    winAnimation: null,
    animationRequest: null,
    animation: null
  }).current

  const chipsActivity = useRef(initialChips.map(() => new Value(1))).current
  const [chipsAmounts, setChipsAmounts] = useState(initialChips)

  const stacksActivity = useRef(initialStacks.map(() => new Value(0))).current
  const [stacksAmounts, setStacksAmounts] = useState([])

  const chipsBet = useRef(initialChips.map(() => new Value(0))).current
  const animatedChipMoving = useRef(new Value(0)).current
  const animatedBank = useRef(new Value(0)).current

  const resetChips = () => {
    chipsBet.forEach(value => value.setValue(0))
    chipsActivity.forEach((el) => el.setValue(0))
    animatedChipMoving.setValue(0)
    setChipsAmounts([...initialChips])
  }

  const resetStacks = () => {
    stacksActivity.forEach((el, i) => el.setValue(0))
    setStacksAmounts([])
  }

  useEffect(() => {
    return () => {
      if (self.betAnimationRequest) {
        cancelAnimationFrame(self.betAnimationRequest)
      }
      if (self.winAnimationRequest) {
        cancelAnimationFrame(self.betAnimationRequest)
      }
      if (self.animationRequest) {
        cancelAnimationFrame(self.animationRequest)
      }
    }
  }, [self.betAnimationRequest, self.animationRequest, self.winAnimationRequest])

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

    if (time < BET_DURATION) {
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

    if (time < COLLECTION_DURATION) {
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

    const keys = positionsAmounts.reduce((previous, item) => {
      previous[item.seatId] = item
      return previous
    }, {})
    // set active chips

    chipsActivity.forEach((value, index) => {
      const winAnimatedPoint = keys[index] || null
      value.setValue(winAnimatedPoint ? 1 : 0)
      chipsBet[index].setValue(winAnimatedPoint ? 1 : 0)

      newChipsAmounts[index] = (winAnimatedPoint && winAnimatedPoint.amount) || 0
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

    if (time < COLLECTION_DURATION) {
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

  const updateStacks = (time, newStacks) => {
    setStacksAmounts(newStacks)

    if (self.animationRequest) {
      cancelAnimationFrame(self.animationRequest)
      self.animationRequest = null
    }

    if (self.animation) {
      self.animation.stop()
      self.animation = null
    }

    if (time < MOVE_STACKS_DURATION) {
      self.animationRequest = requestAnimationFrame(() => {
        if (time) {
          newStacks.forEach((el, i) => {
            stacksActivity[i].setValue(time / MOVE_STACKS_DURATION)
          })
        }

        self.animation =
          Animated.sequence([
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
            }),
            Animated.parallel(stacksActivity.map((value, i) => (
              Animated.timing(value, {
                toValue: newStacks[i] ? 1 : 0,
                duration: MOVE_STACKS_DURATION,
                useNativeDriver: true,
              })
            )))
          ]).start()
      })
    } else {
      stacksActivity.forEach((value, i) => value.setValue(newStacks[i] ? 1 : 0))
    }
  }

  useImperativeHandle(ref, () => {
    return {
      betChips,
      collectChips,
      winChips,
      updateStacks,
      reset: () => {
        resetChips()
        resetStacks()
      },
    }
  })

  const stacksPositions = useMemo(() => {
    const rows = []

    stacksActivity.forEach((el, i) => {
      const { row } = getStackInfo(i)

      if (!rows[row]) {
        rows[row] = []
      }

      rows[row].push(i)
    })

    const chipsWidthWithMargin = chipWidth + margin
    const columnPositions = [
      [0, chipsWidthWithMargin / 2, chipsWidthWithMargin],
      [-chipsWidthWithMargin / 2, chipsWidthWithMargin / 2, 0],
      [-chipsWidthWithMargin, 0, chipsWidthWithMargin]
    ]

    return stacksActivity.map((isActive, i) => {
      const { row } = getStackInfo(i)
      const columns = rows[row]

      const indexColumn = columns.findIndex(el => i === el)
      const totalItemsColumn = columns.reduce((prev, c) => (
        prev ? add(prev, stacksActivity[c] || 0) : stacksActivity[c]
      ), 0)

      const offsetY = row * (chipHeight + margin)
      const offsetX = totalItemsColumn.interpolate({
        inputRange: [1, 2, 3],
        outputRange: columnPositions.map((positions, i) => positions[indexColumn]),
        extrapolate: 'clamp'
      })

      return {
        y: add(bankAnimatedPoint.y, offsetY),
        x: add(bankAnimatedPoint.x, offsetX)
      }
    })
  }, [stacksActivity, bankAnimatedPoint])

  const stacksComponents = useMemo(() => stacksActivity.map((isActive, index) => {
    const amount = stacksAmounts[index] || 0
    const currentBankAnimatedPoint = stacksPositions[index]

    return (
      <Chip
        key={index}
        isBankComponent
        positionBank={currentBankAnimatedPoint}
        animatedBank={animatedBank}
        isActive={isActive}
        amount={amount}
      />
    )
  }), [animatedBank, stacksAmounts, stacksActivity, stacksPositions])

  const chipsComponents = useMemo(() => chipsActivity.map((isActive, index) => {
    const position = userAnimatedPoints[index] || { x: new Value(0), y: new Value(0) }
    const amount = chipsAmounts[index] || 0
    const bet = chipsBet[index]

    return (
      <Chip
        key={index}
        position={position}
        positionBank={bankAnimatedPoint}
        isActive={isActive}
        animatedBet={bet.interpolate({
          inputRange: [0, BET_DURATION],
          outputRange: [0, 1],
        })}
        animatedChipMoving={animatedChipMoving.interpolate({
          inputRange: [0, COLLECTION_DURATION],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })}
        amount={amount}
      />
    )
  }), [animatedChipMoving, bankAnimatedPoint, chipsActivity, chipsAmounts, chipsBet, userAnimatedPoints])

  return (
    <>
      <Animated.Text style={styles.Text}>
        Total Pot {getSum(chipsAmounts) + getSum(stacksAmounts)}
      </Animated.Text>
      {stacksComponents}
      {chipsComponents}
    </>

  )
}), () => true)
