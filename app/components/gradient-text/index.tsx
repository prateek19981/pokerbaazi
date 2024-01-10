import React from 'react'
import { ColorValue, StyleSheet, Text, TextProps } from 'react-native'
import MaskedView from '@react-native-masked-view/masked-view'
import { colors } from '@theme'
import { CustomLinearGradient } from '../custom-linear-gradient'

interface GradientTextProps extends TextProps {
  gradientColors?: ColorValue[],
  useAngle?: boolean
  angle?: number
}

const styles = StyleSheet.create({
  opacityStyle: {
    opacity: 0
  }
})

const DefaultGradientColors = [colors.palette.yellow923, colors.palette.yellowB41, colors.palette.yellow923]

export const GradientText = (props: GradientTextProps) => {
  const { gradientColors = DefaultGradientColors, useAngle = true, angle = 0 } = props
  return (
    <MaskedView maskElement={<Text {...props} />}>
      <CustomLinearGradient
        colors={gradientColors }
        useAngle={useAngle}
        angle={angle}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text {...props} style={[props.style, styles.opacityStyle]} />
      </CustomLinearGradient>
    </MaskedView>
  )
}
