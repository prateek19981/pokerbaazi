import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { getPointCoordinates } from '../../../../import/use-game-points-native'
import { CARD_WIDTH, DEAL_CARD_SCALE_OPEN, DEAL_CARD_SCALE_OPEN_USER_CURRENT } from '../../block-deal-cards.styles'
import { colors } from '@theme'
import { CustomFastText } from '@components'
import { HandEquityProps, InitialPercentageValue, PercentageValueInterface } from './hand-equity.props'
import { PERCENTAGE_WIDTH, styles } from './hand-equity.styles'

export const HandEquity: React.FunctionComponent<HandEquityProps> = forwardRef((props, ref) => {
  const { point, numberOfCards } = props

  const [percentage, setPercentage] = useState<PercentageValueInterface>(InitialPercentageValue)

  const percentageStyle = {
    transform: [{ translateX: percentage.positionX }],
    opacity: percentage.text ? 1 : 0,
    backgroundColor: percentage.backgroundColor,
  }

  const hide = useRef(() => {
    setPercentage(InitialPercentageValue)
  }).current

  const show = useRef((text: string, isUserCurrent = false, maxWinPercent = false) => {
    const coords = getPointCoordinates(point.params.value, point.seatShiftTimeline)
    const scale = isUserCurrent ? DEAL_CARD_SCALE_OPEN_USER_CURRENT : DEAL_CARD_SCALE_OPEN
    const positionX = coords.translateX <= 0
      ? ((numberOfCards) * (CARD_WIDTH / 2) + (CARD_WIDTH * scale) / 2)
      : -PERCENTAGE_WIDTH
    const backgroundColor = maxWinPercent ? colors.palette.green0F : colors.palette.red515

    setPercentage({ text, positionX, backgroundColor })
  }).current

  useImperativeHandle(ref, () => ({
    reset: hide,
    show,
    hide,
  }))

  if (!percentage.text) {
    return null
  }

  return (
    <CustomFastText style={[styles.Percentage, percentageStyle]}>{percentage.text}</CustomFastText>
  )
})
