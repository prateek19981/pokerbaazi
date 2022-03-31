import { colors, Icon, useTheme } from '@theme'
import * as React from 'react'
import { Text, View } from 'react-native'
import { makeStyles } from './cylindrical-progress-bar.styles'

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

  const { progress, width = 26, height = 300, orientation, showPercentage = false, backgroundColor = colors.palette.blue3D } = props

  const ellipse = (progress / 16) < 1
  const percentage = `${progress}%`

  return (
      <View style={[styles.Container, { flexDirection: orientation ? 'row' : 'column' }]}>
          {!orientation && showPercentage &&
            <Text style={styles.PercentageText}>
                {percentage}
            </Text>
          }
          <View style={[styles.ContentContainer, orientation ? { width: height } : { width: width }, orientation ? { height: width } : { height: height }]}>
              <View style={[styles.ProgressBackgroundEllipse, orientation ? styles.ProgressBackgroundEllipseRowOrientation : styles.TopAlign]}>
                  <Icon name='ellipse' color={backgroundColor} size={17}/>
              </View>
              <View style={[styles.ProgressBackground, orientation ? { ...styles.FullWidth, height: width } : { ...styles.FullHeight }, { backgroundColor }]}/>
              <View style={[styles.ProgressBarContainer, orientation ? { width: percentage, justifyContent: 'center' } : { height: percentage }, orientation ? { height: width } : { width }, orientation ? styles.LeftAlign : styles.BottomAlign]}>
                  <View
                    style={[
                      styles.ProgressBar,
                      ellipse ? { opacity: 0 } : { opacity: 0.5 },
                      orientation ? { ...styles.FullWidth, height: width } : { ...styles.FullHeight, width },
                      { backgroundColor },
                      orientation ? styles.LeftAlign : styles.BottomAlign,
                    ]}
                    />
                  <View style={[styles.ProgressBarEllipse, orientation ? styles.ProgressBarEllipseOrientation : ellipse ? styles.BottomAlign : styles.TopAlign]}>
                      <Icon name='ellipse' color={backgroundColor} size={17}/>
                  </View>
              </View>
          </View>
          {orientation && showPercentage && <Text style={styles.PercentageText}>
              {percentage}
          </Text>}
      </View>
  )
}
