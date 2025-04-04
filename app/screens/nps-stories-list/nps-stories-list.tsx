import React, { useCallback, useRef, useState, useEffect } from 'react'
import { CustomFlatList, CustomView, LoadProgress, ScreenHeader } from '@components'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { styles } from './nps-stories-list-styles'
import { RefreshControl, ViewStyle } from 'react-native'
import { useStores } from '@models'
import { HEADER_HEIGHT } from '@constants'
import { colors } from '@theme'
import { NpsStoriesListThumbnail } from './components/nps-stories-list-thumbnail'
import { translate } from '@translate'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { NpsStoriesListEmptyComponent } from './components/nps-stories-list-empty-component'

interface NpsStoriesListInterface {
  route: {
    params: {
      subSeriesId?: number
    }
  }
  showHeader?: boolean
  listStyle?: ViewStyle
}

export const NpsStoriesList = observer((props: NpsStoriesListInterface) => {
  const navigation = useNavigation()
  const store = useStores()
  const [npsShortVideo, setNpsShortVideo] = useState<any>(null)
  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const { subSeriesId } = props.route.params
  const npsStoriesList = npsShortVideo && npsShortVideo.shorts ? npsShortVideo.shorts : []
  const title = npsShortVideo?.title || 'Players Stories'
  const fetchStories = async () => {
    try {
      const result = await store.NPSStore.fetchNpsSections(
        subSeriesId,
        'sub_series',
        store.AppStateStore.appLanguage,
        store.PokerTvStore?.selectedTab,
        'shorts'
      )
      setNpsShortVideo(result)
    } catch (error) {
      console.error('Error fetching NPS Stories:', error)
    }
  }
  useEffect(() => {
    (async () => {
      await fetchStories()
      setLoading(false)
    })()
  }, [])

  const onPressShortsItem =  (item) => {
    trackEventCleverTap(TRACK_EVENTS.NPS_PLAYER_STORIES_VIDEO_CLICKED, store.AuthStore, {
      story_name: item?.title,
      story_category: npsShortVideo?.title,
      video_length: item?.videoDuration
    })
    navigation.navigate('PokerTvShorts', {
      shortsItem: item,
      subSeriesId: npsShortVideo?.id,
      subSeriesName: npsShortVideo?.title,
      isFromNps: true
    })
  }

  const renderItem = useCallback(
    ({ item }) => <NpsStoriesListThumbnail key={item.id} shortsData={item} onPress={() => onPressShortsItem(item)} />,
    [npsShortVideo, onPressShortsItem]
  )
  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await fetchStories()
    setRefreshing(false)
  }).current

  const EmptyListComponent: React.FC = () => (
    <NpsStoriesListEmptyComponent
      lottieSource={images.image_poker_tv_no_content}
      errorInfo={translate('pokerTv.noContentAvailable')}
    />
  )

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={title} containerStyle={styles.HeaderContainerStyle} />
      {isLoading
        ? (
          <LoadProgress />
        )
        : (
          <CustomFlatList
            numColumns={2}
            contentContainerStyle={styles.ListContentContainer}
            data={npsStoriesList}
            columnWrapperStyle={styles.ListContainer}
            renderItem={renderItem}
            ListEmptyComponent={EmptyListComponent}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                progressViewOffset={HEADER_HEIGHT}
                tintColor={colors.palette.white}
              />
            }
          />
        )}
    </CustomView>
  )
})
