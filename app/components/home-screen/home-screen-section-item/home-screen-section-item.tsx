import React, { memo, useRef } from 'react'
import { Animated } from 'react-native'

import { Device } from '@utils'
import { useTheme } from '@theme'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../../custom-native-components'
import { makeStyles } from './home-screen-section-item.styles'

export interface HomeScreenSectionItemProps {
  item: any
  section: any
  appLanguage: any
  screenMargin: number
  customButtonTextStyle: any
  navigateTo: FunctionType
}

const TimingInConfig = { duration: 150 }
const TimingOutConfig = { duration: 100 }

const AnimatedTouchable = Animated.createAnimatedComponent(CustomTouchableOpacity)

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

  const animatedButtonScale = useRef(new Animated.Value(1)).current

  const onPressIn = useRef(() => {
    Animated.timing(animatedButtonScale, {
      toValue: 0.95,
      duration: TimingInConfig.duration,
      useNativeDriver: true
    }).start()
  }).current

  const onPressOut = useRef(() => {
    Animated.timing(animatedButtonScale, {
      toValue: 1,
      duration: TimingOutConfig.duration,
      useNativeDriver: true
    }).start()
  }).current

  const onItemPress = useRef(() => { navigateTo(item, section.key) }).current

  const animatedScaleStyle = useRef({ transform: [{ scale: animatedButtonScale }] }).current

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
    <AnimatedTouchable
      activeOpacity={1}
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
      <CustomImage
        style={{ width, height, borderRadius }}
        resizeMode={'cover'}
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
    </AnimatedTouchable>
  )
}

export const HomeScreenSectionItem = memo(HomeScreenSectionItemComponent)
