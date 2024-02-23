/* eslint-disable react-hooks/rules-of-hooks */
import React, { forwardRef, useRef, useImperativeHandle, ForwardedRef, Ref, useEffect } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withTiming, withSequence, SharedValue } from 'react-native-reanimated'
import { styles } from './game-cells.styles'
import { GamePoint, GamePointWithAngle, TOGGLE } from '../common/common'
import { GamePoints } from '../../import/use-game-points'
import { Device } from '@utils'

const SHOW_DURATION = 250
const HIDE_DURATION = 250
const BORDER_SHOW_DURATION = 50
const BORDER_HIDE_DURATION = 50

export enum GameCellSize {
  Large = 'ContainerLarge', // 50 x 70
  Larger = 'ContainerLarger', // 45 x 63
  Default = 'ContainerDefault', // 35 x 49
  Smaller = 'ContainerSmaller', // 30 x 42
  Small = 'ContainerSmall', // 25 x 35
}

export interface GameCellProps {
  id: string,
  size?: GameCellSize
  blank?: boolean
  position?: GamePoint
  angle?: number
  visibility?: boolean
  highlight?: boolean
  style?: StyleProp<ViewStyle>
  blocksNotInitialized: Animated.SharedValue<boolean>
}

export interface GameCellRef {
  getVariables?: () => GameCellVars
  getPosition?: () => GamePointWithAngle
  setPosition?: (value: GamePoint, animate?: boolean) => void
  getVisibility?: () => boolean
  setVisibility?: (value: boolean, animate?: boolean) => void
  getHighlight?: () => boolean
  setHighlight: (value: boolean, animate: boolean) => void
}

export interface GameCellVars {
  ref?: Ref<GameCellRef>
  id: string,
  width: number,
  height: number,
  positionX: SharedValue<number>,
  positionY: SharedValue<number>,
  angleProgress: SharedValue<number>,
  visibilityProgress: SharedValue<number>,
  highlightProgress: SharedValue<number>,
}

export const GameCell = forwardRef((props: GameCellProps, ref: ForwardedRef<GameCellRef>) => {

  const { id, size = GameCellSize.Larger, blank = false, style = {} } = props
  const { position = { x: 0, y: 0 }, visibility = true, angle = 0, highlight = false, blocksNotInitialized } = props

  const positionX = useSharedValue(position.x)
  const positionY = useSharedValue(position.y)
  const angleProgress = blank ? null : useSharedValue(angle)
  const visibilityProgress = blank ? null : useSharedValue(visibility ? 1 : 0)
  const highlightProgress = blank ? null : useSharedValue(highlight ? 1 : 0)

  const positionValueRef = useRef<GamePointWithAngle>({ angle, ...position })
  const visibilityValueRef = blank ? null : useRef<boolean>(visibility)
  const highlightValueRef = blank ? null : useRef<boolean>(highlight)

  useEffect(() => {
    if (positionValueRef.current.x !== position.x || positionValueRef.current.y !== position.y) {
      positionValueRef.current = { x: position.x, y: position.y, angle }
    }
  }, [position])

  const cellContainerStyle = blank ? null : useAnimatedStyle(() => {
    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: visibilityProgress.value,
      transform: [
        { translateX: positionX.value },
        { translateY: positionY.value },
        { rotate: `${angleProgress.value}deg` },
      ]
    } : {
      translateX: positionX.value,
      translateY: positionY.value,
      rotate: `${angleProgress.value}deg`,
      opacity: visibilityProgress.value,
    }
  })

  const cellBorderStyle = blank ? null : useAnimatedStyle(() => {
    return {
      opacity: highlightProgress.value
    }
  })

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    getVariables: () => {
      return {
        id,
        width: styles[size].width,
        height: styles[size].height,
        positionX,
        positionY,
        angleProgress,
        visibilityProgress,
        highlightProgress,
      }
    },

    getPosition: () => {
      return positionValueRef.current
    },

    setPosition: (value: GamePointWithAngle, animate = true) => {
      if (positionValueRef.current.x !== value.x || positionValueRef.current.y !== value.y) {
        positionValueRef.current = { x: value.x, y: value.y, angle: value.angle }
        if (animate) {
          visibilityProgress.value = withSequence(
            withTiming(0, { duration: HIDE_DURATION }, () => {
              positionX.value = value.x
              positionY.value = value.y
            }),
            withTiming(1, { duration: SHOW_DURATION })
          )

        } else {
          positionX.value = value.x
          positionY.value = value.y
        }
      }
    },

    getVisibility: () => {
      return visibilityValueRef.current
    },

    setVisibility: (value: boolean | typeof TOGGLE, animate = true) => {
      if (visibilityValueRef.current !== value || value === TOGGLE) {
        visibilityValueRef.current = value = (value === TOGGLE) ? !visibilityValueRef.current : value
        visibilityProgress.value = animate ? withTiming(value ? 1 : 0, { duration: value ? SHOW_DURATION : HIDE_DURATION }) : (value ? 1 : 0)
      }
    },

    getHighlight: () => {
      return highlightValueRef.current
    },

    setHighlight: (value: boolean | typeof TOGGLE, animate = true) => {
      if (highlightValueRef.current !== value || value === TOGGLE) {
        highlightValueRef.current = value = (value === TOGGLE) ? !highlightValueRef.current : value
        highlightProgress.value = animate ? withTiming(value ? 1 : 0, { duration: value ? BORDER_SHOW_DURATION : BORDER_HIDE_DURATION }) : (value ? 1 : 0)
      }
    },

  }))

  return !blank && (
    <Animated.View style={[styles.Container, style, styles[size], cellContainerStyle]}>
      <Animated.View style={[styles.Border, cellBorderStyle]}/>
    </Animated.View>
  )

})

