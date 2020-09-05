import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Animated, { Clock, stopClock } from 'react-native-reanimated'
import { useConst, timing } from 'react-native-redash'
import get from 'lodash/get'
import union from 'lodash/union'
import isNumber from 'lodash/isNumber'
import { Device } from '@utils'

const {
  interpolate,
  add,
  Value,
  Extrapolate,
  cond,
  eq,
  call,
  block,
  set,
  onChange,
  debug,
} = Animated

const width = Device.screenWidth

const START = 0
const END = 1

const DURATION = 500

const LEFT = -width
const CENTER = 0
const RIGHT = width

const VISIBLE = 1
const HIDDEN = 0

const indexBy = (arr, keyName) => {
  const indexes = {}

  arr.forEach((el, index) => {
    indexes[el[keyName]] = index
  })

  return indexes
}

interface AnimatedListOptions {
  height: number,
  shouldAnimate: boolean,
  offsetY: number,
  layoutHeight: number
}

const initOptionsValues = {
  height: 108,
  shouldAnimate: true,
  offsetY: 0,
  layoutHeight: 0,
}

const useAnimatedList = (list: Array<any>, options: AnimatedListOptions = initOptionsValues) => {
  const {
    height,
    shouldAnimate,
    offsetY,
    layoutHeight,
  } = options

  const numberItemsAbove = Math.floor(offsetY / height)

  const value = useConst(new Value(START))
  const clock = useConst(new Clock())

  const self = useConst({
    indexes: {},
    isAnimating: false,
    transYForScroll: new Value(0),
    updateNewList: null
  })

  const [oldList, setOldList] = useState(list)
  const [newList, setNewList] = useState(list)

  self.updateNewList = () => {
    if (newList !== oldList) {
      setOldList(newList)
    }
  }

  const _animatedValue = useConst(cond(
    eq(value, END),
    timing({
      clock,
      from: 0,
      to: 1,
      duration: DURATION,
    }),
    value
  ))

  const animatedValue = useConst(block([
    onChange(
      eq(_animatedValue, END),
      cond(
        eq(_animatedValue, END),
        block([
          set(value, START),
          call([value], () => {
            self.updateNewList && self.updateNewList()
          }),
        ])
      ),
    ),
    _animatedValue
  ]))

  /**
   * new and old indexes for every item in new list and old list
   * translateX, translateY, opacity
   */
  const indexes = useMemo(() => ({
    new: indexBy(newList, 'id'),
    old: indexBy(oldList, 'id'),
  }), [newList, oldList])

  // tricks for optimization
  self.indexes = indexes
  self.isAnimating = newList !== oldList && shouldAnimate

  /**
   * this function is using for every item in list for getting
   * translateX, translateY, opacity
   */
  const getItemAnimatedStyle = useCallback((item, index) => {
    const id = get(item, 'id')

    const {
      indexes,
      isAnimating,
      transYForScroll,
    } = self

    const newIndex = get(indexes, ['new', id])
    const oldIndex = get(indexes, ['old', id])

    const isRemovedItem = !isNumber(newIndex)
    const isAddedItem = !isNumber(oldIndex)

    const diff = newIndex - index

    let outputRangeX = [CENTER, CENTER]
    let outputRangeOpacity = [VISIBLE, VISIBLE]

    if (isAddedItem && isAnimating) {
      outputRangeX = [RIGHT, CENTER]
      outputRangeOpacity = [HIDDEN, VISIBLE]
    } else if (isRemovedItem && isAnimating) {
      outputRangeX = [CENTER, LEFT]
      outputRangeOpacity = [VISIBLE, HIDDEN]
    }

    const translateX = interpolate(animatedValue, {
      inputRange: [START, END],
      outputRange: outputRangeX,
      extrapolate: Extrapolate.CLAMP,
    })

    const opacity = interpolate(animatedValue, {
      inputRange: [START, END],
      outputRange: outputRangeOpacity,
      extrapolate: Extrapolate.CLAMP,
    })

    // get translateY for item
    let outputRangeY = [0, 0]

    if (!isRemovedItem && !isAddedItem && isAnimating && diff) {
      outputRangeY = [0, height * diff]
    } else if (isAddedItem && !isRemovedItem && isAnimating && diff) {
      outputRangeY = [height * diff, height * diff]
    }

    const translateY = interpolate(animatedValue, {
      'inputRange': [START, END],
      'outputRange': outputRangeY,
      'extrapolate': Extrapolate.CLAMP,
    })

    return {
      translateX,
      translateY: isRemovedItem
        ? translateY
        : add(transYForScroll, translateY),
      opacity,
    }
  }, [animatedValue, height, self])

  useEffect(() => {
    /**
     * update new list in case when list is not animating at this moment
     * and it should run new animation
     */
    if (list !== newList) {
      const getTransYForScroll = (): any => {
        const nextOffsetY = list.length * height - layoutHeight
        const diffOffsetY = offsetY - (nextOffsetY < 0 ? 0 : nextOffsetY)

        const translateY = diffOffsetY > 0 ? diffOffsetY : 0

        return interpolate(animatedValue, {
          inputRange: [START, END],
          outputRange: [0, translateY],
          extrapolate: Extrapolate.CLAMP,
        })
      }

      self.transYForScroll = getTransYForScroll()

      setNewList(list)
    }
  }, [animatedValue, height, layoutHeight, list, newList, offsetY, oldList, self])

  useEffect(() => {
    if (shouldAnimate) {
      // @ts-ignore
      value.setValue(END)
    } else if (!shouldAnimate) {
      setOldList(newList)
    }
  }, [newList, shouldAnimate, value])

  const animatedList = useMemo(() => union(
    oldList.slice(0, 7 + numberItemsAbove),
    newList.slice(0, 7 + numberItemsAbove),
  ), [newList, numberItemsAbove, oldList])

  return {
    getItemAnimatedStyle,
    isAnimating: self.isAnimating,
    animatedData: self.isAnimating ? animatedList : oldList,
  }
}

export {
  useAnimatedList,
}
