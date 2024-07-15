import React, { memo, useMemo, useRef } from 'react'
import { View, LayoutChangeEvent } from 'react-native'

import { AnimationType, CustomFastText, CustomImage, CustomTouchable } from '@components'
import { DATE_FORMAT, Device, getDateDifferenceWithInputFormat, getTestId, secondsToDhms, TIME_HANDS } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './home-screen-section-item.styles'
import { config } from '@config'
import { useStores } from '@models'

export interface HomeScreenSectionItemProps {
  item: DeeplinkNavigationDataType
  section: HomeSectionType
  appLanguage: any
  screenMargin: number
  customButtonTextStyle: any
  navigateTo: FunctionType
}

const TIME_UNITS = {
  d: 'Days',
  h: 'Hours',
  m: 'Minutes',
  s: 'Seconds'
}

const getDimensions = (extraParams: ExtraParamsType, section: HomeSectionType, screenMargin: number) => {

  let width = Number(extraParams?.width || section.itemWidth || Device.screenWidth)
  let height = Number(extraParams?.height || section.itemHeight) || 100

  const heightWidthRatio = height / width

  const marginTop = Number(extraParams.marginTop ?? section.marginTop ?? 0)
  const marginBottom = Number(extraParams.marginBottom || section.marginBottom || 0)
  const marginLeft = Number(extraParams.marginLeft ?? section.marginLeft ?? screenMargin)
  const marginRight = Number(extraParams.marginRight ?? section.marginRight ?? screenMargin)

  const itemsPerRow = (section.itemsPerRow || 1) + ((Device.screenWidth > 500 && section.itemsPerRow > 1) ? 1 : 0)
  const marginHorizontalMultiple = 2 + (itemsPerRow - 1)

  if (section.isTabItem || !section.isHorizontal) {

    width = (Device.screenWidth - (marginLeft || marginRight || (section.screenMargin ?? screenMargin)) * marginHorizontalMultiple) / itemsPerRow
    if (section.forceDimensionsOverride && width > section.itemWidth) width = section.itemWidth
    height = width * heightWidthRatio

  }

  const margins = { marginTop, marginBottom, marginLeft, marginRight }

  return { height, width, margins }
}

const Timer = ({ styles, timestamp }) => {

  const secondsLeft = getDateDifferenceWithInputFormat(timestamp, null, TIME_HANDS.HOURS, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)
  const formattedTime = secondsToDhms(secondsLeft * 60 * 60)
  const timeItems = formattedTime?.split(': ').filter(item => item)

  if (!timeItems?.length) return null

  return (
    <View style={styles.TimerContainer}>
      <View style={styles.TimerSubContainer}>
        {
          timeItems.map((item) => {

            if (!item) return null
            const time = item.substring(0, item.length - 1).padStart(2, '0')
            let unit = TIME_UNITS[item.substring(item.length - 1, item.length)]
            unit = Number(1) !== 1 ? unit.substring(0, unit.length - 1) : unit

            return (
              <View key={`Timer-${time}-${unit}`}>
                <CustomFastText style={styles.TimerText}>{time}
                  <CustomFastText style={[styles.TimerText, styles.TimerUnitText]}> {unit} </CustomFastText>
                </CustomFastText>
              </View>
            )
          })
        }
      </View>
      <CustomFastText style={styles.TimerDescription}>Till NPS begins</CustomFastText>
    </View>
  )
}

const HomeScreenSectionItemComponent: React.FunctionComponent<HomeScreenSectionItemProps> = (props) => {
  const { item, section, appLanguage, screenMargin, customButtonTextStyle, navigateTo } = props

  const { colors, isDark } = useTheme()
  const store = useStores()
  const styles = makeStyles(colors, isDark)
  const extraParams = item.redirectionParams?.extraParams || {} as ExtraParamsType

  const imageResizeMode = extraParams?.imageResizeMode || section.imageResizeMode || 'contain'

  const borderRadius = Number(item.borderRadius || section.itemBorderRadius || 8)

  const testID = useMemo(() => {
    return getTestId(
      'ITEM',
      section.key,
      item?.redirectionType,
      item?.redirectionParams?.gameType,
      item?.redirectionParams?.subGameType,
      item?.redirectionParams?.redirectionUrl
    )
  }, [item, section])

  const animationType = useMemo(() => {
    if (String(section.touchableType) && String(section.touchableType) === 'opacity') {
      return AnimationType.OPACITY
    }

    return Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY
  }, [section])

  const activeOpacity = useMemo(() => {
    if (Number(section.activeOpacity)) {
      return Number(section.activeOpacity)
    }

    return config.BUTTON_ACTIVE_OPACITY
  }, [section])

  const onItemPress = useRef(() => navigateTo(item, section.key)).current

  if (extraParams.lang && extraParams.lang !== appLanguage) {
    return null
  }

  const { width, height, margins } = getDimensions(extraParams, section, screenMargin)

  const onLayout = (e:LayoutChangeEvent) => {
    e.target.measure((_x, _y, _width, _height, _pageX, pageY) => {

      const layoutY = pageY - Device.screenHeight / 2

      if (section.key === "HOME_POPULAR_FORMATS") {
        const plotlineLayoutId = item.redirectionParams?.extraParams?.plotlineLayoutId || ''
        plotlineLayoutId && store.PlotlineStore.addScreenLayout(plotlineLayoutId, layoutY)
      }
    })
  }

  return (
    <CustomTouchable
      useRn={Device.isIOS}
      animated={Device.isIOS}
      animationType={animationType}
      onPress={onItemPress}
      activeOpacity={activeOpacity}
      onLayout={onLayout}
      style={[styles.SectionBanner, section.itemShadow && styles.SectionBannerShadow, margins]}
    >
      <CustomImage testID={testID} style={{ width, height, borderRadius }} contentFit={imageResizeMode} source={{ uri: item.imageUri }} />
      {section.showTitle ? (
        <CustomFastText style={[styles.ItemTitle, section.buttonTextStyle, customButtonTextStyle]}>
          {item.buttonText}
        </CustomFastText>
      ) : null}
      {extraParams?.startTime ? <Timer timestamp={extraParams?.startTime} styles={styles}/> : null}
    </CustomTouchable>
  )
}

export const HomeScreenSectionItem = memo(HomeScreenSectionItemComponent)
