import React, { memo, useMemo, useRef } from 'react'
import { Device, getDateDifferenceWithInputFormat, secondsToDhms, TIME_HANDS, DATE_FORMAT, getTestId } from '@utils'
import { useTheme } from '@theme'

import { AnimationType, CustomImage, CustomText, CustomTouchable, CustomTouchableOpacity } from '../../custom-native-components'
import { makeStyles } from './home-screen-section-item.styles'
import { View } from 'react-native'

export interface HomeScreenSectionItemProps {
  item: any
  section: any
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
                <CustomText style={styles.TimerText}>{time}
                  <CustomText style={styles.TimerUnitText}> {unit} </CustomText>
                </CustomText>
              </View>
            )
          })
        }
      </View>
      <CustomText style={styles.TimerDescription}>Till NPS begins</CustomText>
    </View>
  )
}

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

const HomeScreenSectionItemComponent: React.FunctionComponent<HomeScreenSectionItemProps> = (props) => {
  const { item, section, appLanguage, screenMargin, customButtonTextStyle, navigateTo } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const onItemPress = useRef(() => {
    navigateTo(item, section.key)
  }).current

  let width = section.itemWidth
  let height = section.itemHeight
  let marginHorizontalMultiple = 2
  let marginBottomFinal = 16
  let marginTopFinal = 0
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
    if (section.marginTop) {
      marginTopFinal = section.marginTop
    }
    marginRightFinal = screenMargin
  }

  let borderRadius = 8
  if (section.itemBorderRadius) {
    borderRadius = parseInt(section.itemBorderRadius)
  }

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

  if (item.redirectionParams?.extraParams?.lang && item.redirectionParams?.extraParams?.lang !== appLanguage) {
    return null
  }

  return (
    <Container
      useRn={true}
      animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
      onPress={onItemPress}
      style={[
        styles.SectionBanner,
        section.itemShadow && styles.SectionBannerShadow,
        { marginBottom: marginBottomFinal, marginRight: marginRightFinal, marginTop: marginTopFinal }
      ]}
    >
      <CustomImage
        testID={testID}
        style={{ width, height, borderRadius }}
        resizeMode={'cover'}
        source={{ uri: item.imageUri }}
      />
      {section.showTitle ? (
        <CustomText style={[styles.ItemTitle, section.buttonTextStyle, customButtonTextStyle]}>
          {item.buttonText}
        </CustomText>
      ) : null}

      {
        item.redirectionParams?.extraParams?.startTime
          ? <Timer timestamp={item.redirectionParams?.extraParams?.startTime} styles={styles}/>
          : null
      }
    </Container>
  )
}

export const HomeScreenSectionItem = memo(HomeScreenSectionItemComponent)
