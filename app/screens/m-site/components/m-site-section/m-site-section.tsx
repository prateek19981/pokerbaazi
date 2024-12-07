import React, { memo, useMemo } from 'react'
import { View } from 'react-native'
import { MSiteVideoTab } from '../m-site-section-video'
import { MSiteSectionHeader } from '../m-site-section-header'
import { MSiteSectionBody } from '../m-site-section-body'
import { MSiteBannerItem } from '../m-site-banner-item'
import { SharedValue } from 'react-native-reanimated'
import { styles } from './m-site-section.styles'

export interface MSiteSectionProps {
  section: any
  scrollY?: SharedValue<number>
  navigateTo: FunctionType
}

export const MSITE_SECTIONS = {
  HEADER_BANNER: 'HEADER_BANNER',
  MAIN_TEXT: 'MAIN_TEXT',
  VIDEO_TAB: 'VIDEO_TAB',
  INFO_TABS: 'INFO_TABS',
  MORE_INFO: 'MORE_INFO',
  PROMO_IMAGE: 'PROMO_IMAGE',
  INFO_TABLE: 'INFO_TABLE',
  FAQ: 'FAQ',
  TROPHIES_INFO: 'TROPHIES_INFO'
}

const MSiteSectionComponent = (props: MSiteSectionProps) => {
  const { section, scrollY, navigateTo } = props

  const HeaderComponent = useMemo(() => {
    if (section?.header) {
      return <MSiteSectionHeader header={section.header} navigateTo={navigateTo} />
    }
    return null
  }, [section.header])

  if (section.key) {
    switch (section.key) {
      case MSITE_SECTIONS.HEADER_BANNER:
        return <MSiteBannerItem section={section} scrollY={scrollY} navigateTo={navigateTo} />
      case MSITE_SECTIONS.VIDEO_TAB:
        return <MSiteVideoTab section={section} navigateTo={navigateTo} />

      default:
        return (
          <View style={[styles.Container, section?.containerStyle]}>
            {HeaderComponent}
            <MSiteSectionBody section={section} navigateTo={navigateTo} />
          </View>
        )
    }
  }

  return null
}

export const MSiteSection = memo(MSiteSectionComponent)
