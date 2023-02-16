import * as React from 'react'
import { Text, View, Image } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import { styles } from './gradient-border.styles'

const containerColors = ['#9C37FDB2', '#15BFFDB2', '#15BFFD00', '#15BFFD00', '#15BFFD00', '#15BFFD00', '#15BFFDB2', '#9C37FDB2']
const innerColors = ['#9C37FDB2', '#15BFFDB2', '#15BFFDB2', '#9C37FDB2']

const GradientBorder = (props) => {
  return (
    <LinearGradient
      // colors={props?.gradient || containerColors}
      colors={containerColors}
      style={[styles.Container, props.style]}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 1 }}
    >
      <LinearGradient colors={innerColors} style={styles.innerContainer}>
        {props.children}
      </LinearGradient>
    </LinearGradient>
  )
}

export default GradientBorder
