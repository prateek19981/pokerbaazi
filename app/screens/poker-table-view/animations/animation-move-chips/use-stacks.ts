import { useEffect, useMemo, useRef, useState } from 'react'
import { Animated, Easing } from 'react-native'
import isNumber from 'lodash/isNumber'

const {
  Value,
  add,
} = Animated

const MOVE_STACKS_DURATION = 300
const BANK_ANIMATION_DURATION = 50

const maxSectionStacks = 7
const maxRowStacks = 3

const chipWidth = 64

const chipHeight = 20
const margin = 4

const initialStacks = new Array(14).fill(0)

const getStackInfo = (i) => {
  const section = Math.floor(i / maxSectionStacks)
  const row = (
    Math.floor((i - section * maxSectionStacks) / maxRowStacks) +
    section * maxRowStacks
  )
  return { section, row }
}
export const useStacks = (bankPosition, animatedBank) => {
  const self = useRef({
    animationRequest: null,
    animation: null
  }).current

  const activity = useRef(initialStacks.map(() => new Value(0))).current
  const [amounts, setAmounts] = useState([])

  useEffect(() => {
    return () => {
      if (self.animationRequest) {
        cancelAnimationFrame(self.animationRequest)
      }
    }
  }, [self.animationRequest])

  const reset = () => {
    activity.forEach((el, i) => el.setValue(0))
    setAmounts([])
  }

  const update = (time, newStacks) => {
    setAmounts(newStacks)

    if (self.animationRequest) {
      cancelAnimationFrame(self.animationRequest)
      self.animationRequest = null
    }

    if (self.animation) {
      self.animation.stop()
      self.animation = null
    }

    if (isNumber(time) && time < MOVE_STACKS_DURATION) {
      self.animationRequest = requestAnimationFrame(() => {
        if (time) {
          newStacks.forEach((el, i) => {
            activity[i].setValue(time / MOVE_STACKS_DURATION)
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
            Animated.parallel(activity.map((value, i) => (
              Animated.timing(value, {
                toValue: newStacks[i] ? 1 : 0,
                duration: MOVE_STACKS_DURATION,
                useNativeDriver: true,
              })
            )))
          ]).start()
      })
    } else {
      activity.forEach((value, i) => value.setValue(newStacks[i] ? 1 : 0))
    }
  }

  const positions = useMemo(() => {
    const rows = []

    activity.forEach((el, i) => {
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

    return activity.map((isActive, i) => {
      const { row } = getStackInfo(i)
      const columns = rows[row]

      const indexColumn = columns.findIndex(el => i === el)
      const totalItemsColumn = columns.reduce((prev, c) => (
        prev ? add(prev, activity[c] || 0) : activity[c]
      ), 0)

      const offsetY = row * (chipHeight + margin)
      const offsetX = totalItemsColumn.interpolate({
        inputRange: [1, 2, 3],
        outputRange: columnPositions.map((positions, i) => positions[indexColumn]),
        extrapolate: 'clamp'
      })

      return {
        y: add(bankPosition.y, offsetY),
        x: add(bankPosition.x, offsetX)
      }
    })
  }, [activity, bankPosition.x, bankPosition.y])

  return {
    positions,
    amounts,
    activity,
    update,
    reset,
    setAmounts: setAmounts
  }
}
