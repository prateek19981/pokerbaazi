import { getImage } from '@assets'
import { StoreRef } from '@models'
import React, { useMemo } from 'react'
import { ViewStyle } from 'react-native'

import { AnimationType, CustomImage, CustomImageBackground, CustomText, CustomTouchable, CustomView } from '@components'
import { config } from '@config'
import { deeplinkNavigate, Device, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { NPSHeader } from '../nps-header'
import { styles } from './nps-rank.styles.ts'

interface NPSRankingProps {
  containerStyle?: ViewStyle
  list?: Array<DeeplinkNavigationDataType>
  sectionTitle?: string
  sectionDesc?: string
  bannerType?: string
}

export const NPSRank: React.FunctionComponent<NPSRankingProps> = (props) => {
  const { containerStyle = {}, list = [], sectionTitle = '', sectionDesc = '', bannerType = '' } = props

  const npsRankDetails = list?.[0]

  if (!list.length) return null

  const onRankCardPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.NPS_SCREEN_BANNER_CLICKED, StoreRef.store?.AuthStore, {
      banner_name: npsRankDetails?.name,
      banner_type: bannerType
    })
    deeplinkNavigate(npsRankDetails)
  }

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])

  const activeOpacity = useMemo(() => config.BUTTON_ACTIVE_OPACITY, [])

  return (
    <CustomTouchable
      useRn={Device.isIOS}
      animated={Device.isIOS}
      animationType={animationType}
      style={[styles.Container, containerStyle]}
      onPress={onRankCardPress}
      activeOpacity={activeOpacity}
      testID={'dynamic-banner'}
    >
      {sectionTitle ?
        <NPSHeader
          bannerName={npsRankDetails?.name}
          bannerType={bannerType}
          title={sectionTitle}
          subTitle={sectionDesc}
          navigateTo={onRankCardPress}
        />
        : null
      }
      <CustomView style={[{ ...styles.RankBGImageContainer, width: Device.screenWidth - 32 }, !sectionTitle ? styles.HeaderMT : {}]}>
        <CustomImage
          source={npsRankDetails?.imageUri ? { uri: npsRankDetails.imageUri } : getImage('image_nps_rank_bg') }
          style={styles.RankBGImage}
          resizeMode={'stretch'}
        />
      </CustomView>
    </CustomTouchable>
  )
}
