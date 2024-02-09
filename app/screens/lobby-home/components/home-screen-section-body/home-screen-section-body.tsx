import React, { FunctionComponent, memo, useCallback } from 'react'
import { TextStyle, View } from 'react-native'

import { CustomHorizontalList } from '@components'
import { useTheme } from '@theme'
import { Device } from '@utils'
import { HOME_SECTIONS } from '@constants'

import { HomeScreenSectionItem } from '../home-screen-section-item'
import { HomeScreenCarousel } from '../home-screen-carousel'
import { HomeScreenTabView } from '../home-screen-tab-view'
import { HomeScreenFaq } from '../home-screen-faq'

import { makeStyles } from './home-screen-section-body.styles'
import { SharedValue } from 'react-native-reanimated'

export interface HomeScreenSectionBodyProps {
  section: HomeSectionType
  screenMargin: number
  customButtonTextStyle: any
  navigateTo?: FunctionType
  appLanguage: string
  homeBanners: any
  scrollY: SharedValue<number>
}

interface RenderSectionBodyProps {
  section?: HomeSectionType
  screenMargin?: number
  customButtonTextStyle?: TextStyle,
  navigateTo?: FunctionType
  appLanguage?: string
  homeBanners?: any
  scrollY: SharedValue<number>
}

const RenderSectionBody = (props: RenderSectionBodyProps) => {

  const { section, screenMargin, customButtonTextStyle, navigateTo, appLanguage, scrollY } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const renderItem = useCallback(({ item }: { item : DeeplinkNavigationDataType}, section: ObjectType) => {
    return (
      <HomeScreenSectionItem
        key={item.key || item.name}
        item={item}
        section={section}
        appLanguage={appLanguage}
        screenMargin={screenMargin}
        customButtonTextStyle={customButtonTextStyle}
        navigateTo={navigateTo}
      />
    )
  }, [isDark, appLanguage])

  if (section.isTabView) {
    return <HomeScreenTabView data={section} renderItem={(item, subSection) => renderItem({ item }, subSection)} />
  } else if (section.isCarousel) {
    if (section.items.length) {
      if (section.items.length > 1) {
        return <HomeScreenCarousel section={section} renderItem={(item:any) => renderItem(item, section)} scrollY={scrollY} />
      } else {
        return renderItem({ item: section.items[0] }, section)
      }
    }
  } else if (section.isHorizontal) {
    if (section.items?.length) {
      if (section.items.length > 1) {
        return (
          <CustomHorizontalList
            containerStyle={styles.SectionBannerContainer}
            keyExtractor={(_, index) => `${String(section.key)}-${String(index)}`}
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
  } else {
    const itemsPerRow = (section.itemsPerRow || 1) + (Device.screenWidth > 500 ? 1 : 0)
    const width = `${100 / (itemsPerRow)}%`
    return (
      <View style={section.itemsContainerStyle}>
        {section?.items?.map((item: DeeplinkNavigationDataType, index: number) => {
          return (
            <View style={{ width }} key={`${String(section.key)}-${String(index)}`}>
              {renderItem({ item }, section)}
            </View>
          )
        })}
      </View>
    )
  }
  return null
}

const HomeScreenSectionBodyComponent: FunctionComponent<HomeScreenSectionBodyProps> = (props) => {
  const { section, homeBanners } = props

  if (section.key) {
    const overrideConfig : HomeSectionType = {}
    switch (section.key) {
      case HOME_SECTIONS.FAQ:
        return <HomeScreenFaq/>

      default:
        if (section.isTabView) {
          section.items.forEach((item: any) => (item.items = homeBanners[item.itemsKey]))
        } else if (section.itemsKey) {
          section.items = homeBanners[section.itemsKey]
        }
    }

    return <RenderSectionBody section={{ ...section, ...overrideConfig }} {...props} />
  }
  return null
}

export const HomeScreenSectionBody = memo(HomeScreenSectionBodyComponent)
