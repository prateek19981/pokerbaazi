import React, { memo } from 'react'
import { Animated, Text } from 'react-native'
import { Device } from '@utils'
import { CustomImage } from '../../custom-image'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import { ImageStyle } from 'react-native-fast-image'
import { useTheme } from '@theme'
import { makeStyles } from './home-screen-section-item.styles'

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

  const animatedButtonScale = new Animated.Value(1)

  const onPressIn = () => {
    Animated.timing(animatedButtonScale, {
      toValue: 0.95,
      useNativeDriver: true,
      duration: 150,
    }).start()
  }

  const onPressOut = () => {
    Animated.timing(animatedButtonScale, {
      toValue: 1,
      useNativeDriver: true,
      duration: 100,
    }).start()
  }

  const animatedScaleStyle = {
    transform: [{ scale: animatedButtonScale }],
  }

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
      <Animated.View style={animatedScaleStyle}>
        <CustomImage
          resizeMode={'cover'}
          style={{ ...styles.SectionBannerImage, width, height, borderRadius } as ImageStyle}
          source={{ uri: item.imageUri }}
          // placeholder={isDark ? images['image_placeholder_dark'] : images['image_placeholder_light']}
        />
      </Animated.View>
      {section.showTitle && (
        <Text
          style={[
            styles.ItemTitle,
            section.buttonTextStyle ? { ...section.buttonTextStyle } : { ...customButtonTextStyle },
          ]}
        >
          {item.buttonText}
        </Text>
      )}
    </CustomTouchableOpacity>
  )
}

export const HomeScreenSectionItem = memo(HomeScreenSectionItemComponent)