export interface GameCellsRef {
  bottomCells(): Array<GameCellRef>
  unusedCells(): Array<Array<GameCellRef>>
  pickedCells(): Array<Array<GameCellRef>>
}

export interface GameCellsProps {
  ref?: Ref<GameCellsRef>
  points: GamePoints
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const GameCells = forwardRef((
  props: GameCellsProps,
  ref: ForwardedRef<GameCellsRef>,
) => {
  const { points, blocksNotInitialized } = props
  const { pickedCardCells, bottomCardCells, unusedCardCells } = points

  const bottomCells = useRef([])

  const pickedCells = useRef(pickedCardCells.map(() => []))

  const unusedCells = useRef(unusedCardCells.map(() => []))

  const picked = pickedCardCells.map((point, seatId) => (
    point.map((position, cellId) => (
      <GameCell
        id={`picked-cell-${seatId}:${cellId}`}
        key={`picked-cell-${seatId}:${cellId}`}
        size={seatId === 0 ? GameCellSize.Larger : GameCellSize.Smaller}
        position={position}
        ref={ref => { pickedCells.current[seatId][cellId] = ref }}
        blocksNotInitialized={blocksNotInitialized}
      />
    ))
  ))

  const bottom = bottomCardCells.map((point, seatId) => (
    point.map((position, cellId) => (
      <GameCell
        id={`bottom-cell-${seatId}:${cellId}`}
        key={`bottom-cell-${seatId}:${cellId}`}
        blank={true}
        position={position}
        size={GameCellSize.Larger}
        ref={ref => { bottomCells.current[cellId] = ref }}
        blocksNotInitialized={blocksNotInitialized}
      />
    ))
  ))

  // const unused = unusedCardCells.map((point, seatId) => (
  //   point.map((position, cellId) => (
  //     <GameCell
  //       id={`unused-cell-${seatId}:${cellId}`}
  //       key={`unused-cell-${seatId}:${cellId}`}
  //       size={seatId === 0 ? GameCellSize.Smaller : GameCellSize.Small}
  //       position={position}
  //       ref={ref => { unusedCells.current[seatId][cellId] = ref }}
  //       blocksNotInitialized={blocksNotInitialized}
  //     />
  //   ))
  // ))

  useImperativeHandle(ref, () => ({
    bottomCells() {
      return bottomCells.current
    },
    pickedCells() {
      return pickedCells.current
    },
    unusedCells() {
      return unusedCells.current
    }
  }))

  return (
    <>
      {picked}
      {bottom}
      {/* {unused} */}
    </>
  )
})
