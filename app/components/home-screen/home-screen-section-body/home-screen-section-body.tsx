import React, { FunctionComponent, memo, useCallback } from 'react'
import { View } from 'react-native'

import { useTheme } from '@theme'
import { Device, parseBool } from '@utils'

import { CustomHorizontalList } from '../../custom-horizontal-list'
import { RecentlyPlayedGames } from '../../recently-played-games'
import { SngListCompact } from '../../sng/sng-list-compact/sng-list-compact'
import { HomeScreenSectionItem } from '../home-screen-section-item/home-screen-section-item'

import { makeStyles } from './home-screen-section-body.styles'
import { useStores } from '@models'

export interface HomeScreenSectionBodyProps {
  section: any
  screenMargin: number
  customButtonTextStyle: any
  navigateTo: FunctionType
  appLanguage: any
  homeBanners: any
}

const HomeScreenSectionBodyComponent: FunctionComponent<HomeScreenSectionBodyProps> = (props) => {
  const {
    section,
    screenMargin,
    customButtonTextStyle,
    navigateTo,
    appLanguage,
    homeBanners,
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const renderItem = useCallback(({ item }, section) => {
    return (
      <HomeScreenSectionItem
        item={item}
        section={section}
        appLanguage={appLanguage}
        screenMargin={screenMargin}
        customButtonTextStyle={customButtonTextStyle}
        navigateTo={navigateTo}
      />
    )
  }, [isDark, appLanguage])

  const RenderSectionBody = (props: any) => {
    const { section } = props
    if (section.isHorizontal) {
      if (section.items?.length) {
        if (section.items.length > 1) {
          return (
            <CustomHorizontalList
              containerStyle={styles.SectionBannerContainer}
              keyExtractor={(item, index) => `${String(section.key)}-${String(index)}`}
              data={section.items}
              showIndicator={section.showCustomScrollbar}
              renderItem={(item) => renderItem(item, section)}
              contentContainerStyle={styles.SectionBannersScrollableView}
            />
          )
        } else {
          return renderItem({ item: section.items[0] }, section)
        }
      }
      return null
    } else {
      let itemsPerRow = section.itemsPerRow
      if (Device.screenWidth > 500) {
        itemsPerRow = itemsPerRow + 1
      }
      const width = `${100 / (itemsPerRow || 1)}%`
      return (
        <View style={[styles.SectionBannersScrollableVerticalView, section.itemsPerRow === 1 && styles.SectionBannersScrollableVerticalViewOneItem]}>
          {section?.items?.map((item, index) => {
            return (
              <View style={{ width }} key={`${String(section.key)}-${String(index)}`}>
                {renderItem({ item }, section)}
              </View>
            )
          })}
        </View>
      )
    }
  }

  if (section.key) {
    const overrideConfig :any = {}
    switch (section.key) {

      case 'RECENTLY_PLAYED':
        return <RecentlyPlayedGames />
      case 'SIT_AND_GO':
        return <SngListCompact showCustomScrollbar={section?.showCustomScrollbar} />
      case 'HOME_POKER_SHUFFLED':
        section.items = homeBanners[section.itemsKey].filter(banner => parseBool(banner.redirectionParams.extraParams?.showGeneric) || store.PokerShuffledStore.isPersonalVisible)
        if (section?.items?.length === 1) {
          overrideConfig.showCustomScrollbar = false
          overrideConfig.isHorizontal = false
          overrideConfig.itemsPerRow = 1
        }
        break
      default:
        if (section.itemsKey) {
          section.items = homeBanners[section.itemsKey]
        }
    }
    return <RenderSectionBody section={{ ...section, ...overrideConfig }} />
  }
  return null
}

export const HomeScreenSectionBody = memo(HomeScreenSectionBodyComponent)
