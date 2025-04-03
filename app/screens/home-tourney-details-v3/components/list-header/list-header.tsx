import { getImage } from '@assets'
import { CustomFastText, CustomImage, CustomImageSource, CustomShadowedView, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'
import React, { JSX, FC, memo } from 'react'
import { ImageStyle, StyleProp, TextStyle, View, ViewStyle } from 'react-native'

import { makeStyles } from './list-header.styles'

export interface ContentObject {
  value: string
  label: string
  image: CustomImageSourceType | CustomImageSource
  imageStyle?: StyleProp<ImageStyle>
  valueStyle?: StyleProp<TextStyle>
  showInfoIcon?: boolean
  onInfoIconPress?: () => void
}

enum ContentObjectAlign {
  LEFT = 0,
  RIGHT = 1,
  CENTER = 2
}

export interface ListHeaderProps {
  contents?: ContentObject[]
  containerStyle?: StyleProp<ViewStyle>
  isCardView?: boolean
  shouldAlign?: boolean
}

const getAlign = (contentsLength: number, index: number): ContentObjectAlign => {
  if (contentsLength === 3) {
    if (index === 0) {
      return ContentObjectAlign.LEFT
    } else if (index === 2) {
      return ContentObjectAlign.RIGHT
    }
  } else if (contentsLength === 2) {
    if (index === 0) {
      return ContentObjectAlign.LEFT
    } else if (index === 1) {
      return ContentObjectAlign.RIGHT
    }
  }
  return ContentObjectAlign.CENTER
}

export const ListHeader: FC<ListHeaderProps> = memo((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { contents, containerStyle, isCardView = true, shouldAlign = true } = props

  const Component = isCardView ? CustomShadowedView : View

  if (!contents?.length) {
    return null
  }

  const SingleContent = ({ content, align }: { content: ContentObject; align: ContentObjectAlign }): JSX.Element => (
    <CustomTouchableOpacity
      style={[
        styles.ContentContainer,
        {
          flex: 1 / (contents?.length || 1)
        }
      ]}
      onPress={content.onInfoIconPress}
      disabled={!(content.showInfoIcon && !!content.onInfoIconPress)}
    >
      <View
        style={[
          styles.ContentInnerContainer,
          align === ContentObjectAlign.LEFT ? styles.ContentInnerContainerLeft : {},
          align === ContentObjectAlign.RIGHT ? styles.ContentInnerContainerRight : {}
        ]}
      >
        <View style={styles.TextIconContainer}>
          <CustomImage style={[styles.ImageStyle, content.imageStyle]} source={content.image} />
          <CustomFastText style={[styles.Value, content.valueStyle]}>{content.value}</CustomFastText>
        </View>
        <View style={styles.LabelContainer}>
          <CustomFastText style={styles.Label}>{content.label}</CustomFastText>
          {(content.showInfoIcon && !!content.onInfoIconPress)
            ? (
              <CustomImage style={styles.InfoIcon} source={getImage('image_info')} />
            )
            : null}
        </View>
      </View>
    </CustomTouchableOpacity>
  )

  return (
    <Component style={[isCardView ? styles.ContainerShadow : {}, styles.Container, containerStyle]}>
      {contents.map((content, index) => (
        <SingleContent content={content} key={content.label} align={getAlign(contents.length, index)} />
      ))}
    </Component>
  )
})
