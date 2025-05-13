import React, { memo, useMemo } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import Reanimated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated'

import { useTheme } from '@theme'
import { Device } from '@utils'
import { HEADER_HEIGHT } from '@constants'

import { CustomFastText, CustomImage } from '../custom-native-components'
import { ResizeMode } from '../custom-native-components/custom-image'
import { ScreenHeader, ScreenHeaderProps } from '../screen-header'

import { makeStyles } from './screen-header-scrollable-image.styles'

export interface ScreenHeaderScrollableProps extends ScreenHeaderProps {
  scrollY: SharedValue<number>
  scrollableHeaderBackgroundStyle?: StyleProp<ViewStyle>
  scrollableHeaderContainerStyle?: StyleProp<ViewStyle>
  scrollableHeaderOverflowStyle?: StyleProp<ViewStyle>
  dividerOffset?: number
  fadeTitleOnScroll?: boolean
  stickyTabs?: React.ReactNode
  tabsThreshold?: number
  isFromTCS?: boolean
}

const ScreenHeaderScrollableComponent = (props: ScreenHeaderScrollableProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    scrollY,
    scrollableHeaderContainerStyle,
    scrollableHeaderBackgroundStyle,
    dividerOffset = 162,
    fadeTitleOnScroll = false,
    stickyTabs,
    tabsThreshold = dividerOffset,
    isFromTCS = false
  } = props

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const divider = dividerOffset + HEADER_HEIGHT
    return {
      opacity: scrollY.value >= 0 ? scrollY.value / divider : 0
    }
  })

  const titleContainerStyle = useAnimatedStyle(() => {
    const divider = dividerOffset + HEADER_HEIGHT
    return {
      opacity: scrollY.value >= 0 ? scrollY.value / divider : 0
    }
  }, [])

  const tabsAnimatedStyle = useAnimatedStyle(
    () => ({
      opacity: interpolate(scrollY.value, [tabsThreshold - 20, tabsThreshold], [0, 1], Extrapolation.CLAMP),
      transform: [
        {
          translateY: interpolate(scrollY.value, [tabsThreshold - 10, tabsThreshold], [-10, 0], Extrapolation.CLAMP)
        }
      ]
    }),
    [tabsThreshold]
  )

  const containerBgColorWithScroll = isFromTCS ? colors.palette.blue04 : colors.palette.black00

  const containerBackgroundStyle = useAnimatedStyle(
    () => ({
      backgroundColor: scrollY.value > 0 ? containerBgColorWithScroll : colors.palette.transparent
    }),
    []
  )

  const containerStyle = useMemo(() => ({ ...styles.HeaderContainer }) as StyleProp<ViewStyle>, [])

  const TitleComponent = useMemo(
    () =>
      fadeTitleOnScroll && props?.title?.length !== undefined && props?.title?.length > 0
        ? (
          <Reanimated.View style={[styles.CenterComponent, titleContainerStyle]}>
            <CustomFastText style={styles.CenterComponentText}>{props.title}</CustomFastText>
          </Reanimated.View>
        )
        : (
          props?.centerComponent
        ),
    [fadeTitleOnScroll, props?.title]
  )

  return (
    <View style={[styles.HeaderBackgroundContainer, scrollableHeaderContainerStyle]}>
      <Reanimated.View style={[styles.HeaderBackground, scrollableHeaderBackgroundStyle, headerAnimatedStyle]} />
      <Reanimated.View style={containerBackgroundStyle}>
        <ScreenHeader containerStyle={containerStyle} {...props} centerComponent={TitleComponent} />
      </Reanimated.View>
      {stickyTabs && <Reanimated.View style={tabsAnimatedStyle}>{stickyTabs}</Reanimated.View>}
    </View>
  )
}

export const ScreenHeaderScrollable = memo(ScreenHeaderScrollableComponent)

export const ScreenHeaderScrollableOverflow = (props: ScreenHeaderScrollableProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { scrollY, scrollableHeaderOverflowStyle } = props

  const overflowHeaderAnimatedStyle = useAnimatedStyle(() => ({
    height: scrollY.value >= 0 ? HEADER_HEIGHT : HEADER_HEIGHT + -scrollY.value
  }))

  return <Reanimated.View style={[styles.HeaderOverflow, scrollableHeaderOverflowStyle, overflowHeaderAnimatedStyle]} />
}

export interface ScreenHeaderScrollableImageProps {
  scrollY: SharedValue<number>
  imageRatio: number
  imageSource: any
  imageStyle?: StyleProp<any>
  imageContainerStyle?: StyleProp<ViewStyle>
  contentFit?: ResizeMode
}

const ScreenHeaderScrollableImageComponent = (props: ScreenHeaderScrollableImageProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { scrollY, imageSource, imageRatio, imageStyle, imageContainerStyle, contentFit = 'cover' } = props

  const imageWidth = Device.screenWidth
  const imageHeight = imageWidth * imageRatio

  const imageSizeStyle = useMemo(
    () => ({
      width: imageWidth,
      height: imageHeight
    }),
    [imageWidth, imageHeight]
  )

  const animatedStyle = scrollY
    ? useAnimatedStyle(() => {
      const translateY = interpolate(
        scrollY.value,
        [-imageHeight, 0, imageHeight],
        [-imageHeight / 2, 0, imageHeight * 0.75],
        Extrapolation.CLAMP
      )
      const scale = interpolate(scrollY.value, [-imageHeight, 0, imageHeight], [2, 1, 1], Extrapolation.CLAMP)
      return { transform: [{ translateY }, { scale }], height: imageHeight }
    }, [imageHeight])
    : { height: imageHeight }

  return (
    <Reanimated.View style={[styles.ImageContainer, imageSizeStyle, imageContainerStyle, animatedStyle]}>
      <CustomImage source={imageSource} style={[imageStyle, imageSizeStyle]} contentFit={contentFit} />
    </Reanimated.View>
  )
}

export const ScreenHeaderScrollableImage = memo(ScreenHeaderScrollableImageComponent)
