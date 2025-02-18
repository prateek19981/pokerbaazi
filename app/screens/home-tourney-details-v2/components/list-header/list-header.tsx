import { CustomFastText, CustomImage, CustomImageSource } from '@components'
import { useTheme } from '@theme'
import React, { FC, memo } from 'react'
import { ImageStyle, StyleProp, View, ViewStyle } from 'react-native'

import { makeStyles } from './list-header.styles'

export interface ContentObject {
  value: string
  label: string
  image: CustomImageSourceType | CustomImageSource
  imageStyle?: StyleProp<ImageStyle>
}

export interface ListHeaderProps {
  contents?: ContentObject[]
  containerStyle?: StyleProp<ViewStyle>
}

export const ListHeader: FC<ListHeaderProps> = memo((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { contents, containerStyle } = props

  if (!contents?.length) {
    return null
  }

  return (
    <View style={[styles.Container, containerStyle]}>
      {contents.map((content) => (
        <View key={content.label} style={[styles.ContentContainer, styles.FirstContainer]}>
          <View style={styles.TextIconContainer}>
            <CustomImage style={[styles.ImageStyle, content.imageStyle]} source={content.image} />
            <CustomFastText style={styles.Value}>{content.value}</CustomFastText>
          </View>
          <View style={styles.LabelContainer}>
            <CustomFastText style={styles.Label}>{content.label}</CustomFastText>
          </View>
        </View>
      ))}
    </View>
  )
})
