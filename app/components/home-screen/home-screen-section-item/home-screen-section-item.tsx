import React, { memo, useRef } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import FastImage from 'react-native-fast-image'

import { Device } from '@utils'
import { useTheme } from '@theme'

import { CustomText, CustomTouchableOpacity } from '../../custom-native-components'
import { makeStyles } from './home-screen-section-item.styles'

const AnimatedFastImage = Animated.createAnimatedComponent(FastImage)

export interface HomeScreenSectionItemProps {
  item: any
  section: any
  appLanguage: any
  screenMargin: number
  customButtonTextStyle: any
  navigateTo: FunctionType
}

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

  const onPressIn = () => {
    animatedButtonScale.value = withTiming(0.9, { duration: 150 })
  }

  const onPressOut = () => {
    animatedButtonScale.value = withTiming(1, { duration: 250 })
  }

  const animatedScaleStyle = useRef(useAnimatedStyle(() => {
    return {
      borderRadius: 8,
      transform: [{ scale: animatedButtonScale.value }],
    }
  })).current

  let width = section.itemWidth
  let height = section.itemHeight
  let marginHorizontalMultiple = 2
  let marginBottomFinal = 16
  let marginRightFinal = section.marginRight
  if (!section.isHorizontal) {
    marginHorizontalMultiple = marginHorizontalMultiple + (section.itemsPerRow - 1)
    width = (Device.screenWidth - screenMargin * marginHorizontalMultiple) / section.itemsPerRow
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

  return (
    <CustomTouchableOpacity
      activeOpacity={1}
      onPress={() => navigateTo(item, section.key)}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={[
        styles.SectionBanner,
        section.itemShadow && styles.SectionBannerShadow,
        { marginBottom: marginBottomFinal, marginRight: marginRightFinal },
      ]}
    >
      <AnimatedFastImage
        resizeMode={'cover'}
        style={[animatedScaleStyle, { width, height, borderRadius }]}
        source={{ uri: item.imageUri }}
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
    </CustomTouchableOpacity>
  )
}

export const HomeScreenSectionItem = memo(HomeScreenSectionItemComponent)
