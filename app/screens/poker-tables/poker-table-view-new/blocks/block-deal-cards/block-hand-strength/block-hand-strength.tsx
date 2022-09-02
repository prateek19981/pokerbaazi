import React, { forwardRef, useRef, useImperativeHandle, Ref } from 'react'
import { TextInput } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, SharedValue, useAnimatedProps } from 'react-native-reanimated'
import { animateTiming } from '../../common/common'
import { styles, PERCENTAGE_WIDTH } from './block-hand-strength.styles'
import { DURATION_TYPE } from '../../../poker-table-view-new.config'
import { colors } from '@theme'
import { AnimatedPoint } from '../../../import/use-game-points'
import { getPointCoordinates } from '../../../import/use-game-points-native'
import { Device } from '@utils'
import { DEAL_CARD_OFFSET_HORIZONTAL } from '../block-deal-cards.styles'

export interface BlockHandStrengthVars {
  visibilityProgress: SharedValue<number>,
}

export interface BlockHandStrengthRef {
  reset: (animation?: boolean) => Promise<void>
  show: (text: string, isUserCurrent: boolean, maxWinPercent?: boolean, animation?: boolean) => Promise<void>
  hide: (animation?: boolean) => Promise<void>
}

export interface BlockHandStrengthProps {
  ref?: Ref<BlockHandStrengthRef>
  duration: DURATION_TYPE
  point: AnimatedPoint,
  numberOfCards: number
  visibility?: boolean
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const BlockHandStrength: React.FunctionComponent<BlockHandStrengthProps> = forwardRef((props, ref) => {
  const { duration: DURATION, point, numberOfCards, visibility = false } = props

  const visibilityProgress = useSharedValue(visibility ? 1 : 0)
  const positionX = useSharedValue(0)
  const percentageValue = useSharedValue('0')
  const percentageColor = useSharedValue<string>(colors.palette.red121)

  const percentageStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: positionX.value }],
      opacity: visibilityProgress.value,
      backgroundColor: percentageColor.value,
    }
  })

  const percentageProps = useAnimatedProps(() => {
    return {
      text: `${percentageValue.value}`
    } as any
  }, [])

  useImperativeHandle(ref, () => ({
    reset: async (animation = true) => {
      await animateTiming(visibilityProgress, 0, animation && { duration: DURATION.RESET })
    },

    show: async (text: string, isUserCurrent = false, maxWinPercent = false, animation = true) => {
      const coords = getPointCoordinates(
        point.params.value,
        point.points.seatShiftActual,
        point.points.seatShiftTarget,
        point.points.seatShiftTimeline,
        point.points.spreadingTimeline,
      )

      positionX.value = (coords.translateX <= 0
        ? (numberOfCards * DEAL_CARD_OFFSET_HORIZONTAL) + (PERCENTAGE_WIDTH / 2)
        : (PERCENTAGE_WIDTH * -1) + (2.5 * Device.tableScale)) + (2.5 * Device.tableScale * (isUserCurrent ? 1 : 0))

      percentageValue.value = text
      percentageColor.value = maxWinPercent ? colors.palette.green09 : colors.palette.red121

      if (visibilityProgress.value === 1) return
      await animateTiming(visibilityProgress, 1, animation && { duration: DURATION.PERCENTAGE_SHOW })

    },

    hide: async (animation = true) => {
      await animateTiming(visibilityProgress, 0, animation && { duration: DURATION.PERCENTAGE_HIDE })
    }
  }))

  return (
    <AnimatedTextInput
      editable={false}
      underlineColorAndroid={null}
      key={'player-percentage'}
      animatedProps={percentageProps}
      style={[styles.Percentage, percentageStyle]}
    />
  )
})
