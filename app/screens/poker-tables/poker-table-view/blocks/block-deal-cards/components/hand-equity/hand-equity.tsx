import { getImage } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'
import { CustomFastText, CustomReanimatedFastText, CustomView, ReanimatedCustomImage } from '@components'
import { Portal } from '@gorhom/portal'
import { StoreRef } from '@models'
import { colors } from '@theme'
import React, { FC, forwardRef, Ref, useCallback, useEffect, useImperativeHandle, useMemo, useState } from 'react'
import { View, ViewStyle } from 'react-native'
import Reanimated, { interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { AnimatedPoint } from '../../../../import/use-game-points'
import { getPointCoordinates } from '../../../../import/use-game-points-native'
import {
  CARD_WIDTH,
  CARD_WIDTH_OPPONENT,
  DEAL_CARD_OFFSET_HORIZONTAL,
  DEAL_CARD_OFFSET_HORIZONTAL_SELF,
  DEAL_CARD_SCALE_OPEN_USER_CURRENT
} from '../../block-deal-cards.styles'
import { PERCENTAGE_WIDTH, styles } from './hand-equity.styles'

export interface HandEquityRef {
  show: (equity: number, isAhead: boolean, winOuts: number, tieOuts: number, isUserCurrent: boolean, showOutsTooltip?: boolean, isDoubleBoard?: boolean) => void
  hide: () => void
}

interface HandEquityProps {
  ref?: Ref<HandEquityRef>
  point: AnimatedPoint
  numberOfCards: number
}

interface EquityDataInterface {
  equity: string
  isAhead: boolean
  winOuts: number
  tieOuts: number
  showOutsTooltip: boolean
}

const getDefaultEquityData = (): EquityDataInterface[] => [{
  equity: '',
  isAhead: false,
  winOuts: 0,
  tieOuts: 0,
  showOutsTooltip: false
}]

interface IOutsTooltip {
  numberOfCards: number
}

const OutsTooltip: FC<IOutsTooltip> = ({ numberOfCards = 2 }) => {
  const style = {
    transform: [
      { translateX: numberOfCards * (CARD_WIDTH / 2) + (CARD_WIDTH * DEAL_CARD_SCALE_OPEN_USER_CURRENT) / 2 }
    ]
  } as ViewStyle

  return (
    <Portal hostName="OutsTooltip">
      <View style={[styles.OutsTooltipContainer, style]} onLayout={StoreRef.store?.AppStateStore.updateEquityOutsTooltipCount}>
        <View style={styles.OutsTooltipArrow} />
        <View style={styles.OutsTooltipContentContainer}>
          <CustomFastText style={styles.OutsTooltipText}>
            Indicates the number of unseen cards that can improve your hand to a winning one
          </CustomFastText>
        </View>
      </View>
    </Portal>
  )
}

interface OutsComponentProps {
  winOuts: number
  tieOuts: number
}

const OutsComponent: FC<OutsComponentProps> = (props) => {
  const { winOuts, tieOuts } = props

  const showDrawingDead = winOuts === 0 && tieOuts === 0
  const showWinOuts = winOuts >= 0

  const animatedValue = useSharedValue(0, true)

  const animatedStyle = useAnimatedStyle(() => {
    const translateY = interpolate(animatedValue.value, [0, 1], [15 * Device.tableScale, 0])
    return {
      transform: [{ translateY }]
    }
  })

  useEffect(() => {
    animatedValue.value = 0
    animatedValue.value = withTiming(1, { duration: 300 })
  }, [showDrawingDead, winOuts])

  if (showDrawingDead) {
    return <ReanimatedCustomImage source={getImage('outs_drawing_dead_icon')} style={[styles.DrawingDeadImage, animatedStyle]} />
  } else if (showWinOuts) {
    const outText = `${winOuts} OUT${winOuts === 1 ? '' : 'S'}`
    return (
      <CustomReanimatedFastText allowFontScaling={false} maxFontSizeMultiplier={1} style={[styles.Outs, animatedStyle]}>
        {outText}
      </CustomReanimatedFastText>
    )
  }
  return null
}

export const HandEquity = forwardRef((props: HandEquityProps, ref: Ref<HandEquityRef>) => {
  const { point, numberOfCards } = props

  const [equityData, setEquityData] = useState<EquityDataInterface[]>(getDefaultEquityData())
  const [isUserCurrentValue, setIsUserCurrentValue] = useState<boolean>(false)

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const percentageAnimatedStyle = useMemo(() => {
    const coords = getPointCoordinates(params.value, seatShiftTimeline)
    const offsetHorizontal = isUserCurrentValue ? DEAL_CARD_OFFSET_HORIZONTAL_SELF : DEAL_CARD_OFFSET_HORIZONTAL

    const cardWidth = isUserCurrentValue ? CARD_WIDTH : CARD_WIDTH_OPPONENT

    const adjustmentHorizontal = isUserCurrentValue ? 0 : (2 * Device.tableScale)
    const adjustmentVertical = isUserCurrentValue ? -2 * Device.tableScale : 1.1 * Device.tableScale

    const translateX = coords.translateX <= 0
      ? (offsetHorizontal * (numberOfCards - 1)) + cardWidth + adjustmentHorizontal
      : -PERCENTAGE_WIDTH + adjustmentHorizontal

    return {
      transform: [
        { translateX },
        { translateY: adjustmentVertical }
      ]
    }
  }, [isUserCurrentValue, numberOfCards, equityData])

  const hide = useCallback(() => {
    setEquityData(getDefaultEquityData())
  }, [])

  const show = useCallback((equity: number, isAhead: boolean, winOuts: number, tieOuts: number, isUserCurrent: boolean, showOutsTooltip: boolean = false, isDoubleBoard: boolean = false) => {
    const equityD = { equity: `${equity}%`, isAhead, winOuts, tieOuts, showOutsTooltip }
    if (isDoubleBoard) {
      equityData[0].winOuts = -1
      equityD.winOuts = -1
      equityData[1] = equityD
    } else {
      equityData[0] = equityD
    }
    setIsUserCurrentValue(isUserCurrent)
    setEquityData([...equityData])
  }, [equityData])

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!equityData[0]?.equity) {
    return null
  }

  return (
    <CustomView style={styles.PercentagesContainer}>
      {equityData.map((equity: EquityDataInterface, index: number) => (
        <Reanimated.View key={`${equity.equity}-${index}`} style={[styles.PercentageContainer, percentageAnimatedStyle]}>
          {equity.showOutsTooltip && equity.winOuts >= 0 ? <OutsTooltip numberOfCards={numberOfCards} /> : null}
          <View
            style={[
              styles.PercentageTextContainer,
              { backgroundColor: equity.isAhead ? colors.palette.green0F : colors.palette.red515 }
            ]}
          >
            <CustomFastText allowFontScaling={false} maxFontSizeMultiplier={1} style={styles.Percentage}>
              {equity.equity}
            </CustomFastText>
          </View>
          {(equity.winOuts >= 0 && equityData.length < 2)
            ? <OutsComponent winOuts={equity.winOuts} tieOuts={equity.tieOuts} />
            : null
          }
        </Reanimated.View>
      ))}
    </CustomView>
  )
})
