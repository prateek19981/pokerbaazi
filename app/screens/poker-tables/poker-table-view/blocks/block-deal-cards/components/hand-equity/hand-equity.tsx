import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { getPointCoordinates } from '../../../../import/use-game-points-native'
import { CARD_WIDTH, DEAL_CARD_SCALE_OPEN, DEAL_CARD_SCALE_OPEN_USER_CURRENT } from '../../block-deal-cards.styles'
import { colors } from '@theme'
import { CustomReanimatedFastText } from '@components'
import { PERCENTAGE_WIDTH, styles } from './hand-equity.styles'
import { SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { AnimatedPoint } from '../../../../import/use-game-points'

export interface HandEquityRef {
  show: (text: string, maxWinPercent?: boolean) => void
  hide: () => void
}

interface HandEquityProps {
  ref?: Ref<HandEquityRef>
  point: AnimatedPoint,
  numberOfCards: number
  isUserCurrent: SharedValue<number>
}

interface PercentageValueInterface {
  backgroundColor: string
  text : string
}

const InitialPercentageValue: PercentageValueInterface = {
  backgroundColor: '',
  text: '',
}

export const HandEquity: React.FunctionComponent<HandEquityProps> = forwardRef((props, ref) => {
  const { point, numberOfCards, isUserCurrent } = props

  const [percentage, setPercentage] = useState<PercentageValueInterface>(InitialPercentageValue)

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const percentageAnimatedStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(params.value, seatShiftTimeline)
    const scale = isUserCurrent ? DEAL_CARD_SCALE_OPEN_USER_CURRENT : DEAL_CARD_SCALE_OPEN
    const translateX = coords.translateX <= 0
      ? ((numberOfCards) * (CARD_WIDTH / 2) + (CARD_WIDTH * scale) / 2)
      : -PERCENTAGE_WIDTH
    return {
      transform: [{ translateX }],
    }
  })

  const hide = useRef(() => {
    setPercentage(InitialPercentageValue)
  }).current

  const show = useRef((text: string, maxWinPercent = false) => {
    const backgroundColor = maxWinPercent ? colors.palette.green0F : colors.palette.red515
    setPercentage({ text, backgroundColor })
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!percentage.text) {
    return null
  }

  return (
    <CustomReanimatedFastText allowFontScaling={false} maxFontSizeMultiplier={1} style={[styles.Percentage, { backgroundColor: percentage.backgroundColor }, percentageAnimatedStyle]}>{percentage.text}</CustomReanimatedFastText>
  )
})
