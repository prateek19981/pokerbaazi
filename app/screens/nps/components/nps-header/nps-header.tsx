import { StoreRef } from '@models'
import React, { useMemo } from 'react'

import { Icon } from '@baazi-games/rn-icomoon'
import { AnimationType, CustomText, CustomTouchable, CustomView } from '@components'
import { colors } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { ViewStyle } from 'react-native'
import { styles } from './nps-header.styles.ts'

interface NPSHeaderProps {
  title?: string
  subTitle?: string
  navigateTo?: () => void
  bannerName?: string
  bannerType?: string
  containerStyle?: ViewStyle
}

export const NPSHeader: React.FunctionComponent<NPSHeaderProps> = (props) => {
  const { title, subTitle, navigateTo, bannerName = '', bannerType = '', containerStyle = {} } = props

  const onHeaderPress = (): void => {
    bannerName && trackEventCleverTap(TRACK_EVENTS.NPS_SCREEN_BANNER_CLICKED, StoreRef.store?.AuthStore, {
      banner_name: bannerName,
      banner_type: bannerType
    })
    navigateTo?.()
  }

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])

  return (
    <CustomTouchable
      style={{...styles.HeaderContainer, ...containerStyle}}
      onPress={onHeaderPress}
      useRn={Device.isIOS}
      animated={Device.isIOS}
      animationType={animationType}
      activeOpacity={0.6}
    >
      <CustomView style={styles.Header}>
        <CustomText style={styles.Title}>{title}</CustomText>
        <CustomView style={styles.HeaderArrow}>
          <Icon name={'more-arrow'} size={12} color={colors.palette.white} />
        </CustomView>
      </CustomView>
      {subTitle && <CustomText style={styles.SubTitle}>{subTitle}</CustomText>}
    </CustomTouchable>
  )
}
