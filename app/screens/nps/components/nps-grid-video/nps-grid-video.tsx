import { Device, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { useEffect, useMemo, useState } from 'react'
import { CustomFlatList, CustomTouchable, CustomText, CustomView, CustomImage, CustomImageBackground, AnimationType } from '@components'
import { NPSHeader } from '../nps-header'

import { styles } from './nps-grid-video.styles.ts'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { POKER_TV_SERIES_NAVIGATION_TYPE } from '@constants'
import { observer } from 'mobx-react-lite'

interface PrepFilmsProps {
  gridData: {
    seriesId: number
    type: 'series' | 'sub_series'
    count: number
  }
  sectionTitle?: string
  sectionName?: string
}

export const NPSGridVideo: React.FunctionComponent<PrepFilmsProps> = observer(({gridData, sectionTitle, sectionName}) => {

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])
  const store = useStores()
  const [npsGridVideo, setNpsGridVideo] = useState<any>({})
  const navigation = useNavigation()
  const { seriesId: subSeriesId, type: sectionType, count: limit } = gridData

  const  npsGridVideoList = npsGridVideo && npsGridVideo.videos ? npsGridVideo.videos : []

  const fetchgridList = async () => {
    try {
      const result = await store.NPSStore.fetchNpsSections(
        subSeriesId,
        sectionType,
        store.AppStateStore.appLanguage,
        store.PokerTvStore?.selectedTab,
        'grid',
        limit
      )
      setNpsGridVideo(result);
    } catch (error) {
      console.error('Error fetching NPS grid list:', error)
    }
  }
  useEffect(() => {
    (async () => {
      await fetchgridList()
    })()
  }, [])

  const navigationTo = (): void => {
    trackEventCleverTap(TRACK_EVENTS.NPS_DURING_CTA_CLICKED, store.AuthStore, {
      banner_name: sectionName,
      cta: sectionTitle
    })
    navigation.navigate('PokerTvVideosList', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES, subSeriesId: subSeriesId, isNps: true })
  }

  const renderItem = ({ item }): React.ReactElement => {
    const onVideoPlay = (): void => {
      const params = {
        video: item,
        sectionId: npsGridVideo?.id,
        sectionTitle: npsGridVideo?.title,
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
        style={styles.CardContainer}
        onPress={onVideoPlay}
        useRn={Device.isIOS}
        animated={Device.isIOS}
        animationType={animationType}
        activeOpacity={0.6}
      >
        <CustomImageBackground style={styles.VideoBGImageContainer} source={{ uri: item.thumbnailUrl }} resizeMode={'cover'} >
          <CustomImage source={images.play_icon} style={styles.BigPlayVideoIcon} />
        </CustomImageBackground>
        <CustomView style={styles.VideoDetailsContainer}>
          <CustomText numberOfLines={2} style={styles.VideoTitle}>{item.title}</CustomText>
          <CustomView style={styles.VideoDurationContainer}>
            <CustomText style={styles.VideoDuration}>{item.videoDuration}</CustomText>
          </CustomView>
        </CustomView>
      </CustomTouchable>
    )
  }

  return (
    <CustomView testID={'campaign-videos-2'} style={styles.TopContainer}>
      <NPSHeader title={sectionTitle} navigateTo={navigationTo} containerStyle={styles.Header}/>
      <CustomView style={styles.Container}>
        <CustomFlatList
          contentContainerStyle={styles.ContentContainer}
          numColumns={2}
          data={npsGridVideoList}
          renderItem={renderItem}
          keyExtractor={item => String(item.id)}
        />
      </CustomView>
    </CustomView>
  )
}
)
