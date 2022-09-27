import React from 'react'
import { View } from 'react-native'

import { Icon, useTheme } from '@theme'

import { makeStyles } from './cylindrical-progress-bar.styles'
import { CustomText } from '../custom-native-components'

interface CylindricalProgressBarProps {
  height?: number
  width?: number
  progress: number
  orientation?: boolean
  showPercentage?: boolean
  backgroundColor?: string
}

export const CylindricalProgressBar: React.FunctionComponent<CylindricalProgressBarProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    progress,
    width = 26,
    height = 300,
    orientation,
    showPercentage = false,
    backgroundColor = colors.palette.blue3D,
  } = props

  const ellipse = progress / 16 < 1
  const percentage = `${progress}%`

  const finalHeight = orientation ? width : height
  const finalWidth = orientation ? height : width

  return (
    <View style={[styles.Container, { flexDirection: orientation ? 'row' : 'column' }]}>
      {!orientation && showPercentage && <CustomText style={styles.PercentageText}>{percentage}</CustomText>}
      <View
        style={[styles.ContentContainer, { width: finalWidth, height: finalHeight }]}>
        <View style={[styles.ProgressBackgroundEllipse, orientation ? styles.ProgressBackgroundEllipseRowOrientation : styles.TopAlign]}>
          <Icon name="ellipse" color={backgroundColor} size={17} />
        </View>
        <View
          style={[
            styles.ProgressBackground,
            orientation ? { ...styles.FullWidth, height: finalHeight } : { ...styles.FullHeight },
            { backgroundColor },
          ]}
        />
        <View
          style={[
            styles.ProgressBarContainer,
            orientation ? { width: percentage, justifyContent: 'center' } : { height: percentage },
            orientation ? { height: finalHeight } : { width },
            orientation ? styles.LeftAlign : styles.BottomAlign,
          ]}
        >
          <View
            style={[
              styles.ProgressBar,
              { opacity: ellipse ? 0 : 0.5 },
              orientation ? { ...styles.FullWidth, height: finalHeight } : { ...styles.FullHeight, width },
              { backgroundColor },
              orientation ? styles.LeftAlign : styles.BottomAlign,
            ]}
          />
          <View
            style={[
              styles.ProgressBarEllipse,
              orientation ? styles.ProgressBarEllipseOrientation : ellipse ? styles.BottomAlign : styles.TopAlign,
            ]}
          >
            <Icon name="ellipse" color={backgroundColor} size={17} />
          </View>
        </View>
      </View>
      {orientation && showPercentage && <CustomText style={styles.PercentageText}>{percentage}</CustomText>}
    </View>
  )
}
