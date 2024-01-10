import React, { useMemo } from 'react'
import { View, ViewStyle } from 'react-native'

import { useTheme } from '@theme'
import { SVGS } from '@assets'

import { CustomText } from '../custom-native-components'
import { CustomLinearGradient } from '../custom-linear-gradient'

import { makeStyles } from './custom-progress-bar.styles'

interface LinearProgressProps {
  progress: number
  containerStyle: ViewStyle
}

const DIALOG_BALLOON_WIDTH = 80

export const CustomProgressBar: React.FunctionComponent<LinearProgressProps> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { progress = 0, containerStyle } = props

  const normalizedProgress = useMemo(() => Math.max(Math.min(Number(progress), 100), 0), [progress])

  return (
    <View style={containerStyle}>
      <View style={{ left: `${normalizedProgress}%`, transform: [{ translateX: -DIALOG_BALLOON_WIDTH / 2 }] }}>
        <SVGS.DialogBalloon width={DIALOG_BALLOON_WIDTH} />
        <CustomText style={styles.ProgressText}>{normalizedProgress}%</CustomText>
      </View>
      <View style={styles.ProgressBackground}>
        <CustomLinearGradient
          colors={[colors.palette.yellowFFC0, colors.palette.yellowFF8]}
          style={[styles.Progress, { width: `${normalizedProgress}%` }]}
        />
      </View>
    </View>
  )
}
