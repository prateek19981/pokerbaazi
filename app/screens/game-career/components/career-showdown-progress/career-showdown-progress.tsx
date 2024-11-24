import { CustomFastText, CustomTouchableOpacity, Icon, StatKeysType } from '@components'
import { useTheme } from '@theme'
import React, { memo, useRef } from 'react'
import { View } from 'react-native'
import { makeStyles } from './career-showdown-progress.styles'

interface ICareerShowdownProgressProps {
  wtsd: number
  wsd: number
  wtsdLabel: string
  wsdLabel: string
  progressColorWtsd?: string
  progressColorWsd?: string
  onPressStatsInfo: (itemKey: StatKeysType) => void
}

const CareerShowdownProgressComponent = (props: ICareerShowdownProgressProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    wtsd,
    wsd,
    wtsdLabel,
    wsdLabel,
    progressColorWtsd = colors.palette.yellow42,
    progressColorWsd = colors.palette.blueE3,
    onPressStatsInfo
  } = props

  const onPress = useRef((itemKey: StatKeysType) => {
    onPressStatsInfo(itemKey)
  }).current

  const wsdWidth = wsd
    ? wtsd
      ? wsd * wtsd / 100
      : 0
    : 0

  return (
    <View style={styles.ProgressBarContainer}>
      <View style={styles.ShowDownProgressContainer}>
        <CustomTouchableOpacity style={styles.RowAlignedText} onPress={() => onPress(StatKeysType.WTSD)}>
          <CustomFastText style={[styles.LabelText, { color: progressColorWtsd }]}>{wtsdLabel}</CustomFastText>
          <CustomFastText style={[styles.ValueText, { color: progressColorWtsd }]}>{`${wtsd}%`}</CustomFastText>
          <Icon name={'info-icon-big'} color={progressColorWtsd} size={14} />
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.RowAlignedText} onPress={() => onPress(StatKeysType.WSD)}>
          <Icon name={'info-icon-big'} color={progressColorWsd} size={14} />
          <CustomFastText style={[styles.ValueText, { color: progressColorWsd }]}>{`${wsd}%`}</CustomFastText>
          <CustomFastText style={[styles.LabelText, { color: progressColorWsd }]}>{wsdLabel}</CustomFastText>
        </CustomTouchableOpacity>
      </View>
      <View>
        <View style={styles.ShowDownProgressBackground} />
        <View style={[styles.OverlappedShowdownProgress, { width: `${wtsd}%`, backgroundColor: progressColorWtsd }]} />
        <View style={[styles.OverlappedShowdownProgress, { width: `${wsdWidth}%`, backgroundColor: progressColorWsd }]} />
      </View>
    </View>
  )
}

export const CareerShowdownProgress = memo(CareerShowdownProgressComponent)
