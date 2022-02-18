import React from 'react'
import { Image, View, Text } from 'react-native'
import { makeStyles } from './linear-progress.styles'
import { convertNumberToCommasKLC, images } from '@utils'
import { useTheme } from '@theme'

interface LinearProgressProps {
  width: number
  progress: number
  startColor: string
  endColor: string
  limit: number
}

export const LinearProgress: React.FunctionComponent<LinearProgressProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { progress, width, startColor, endColor, limit } = props
  return (
    <View style={[styles.ProgressBox, { width }]}>
      <View style={[styles.EndColorView, { backgroundColor: endColor }]} />
      <View style={[styles.FillColorView, {
        width: (progress * width),
        backgroundColor: startColor,
      }]} />
      <View style={[styles.ImageContainer, { left: (progress * width) - 5 }]}>
        <Image style={styles.Image} source={images['progress_drag_icon']} resizeMode='cover' />
      </View>
      <View style={[styles.TextContainer, { left: (progress * width - 2) }]}>
        <Text style={styles.LimitText}>{convertNumberToCommasKLC(limit, false, true)}</Text>
      </View>
    </View>
  )
}
