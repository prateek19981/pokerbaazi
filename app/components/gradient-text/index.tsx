import React from 'react'
import { StyleSheet, Text } from 'react-native'
import MaskedView from '@react-native-masked-view/masked-view'
import LinearGradient from 'react-native-linear-gradient'
import { colors } from '@theme'

const styles = StyleSheet.create({
  opacityStyle: {
    opacity: 0
  }
})

export const GradientText = (props) => {
  return (
    <MaskedView maskElement={<Text {...props} />}>
      <LinearGradient
        colors={[colors.palette.yellow923, colors.palette.yellowB41, colors.palette.yellow923]}
        useAngle={true}
        angle={0}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text {...props} style={[props.style, styles.opacityStyle]} />
      </LinearGradient>
    </MaskedView>
  )
}
