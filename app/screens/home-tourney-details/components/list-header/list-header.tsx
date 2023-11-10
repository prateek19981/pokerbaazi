import React, { memo } from 'react'

import { CustomImage, CustomShadowedView, CustomText } from '@components'
import { images } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './list-header.styles'
import { View } from 'react-native'

export interface ContentObject {
  value: any
  label: string
  image: any
  imageStyle?: any
}

export interface ListHeaderProps {
  contents?: ContentObject[]
  containerStyle?: any
}

export const ListHeader: React.FunctionComponent<ListHeaderProps> = memo((props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { contents, containerStyle } = props

  if (!contents?.length) {
    return null
  }

  return (
    <View style={[styles.Container, containerStyle]}>
      {contents.map((content) => {
        return (
          <View key={content.label} style={[styles.ContentContainer, styles.FirstContainer]}>
            <View style={styles.TextIconContainer}>
              <CustomImage style={[styles.ImageStyle, content.imageStyle]} source={content.image}/>
              <CustomText style={styles.Value}>{content.value}</CustomText>
            </View>
            <View style={styles.LabelContainer}>
              <CustomText style={styles.Label}>{content.label}</CustomText>
            </View>

          </View>
        )
      })}
    </View>
  )
})
