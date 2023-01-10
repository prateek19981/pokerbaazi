import React, { memo, useRef } from 'react'
import { Device } from '@utils'
import { useTheme } from '@theme'

import { AnimationType, CustomImage, CustomPressable, CustomText } from '../../custom-native-components'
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

  const onItemPress = useRef(() => { navigateTo(item, section.key) }).current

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

  return (
    <CustomPressable
      useRn={true}
      animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
      onPress={onItemPress}
      style={[
        styles.SectionBanner,
        section.itemShadow && styles.SectionBannerShadow,
        { marginBottom: marginBottomFinal, marginRight: marginRightFinal }
      ]}
    >
      <CustomImage
        style={{ width, height, borderRadius }}
        resizeMode={'cover'}
        source={{ uri: item.imageUri }}
      />
      {section.showTitle ? (
        <CustomText style={[styles.ItemTitle, section.buttonTextStyle, customButtonTextStyle]}>
          {item.buttonText}
        </CustomText>
      ) : null}
    </CustomPressable>
  )
}

export const HomeScreenSectionItem = memo(HomeScreenSectionItemComponent)
