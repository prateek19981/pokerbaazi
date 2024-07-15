import React, { memo, useMemo } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import Reanimated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated'

import { useTheme } from '@theme'
import { Device } from '@utils'

import { HEADER_HEIGHT, ScreenHeader, ScreenHeaderProps } from '../screen-header'
import { CustomImage, ImageContentFit } from '../custom-native-components'

import { makeStyles } from './screen-header-scrollable-image.styles'

export interface ScreenHeaderScrollableProps extends ScreenHeaderProps {
  scrollY: SharedValue<number>
  scrollableHeaderBackgroundStyle?: StyleProp<ViewStyle>
  scrollableHeaderContainerStyle?: StyleProp<ViewStyle>
  scrollableHeaderOverflowStyle?: StyleProp<ViewStyle>
  dividerOffset?: number
}

const ScreenHeaderScrollableComponent = (props: ScreenHeaderScrollableProps) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { scrollY, scrollableHeaderContainerStyle, scrollableHeaderBackgroundStyle, dividerOffset = 162 } = props

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const divider = dividerOffset + HEADER_HEIGHT
    return {
      opacity: scrollY.value >= 0 ? scrollY.value / divider : 0
    }
  })

  const containerStyle = useMemo(() => {
    return {
      ...styles.HeaderContainer,
      containerStyle,
    } as StyleProp<ViewStyle>
  }, [])

  return (
    <View style={[styles.HeaderBackgroundContainer, scrollableHeaderContainerStyle]}>
      <Reanimated.View style={[styles.HeaderBackground, scrollableHeaderBackgroundStyle, headerAnimatedStyle]} />
      <ScreenHeader containerStyle={containerStyle} {...props} />
    </View>
  )
}

export const ScreenHeaderScrollable = memo(ScreenHeaderScrollableComponent)

export const ScreenHeaderScrollableOverflow = (props: ScreenHeaderScrollableProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { scrollY, scrollableHeaderOverflowStyle } = props

  const overflowHeaderAnimatedStyle = useAnimatedStyle(() => {
    return {
      height: scrollY.value >= 0
        ? HEADER_HEIGHT
        : HEADER_HEIGHT + (-scrollY.value)
    }
  })

  return <Reanimated.View style={[styles.HeaderOverflow, scrollableHeaderOverflowStyle, overflowHeaderAnimatedStyle]} />
}

export interface ScreenHeaderScrollableImageProps {
  scrollY: SharedValue<number>
  imageRatio: number
  imageSource: any
  imageStyle?: StyleProp<ViewStyle>
  imageContainerStyle?: StyleProp<ViewStyle>
  contentFit?: ImageContentFit
}

const ScreenHeaderScrollableImageComponent = (props: ScreenHeaderScrollableImageProps) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { scrollY, imageSource, imageRatio, imageStyle, imageContainerStyle, contentFit = 'cover' } = props

  const imageWidth = Device.screenWidth
  const imageHeight = imageWidth * imageRatio

  const imageSizeStyle = useMemo(() => {
    return {
      width: imageWidth,
      height: imageHeight
    }
  }, [imageWidth, imageHeight])

  const animatedStyle = scrollY ? useAnimatedStyle(() => {
    const translateY = interpolate(scrollY.value, [-imageHeight, 0, imageHeight], [-imageHeight / 2, 0, imageHeight * 0.75], Extrapolation.CLAMP)
    const scale = interpolate(scrollY.value, [-imageHeight, 0, imageHeight], [2, 1, 1], Extrapolation.CLAMP)
    return { transform: [{ translateY }, { scale }], height: imageHeight }
  }, [imageHeight]) : { height: imageHeight }

  return (
    <Reanimated.View style={[styles.ImageContainer, imageSizeStyle, imageContainerStyle, animatedStyle]}>
      <CustomImage source={imageSource} style={[imageStyle, imageSizeStyle]} contentFit={contentFit} />
    </Reanimated.View>
  )
}

export const ScreenHeaderScrollableImage = memo(ScreenHeaderScrollableImageComponent)
