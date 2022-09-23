import React, { memo, useRef } from 'react'
import Video from 'react-native-video'
import { Device } from '@utils'
import { useTheme } from '@theme'

import { CustomImage, CustomPressable, CustomText } from '../../custom-native-components'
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

const TimingInConfig = { duration: 200, scale: 0.92 }
const TimingOutConfig = { duration: 200, scale: 1 }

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

  const CustomImageVideo = parseBool(item.redirectionParams?.extraParams?.isVideo) ? Video : CustomImage
  const uri = item.imageUri

  return (
    <CustomPressable
      animated={true}
      onPress={onItemPress}
      pressInDuration={TimingInConfig.duration}
      pressOutDuration={TimingOutConfig.duration}
      pressInScale={TimingInConfig.scale}
      pressOutScale={TimingOutConfig.scale}
      style={[
        styles.SectionBanner,
        section.itemShadow && styles.SectionBannerShadow,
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
    </CustomPressable>
  )
}

export const HomeScreenSectionItem = memo(HomeScreenSectionItemComponent)
