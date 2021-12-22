import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Animated } from 'react-native'
// import get from 'lodash/get'
import union from 'lodash/union'
import isNumber from 'lodash/isNumber'
import { Device } from '@utils'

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
  height: number
  shouldAnimate: boolean
  offsetY: number
  layoutHeight: number
}

const initOptionsValues = {
  height: 108,
  shouldAnimate: true,
  offsetY: 0,
  layoutHeight: 0,
}

const useAnimatedList = (list: Array<any>, options: AnimatedListOptions = initOptionsValues) => {
  const { height, shouldAnimate, offsetY, layoutHeight } = options

  const numberItemsAbove = Math.floor(offsetY / height)
  const animatedValue = useRef(new Animated.Value(START)).current

  const animation = useRef(null)

  const info = useRef({
    indexes: { old: {}, new: {} },
    isAnimating: false,
    transYForScroll: new Animated.Value(0),
  })

  const [oldList, setOldList] = useState(list)
  const [newList, setNewList] = useState(list)

  /**
   * new and old indexes for every item in new list and old list
   * translateX, translateY, opacity
   */
  // const indexes = useMemo(() => ({
  //   new: indexBy(newList, 'id'),
  //   old: indexBy(oldList, 'id'),
  // }), [newList, oldList])
  const indexes = useMemo(() => {
    return (
      (list.length && {
        new: indexBy(newList, 'id'),
        old: indexBy(oldList, 'id'),
      }) || {
        new: {},
        old: {},
      }
    )
  }, [newList, oldList, list])

  info.current.indexes = indexes
  info.current.isAnimating = newList !== oldList && shouldAnimate

  /**
   * this function is using for every item in list for getting
   * translateX, translateY, opacity
   */
  const getItemAnimatedStyle = useCallback(
    (item, index) => {
      const { id } = item

      const { indexes, isAnimating, transYForScroll } = info.current

      const newIndex = indexes.new[id]
      const oldIndex = indexes.old[id]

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

      const translateX = animatedValue.interpolate({
        inputRange: [START, END],
        outputRange: outputRangeX,
        extrapolate: 'clamp',
      })

      const opacity = animatedValue.interpolate({
        inputRange: [START, END],
        outputRange: outputRangeOpacity,
        extrapolate: 'clamp',
      })

      // get translateY for item
      let outputRangeY = [0, 0]

      if (!isRemovedItem && !isAddedItem && isAnimating && diff) {
        outputRangeY = [0, height * diff]
      } else if (isAddedItem && !isRemovedItem && isAnimating && diff) {
        outputRangeY = [height * diff, height * diff]
      }

      const translateY = animatedValue.interpolate({
        inputRange: [START, END],
        outputRange: outputRangeY,
        extrapolate: 'clamp',
      })

      return {
        translateX,
        translateY: isRemovedItem ? translateY : Animated.add(transYForScroll, translateY),
        opacity,
      }
    },
    [indexes, animatedValue, height],
  )

  useEffect(() => {
    /**
     * update new list in case when list is not animating at this moment
     * and it should run new animation
     */
    if (!animation.current && list !== newList) {
      const getTransYForScroll = (): any => {
        const nextOffsetY = list.length * height - layoutHeight
        const diffOffsetY = offsetY - (nextOffsetY < 0 ? 0 : nextOffsetY)

        const translateY = diffOffsetY > 0 ? diffOffsetY : 0

        return animatedValue.interpolate({
          inputRange: [START, END],
          outputRange: [0, translateY],
          extrapolate: 'clamp',
        })
      }

      info.current.transYForScroll = getTransYForScroll()

      setNewList(list)
    }
  }, [animatedValue, height, layoutHeight, list, newList, offsetY, oldList])

  useEffect(() => {
    if (shouldAnimate && !animation.current) {
      animation.current = Animated.timing(animatedValue, {
        toValue: END,
        duration: DURATION,
        useNativeDriver: true,
      })

      animation.current.start(() => {
        animatedValue.setValue(0)
        animation.current = null
        setOldList(newList)
      })
    } else if (!shouldAnimate) {
      setOldList(newList)
    }

    return () => {
      animation.current && animation.current.stop()
    }
  }, [animatedValue, newList, shouldAnimate])

  const animatedList = useMemo(
    () => (list.length && union(oldList?.slice(0, 7 + numberItemsAbove) || [], newList?.slice(0, 7 + numberItemsAbove) || [])) || [],
    [newList, numberItemsAbove, oldList],
  )

  return {
    getItemAnimatedStyle,
    isAnimating: info.current.isAnimating,
    animatedData: !info.current.isAnimating ? oldList : animatedList,
  }
}

export { useAnimatedList }
