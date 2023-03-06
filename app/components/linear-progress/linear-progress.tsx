import React from 'react'
import { Image, View } from 'react-native'

import { convertNumberToCommasKLC, images } from '@utils'
import { useTheme } from '@theme'

import { CustomText } from '../custom-native-components'

import { makeStyles } from './linear-progress.styles'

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
        <Image style={isDark ? styles.ImageDark : styles.Image} source={ isDark ? images['progress_drag_icon_dark'] : images['progress_drag_icon'] } resizeMode='cover' />
      </View>
      <View style={[styles.TextContainer, { left: (progress * width - 2) }]}>
        <CustomText style={styles.LimitText}>{convertNumberToCommasKLC(limit, false, true)}</CustomText>
      </View>
    </View>
  )
}
