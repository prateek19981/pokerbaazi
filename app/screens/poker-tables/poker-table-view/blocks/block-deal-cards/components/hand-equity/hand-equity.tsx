import { StoreRef } from '@models'
import React, { forwardRef, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View, ViewStyle } from 'react-native'
import { Portal } from '@gorhom/portal'
import { getPointCoordinates } from '../../../../import/use-game-points-native'
import { CARD_WIDTH, DEAL_CARD_SCALE_OPEN, DEAL_CARD_SCALE_OPEN_USER_CURRENT } from '../../block-deal-cards.styles'
import { colors } from '@theme'
import { CustomFastText, CustomReanimatedFastText, CustomView, ReanimatedCustomImage } from '@components'
import { PERCENTAGE_WIDTH, styles } from './hand-equity.styles'
import Reanimated, { interpolate, SharedValue, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { AnimatedPoint } from '../../../../import/use-game-points'
import { getImage } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'

export interface HandEquityRef {
  show: (equity: number, isAhead: boolean, winOuts: number, tieOuts: number, showOutsTooltip?: boolean, isDoubleBoard?: boolean) => void
  hide: () => void
}

interface HandEquityProps {
  ref?: Ref<HandEquityRef>
  point: AnimatedPoint
  numberOfCards: number
  isUserCurrent: SharedValue<number>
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

const OutsTooltip = ({ numberOfCards = 2 }) => {
  const style = {
    transform: [
      { translateX: ((numberOfCards) * (CARD_WIDTH / 2) + (CARD_WIDTH * DEAL_CARD_SCALE_OPEN_USER_CURRENT) / 2) }
    ]
  } as ViewStyle
  return (
    <Portal hostName='OutsTooltip'>
      <View style={[styles.OutsTooltipContainer, style]} onLayout={StoreRef.store.AppStateStore.updateEquityOutsTooltipCount}>
        <View style={styles.OutsTooltipArrow} />
        <View style={styles.OutsTooltipContentContainer}>
          <CustomFastText style={styles.OutsTooltipText}>Indicates the number of unseen cards that can improve your hand to a winning
            one</CustomFastText>
        </View>
      </View>
    </Portal>
  )
}

interface OutsComponentProps {
  winOuts: number
  tieOuts: number
}

const OutsComponent = (props: OutsComponentProps) => {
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
    return <CustomReanimatedFastText allowFontScaling={false} maxFontSizeMultiplier={1} style={[styles.Outs, animatedStyle]}>{outText}</CustomReanimatedFastText>
  }
  return null
}

export const HandEquity = forwardRef((props: HandEquityProps, ref: Ref<HandEquityRef>) => {
  const { point, numberOfCards, isUserCurrent } = props

  const [equityData, setEquityData] = useState<EquityDataInterface[]>(getDefaultEquityData())

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const percentageAnimatedStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(params.value, seatShiftTimeline)
    const scale = isUserCurrent ? DEAL_CARD_SCALE_OPEN_USER_CURRENT : DEAL_CARD_SCALE_OPEN
    const translateX = coords.translateX <= 0
      ? ((numberOfCards) * (CARD_WIDTH / 2) + (CARD_WIDTH * scale) / 2)
      : -PERCENTAGE_WIDTH
    return {
      transform: [{ translateX }]
    }
  })

  const hide = useCallback(() => {
    setEquityData(getDefaultEquityData())
  }, [])

  const show = useCallback((equity: number, isAhead: boolean, winOuts: number, tieOuts: number, showOutsTooltip: boolean = false, isDoubleBoard: boolean = false) => {
    const equityD = { equity: `${equity}%`, isAhead, winOuts, tieOuts, showOutsTooltip }
    if (isDoubleBoard) {
      equityData[0].winOuts = -1
      equityD.winOuts = -1
      equityData[1] = equityD
    } else {
      equityData[0] = equityD
    }
    setEquityData([...equityData])
  }, [equityData])

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!equityData[0]?.equity) {
    return null
  }

  return (
    <CustomView style={styles.PercentagesContainer}>
      {equityData.map((equity, index) => (
        <Reanimated.View key={`${equity.equity}-${index}`} style={[styles.PercentageContainer, percentageAnimatedStyle]}>
          {equity.showOutsTooltip && equity.winOuts >= 0 ? <OutsTooltip numberOfCards={numberOfCards} /> : null}
          <View style={[styles.PercentageTextContainer, { backgroundColor: equity.isAhead ? colors.palette.green0F : colors.palette.red515 }]}>
            <CustomFastText allowFontScaling={false} maxFontSizeMultiplier={1} style={styles.Percentage}>{equity.equity}</CustomFastText>
          </View>
          {equity.winOuts >= 0 && equityData.length < 2 ? <OutsComponent winOuts={equity.winOuts} tieOuts={equity.tieOuts} /> : null}
        </Reanimated.View>
      ))}
    </CustomView>
  )
})
