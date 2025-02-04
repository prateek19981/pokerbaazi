import React, { useCallback, useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import {
  CustomFlatList,
  CustomView
} from '@components'
import { NPSHeader } from '../nps-header'

import { styles } from './nps-shorts-video-styles'
import { NpsStoriesListThumbnail } from '../../../nps-stories-list/components/nps-stories-list-thumbnail'
import { View } from 'react-native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

type NpsShortsVideoProps = {
  shortsData: {
    seriesId: number
    type: 'series' | 'sub_series'
    count: number
  }
  sectionTitle?: string
  sectionName?: string
}

export const NpsShortsVideo: React.FunctionComponent<NpsShortsVideoProps> = observer(({shortsData, sectionTitle, sectionName}) => {
  const navigation = useNavigation()
  const [npsShortVideo, setNpsShortsVideo] = useState<any>(null)

  const store = useStores()
  const { seriesId: subSeriesId, type: sectionType, count: limit } = shortsData
  const shorts = npsShortVideo && npsShortVideo.shorts ? npsShortVideo?.shorts  : []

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
      console.error('Error fetching NPS Stories:', error)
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
  const renderItem = useCallback(
    ({ item }) => <NpsStoriesListThumbnail key={item.id} shortsData={item} onPress={() => onPressShortsItem(item)} isFromNpsHome={true} />,
    [npsShortVideo, onPressShortsItem]
  )

  const navigationTo = (): void => {
    trackEventCleverTap(TRACK_EVENTS.NPS_DURING_CTA_CLICKED, store.AuthStore, {
      banner_name: sectionName,
      cta: sectionTitle
    })
    navigation.navigate('NpsStoriesList', { subSeriesId })
  }
  const ItemSeparatorComponent = () => (
    <View style={styles.itemSeparator} />
  )

  return (
    <CustomView testID={'bottom-shorts'} style={styles.Container}>
      <NPSHeader title={sectionTitle} navigateTo={navigationTo}/>
      <CustomFlatList
        bounces={false}
        horizontal
        data={shorts}
        contentContainerStyle={styles.contentContainer}
        renderItem={renderItem}
        keyExtractor={item => String(item.id)}
        ItemSeparatorComponent={() => <ItemSeparatorComponent />}
      />
    </CustomView>
  )
}
)
