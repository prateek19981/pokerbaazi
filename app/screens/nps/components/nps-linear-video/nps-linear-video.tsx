import { POKER_TV_SERIES_NAVIGATION_TYPE } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { Device, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { useEffect, useMemo, useState } from 'react'
import {
  CustomFlatList,
  CustomTouchable,
  CustomText,
  CustomView,
  CustomImage,
  CustomImageBackground,
  AnimationType
} from '@components'
import { NPSHeader } from '../nps-header'

import { SVGS } from '@assets'
import { styles } from './nps-linear-video.styles.ts'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

interface NpsLinearVideoProps {
  linearData: {
    seriesId: number
    type: 'series' | 'sub_series'
    count: number
  }
  sectionTitle?: string
  sectionName?: string
}

export const NPSLinearVideo: React.FunctionComponent<NpsLinearVideoProps> = observer(({ linearData, sectionTitle, sectionName}) => {

  const store = useStores()
  const [npsLinearVideo, setNpsLinearVideo] = useState<any>({})
  const navigation = useNavigation()
  const { seriesId: subSeriesId, type: sectionType, count: limit } = linearData
  const videos = npsLinearVideo && npsLinearVideo.videos ? npsLinearVideo.videos : []

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])

  const fetchLinearList = async () => {
    try {
      const result = await store.NPSStore.fetchNpsSections(
        subSeriesId,
        sectionType,
        store.AppStateStore.appLanguage,
        store.PokerTvStore?.selectedTab,
        'linear',
        limit
      )
      setNpsLinearVideo(result)
    } catch (error) {
      console.error('Error fetching NPS linear video:', error)
    }
  }
  useEffect(() => {
    (async () => {
      await fetchLinearList()
    })()
  }, [])
  const renderItem = ({ item }): React.ReactElement => {

    const onVideoPlay = () => {
      const params = {
        video: item,
        sectionId: npsLinearVideo?.id,
        sectionTitle: npsLinearVideo?.title,
        subSeriesId,
        isFromNps: true
      }
      trackEventCleverTap(TRACK_EVENTS.NPS_SCREEN_VIDEO_CLICKED, store.AuthStore, {
        video_name: item?.title,
        video_category: sectionName
      })
      navigation.navigate('PokerTvVideoDetails', params)
    }

    return (
      <CustomTouchable
        style={styles.ContentContainer}
        onPress={onVideoPlay}
        useRn={Device.isIOS}
        animated={Device.isIOS}
        animationType={animationType}
        activeOpacity={0.6}
      >
        <CustomView style={styles.CardContainer}>
          <CustomImageBackground style={styles.VideoBGImageContainer} source={{ uri: item.thumbnailUrl }} resizeMode={'cover'} >
            <CustomView style={styles.CardTimingDetails}>
              <CustomImage source={images.play_icon} style={styles.BigPlayVideoIcon} />
              <CustomView style={styles.VideoDurationContainer}>
                <CustomText style={styles.VideoDuration}>{item.videoDuration}</CustomText>
              </CustomView>
            </CustomView>
          </CustomImageBackground>
          <CustomView style={styles.VideoDetailsContainer}>
            <CustomText numberOfLines={2} style={styles.VideoTitle}>{item.title}</CustomText>
            <CustomView style={styles.VideoButtonContainer}>
              <SVGS.TransparentPlay width={16} height={16} />
              <CustomText style={styles.VideoButtonText}>Play Video</CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomTouchable>
    )
  }

  const navigationTo = (): void => {
    trackEventCleverTap(TRACK_EVENTS.NPS_DURING_CTA_CLICKED, store.AuthStore, {
      banner_name: sectionName,
      cta: sectionTitle
    })
    navigation.navigate('PokerTvVideosList', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES, subSeriesId: subSeriesId, isNps: true })
  }

  return (
    <CustomView testID={'campaign-videos-1'} style={styles.Container}>
      <NPSHeader title={sectionTitle} navigateTo={navigationTo}/>
      <CustomFlatList
        numColumns={1}
        data={videos}
        renderItem={renderItem}
        keyExtractor={item => String(item.id)}
      />
    </CustomView>
  )
})
