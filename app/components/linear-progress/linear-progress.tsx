import React from 'react'
import { Image, View } from 'react-native'
import { styles } from './linear-progress.styles'
import { Text } from '@components'
import { convertNumberToCommasKLC } from '@utils'

interface LinearProgressProps {
  width: number
  progress: number
  startColor: string
  endColor: string
  limit: number
}

export const LinearProgress: React.FunctionComponent<LinearProgressProps> = (props) => {
  const { progress, width, startColor, endColor, limit } = props
  return (
    <View style={[styles.ProgressBox, { width }]}>
      <View style={{
        height: 4,
        width: '100%',
        backgroundColor: endColor,
        position: 'absolute',
        top: 0,
        left: 0,
      }} />
      <View style={{
        height: 4,
        width: (progress * width),
        backgroundColor: startColor,
        position: 'absolute',
        top: 0,
        left: 0,
      }} />
      <View style={[styles.ImageContainer, { left: (progress * width) - 5 }]}>
        <Image style={styles.Image} source={require('./assets/slider-drag-arrow.png')} resizeMode='cover' />
      </View>
      <View style={[styles.TextContainer, { left: (progress * width - 2) }]}>
        <Text style={styles.LimitText}>{convertNumberToCommasKLC(limit, false, true)}</Text>
      </View>
    </View>
  )
}
