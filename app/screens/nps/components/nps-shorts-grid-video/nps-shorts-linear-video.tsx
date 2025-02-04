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
import { styles } from './nps-shorts-linear-video.styles' 
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

interface NpsShortsLinearVideoProps {
  shortsData: {
    seriesId: number
    type: 'series' | 'sub_series'
    count: number
  }
  sectionTitle?: string
  sectionName?: string
}

export const NpsShortsLinearVideo: React.FunctionComponent<NpsShortsLinearVideoProps> = observer(({ shortsData, sectionTitle, sectionName}) => {  
  const store = useStores()
  const [npsShortVideo, setNpsShortsVideo] = useState<any>(null)
  const navigation = useNavigation()
  const { seriesId: subSeriesId, type: sectionType, count: limit } = shortsData
  const videos = npsShortVideo && npsShortVideo.shorts ? npsShortVideo.shorts : []

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])

  const fetchStories = async () => {
    try {
      const result = await store.NPSStore.fetchNpsSections(
        subSeriesId,
        sectionType,
        store.AppStateStore.appLanguage,
        store.PokerTvStore?.selectedTab,
        'shorts',
        limit
      )
      setNpsShortsVideo(result)
    } catch (error) {
      console.error('Error fetching NPS Linear Stories:', error)
    }
  }
  useEffect(() => {
    (async () => {
      await fetchStories()
    })()
  }, [])

  const onPressShortsItem =  (item) => {
    trackEventCleverTap(TRACK_EVENTS.NPS_SCREEN_STORIES_CLICKED, store.AuthStore, {
      story_name: item?.title,
      story_category: sectionName
    })
    navigation.navigate('PokerTvShorts', {
      shortsItem: item,
      subSeriesId: npsShortVideo?.id,
      subSeriesName: npsShortVideo?.title,
      isFromNps: true
    })
  }
  const renderItem = ({ item }): React.ReactElement => (
    <CustomTouchable
      style={styles.ContentContainer}
      onPress={onPressShortsItem}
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

  const navigationTo = (): void => {
    trackEventCleverTap(TRACK_EVENTS.NPS_DURING_CTA_CLICKED, store.AuthStore, {
      banner_name: sectionName,
      cta: sectionTitle
    })
    navigation.navigate('NpsStoriesList', { subSeriesId })
  }

  return (
    <CustomView style={styles.Container}>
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