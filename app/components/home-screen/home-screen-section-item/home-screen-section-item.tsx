import React, { memo, useRef } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import Video from 'react-native-video'
import { Device } from '@utils'
import { useTheme } from '@theme'

import { CustomImage, CustomPressable, CustomText, ReanimatedCustomPressable } from '../../custom-native-components'
import { makeStyles } from './home-screen-section-item.styles'
import { parseBool } from '@baazi-games/js-common-utils'

export interface HomeScreenSectionItemProps {
  item: any
  section: any
  appLanguage: any
  screenMargin: number
  customButtonTextStyle: any
  navigateTo: FunctionType
}

const TimingInConfig = { duration: 200 }
const TimingOutConfig = { duration: 200 }

const HomeScreenSectionItemComponent: React.FunctionComponent<HomeScreenSectionItemProps> = (props) => {
  const {
    item,
    section,
    appLanguage,
    screenMargin,
    customButtonTextStyle,
    navigateTo,
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animatedButtonScale = useSharedValue(1)

  const onPressIn = useRef(() => { animatedButtonScale.value = withTiming(0.92, TimingInConfig) }).current
  const onPressOut = useRef(() => { animatedButtonScale.value = withTiming(1, TimingOutConfig) }).current
  const onItemPress = useRef(() => { navigateTo(item, section.key) }).current

  const animatedScaleStyle = useAnimatedStyle(() => {
    const scale = animatedButtonScale.value
    return { transform: [{ scale }] }
  })

  let width = section.itemWidth
  let height = section.itemHeight
  let marginHorizontalMultiple = 2
  let marginBottomFinal = 16
  let marginRightFinal = section.marginRight
  let itemsPerRow = section.itemsPerRow
  if (Device.screenWidth > 500) {
    itemsPerRow = itemsPerRow + 1
  }
  if (!section.isHorizontal) {
    marginHorizontalMultiple = marginHorizontalMultiple + (itemsPerRow - 1)
    width = (Device.screenWidth - screenMargin * marginHorizontalMultiple) / itemsPerRow
    if (section.forceDimensionsOverride && width > section.itemWidth) width = section.itemWidth
    height = (width * section.itemHeight) / section.itemWidth
    marginBottomFinal = section.marginBottom
    marginRightFinal = screenMargin
  }

  let borderRadius = 8
  if (section.itemBorderRadius) {
    borderRadius = parseInt(section.itemBorderRadius)
  }

  if (item.redirectionParams?.extraParams?.lang && item.redirectionParams?.extraParams?.lang !== appLanguage) {
    return null
  }

  const CustomImageVideo = parseBool(item.redirectionParams?.extraParams?.isVideo) ? Video : CustomImage
  const uri = item.imageUri

  return (
    <ReanimatedCustomPressable
      onPress={onItemPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={[
        styles.SectionBanner,
        section.itemShadow && styles.SectionBannerShadow,
        animatedScaleStyle,
        { marginBottom: marginBottomFinal, marginRight: marginRightFinal }
      ]}
    >
      <CustomImageVideo
        style={{ width, height, borderRadius }}
        resizeMode={'cover'}
        source={{ uri }}
        paused={false}
        muted={true}
        repeat={true}
        controls={false}
      />
      {section.showTitle && (
        <CustomText
          style={[
            styles.ItemTitle,
            section.buttonTextStyle ? { ...section.buttonTextStyle } : { ...customButtonTextStyle },
          ]}
        >
          {item.buttonText}
        </CustomText>
      )}
    </ReanimatedCustomPressable>
  )
}

export const HomeScreenSectionItem = memo(HomeScreenSectionItemComponent)
