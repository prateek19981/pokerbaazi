import React, { memo } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { SharedValue } from 'react-native-reanimated'

import { CustomTouchableOpacity, ScreenHeaderScrollableImage } from '@components'

import { styles } from './m-site-banner-item.styles'

export interface MSiteBannerItemProps {
  section: any
  scrollY: SharedValue<number>
  navigateTo: FunctionType
}

const MSiteBannerItemComponent = (props: MSiteBannerItemProps) => {
  const { section, scrollY, navigateTo } = props
  if (section) {
    const headerBannerContainer: StyleProp<ViewStyle> = { ...styles.HeaderBannerContainer, ...(section?.headerBannerContainerStyle ?? {}) }

    return (
      <>
        <CustomTouchableOpacity activeOpacity={section.activeOpacity || 1} onPress={() => navigateTo(section.sectionRedirection)}>
          <ScreenHeaderScrollableImage
            scrollY={scrollY}
            imageSource={{ uri: section.headerBannerUri || '' }}
            imageRatio={section.headerBannerRatio || 0.8}
            imageContainerStyle={headerBannerContainer}
            contentFit={section.imageResizeMode || 'cover'}
          />
        </CustomTouchableOpacity>
      </>
    )
  }
  return null
}

export const MSiteBannerItem = memo(MSiteBannerItemComponent)
