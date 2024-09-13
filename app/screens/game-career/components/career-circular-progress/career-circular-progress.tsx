import { CustomFastText, CustomSvgCharts, CustomTouchableOpacity, Icon, StatKeysType } from '@components'
import { useTheme } from '@theme'
import React, { memo, useCallback } from 'react'
import { View } from 'react-native'
import { makeStyles } from './career-circular-progress.styles'

interface ICareerCircularProgressProps {
  value: number
  label: string
  progressColor?: string
  itemKey: StatKeysType
  onPressStatsInfo: (itemKey: StatKeysType) => void
  suffix?: string
  progressValueDenominator?: number
}

const ProgressCircle = CustomSvgCharts.ProgressCircle

const CareerCircularProgressComponent = (props: ICareerCircularProgressProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { value, label, progressColor = 'red', onPressStatsInfo, itemKey, suffix = '%', progressValueDenominator = 100 } = props

  const onPress = useCallback(() => {
    onPressStatsInfo(itemKey)
  }, [itemKey])

  return (
    <CustomTouchableOpacity style={styles.StatContainer} onPress={onPress}>
      <ProgressCircle
        startAngle={Math.PI * -0.6}
        endAngle={Math.PI * 0.6}
        strokeWidth={6}
        style={styles.ProgressBar}
        progress={value / progressValueDenominator}
        progressColor={progressColor}
        backgroundColor={colors.palette.greyBF}
        cornerRadius={0}
      />
      <View style={styles.LabelContainer}>
        <CustomFastText style={styles.LabelText}>{`${value}${suffix}`}</CustomFastText>
        <View style={styles.LabelInfoContainer}>
          <CustomFastText style={styles.CategoryText}>{label}</CustomFastText>
          <Icon name={'info-icon-big'} color={colors.palette.grey4F} size={10} />
        </View>
      </View>
    </CustomTouchableOpacity>
  )
}

export const CareerCircularProgress = memo(CareerCircularProgressComponent)
