import React, { JSX, memo } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { SharedValue } from 'react-native-reanimated'

import { CustomTouchableOpacity, ScreenHeaderScrollableImage } from '@components'

import { styles } from './m-site-banner-item.styles'
import { getImage } from '@assets'

export interface MSiteBannerItemProps {
  section: any
  scrollY: SharedValue<number>
  navigateTo: FunctionType
  isExistingUser: boolean
}

const MSiteBannerItemComponent = (props: MSiteBannerItemProps): JSX.Element | null => {
  const { section, scrollY, navigateTo, isExistingUser } = props
  if (section) {
    const headerBannerContainer: StyleProp<ViewStyle> = { ...styles.HeaderBannerContainer, ...(section?.headerBannerContainerStyle ?? {}) }

    return (
      <>
        <CustomTouchableOpacity activeOpacity={section.activeOpacity || 1} onPress={() => navigateTo(section.sectionRedirection)}>
          <ScreenHeaderScrollableImage
            scrollY={scrollY}
            imageSource={isExistingUser ? getImage('ev_old_user_banner') : { uri: section.headerBannerUri || '' }}
            imageRatio={isExistingUser ? 1 : section.headerBannerRatio || 0.8}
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
