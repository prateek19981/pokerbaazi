import React, { useCallback, useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { CustomFlatList, CustomView } from '@components'
import { styles } from './nps-shorts-video-styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { POKER_TV_SERIES_NAVIGATION_TYPE, SNACKBAR_STATUS } from '@constants'
import { PokerTvMediaListHeader } from '../../../poker-tv-home/components/poker-tv-media-list-header'
import { PokerTvShortsListCard } from '../../../poker-tv-home/components/poker-tv-shorts-list-card'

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

  const ShortsList = ({ shorts = [], title, subSeriesId, sectionTitle }): React.JSX.Element => {
    const keyExtractor = (item) => `poker-tv-short-item-${item?.id}`
    const ItemSeparatorComponent = (): React.JSX.Element => (
      <CustomView style={styles.ItemSeparator} />
    )

    const renderItem = useCallback(
      ({ item }) => {
        const onOverlayPress = () => {
          if (store?.isLobbyConnected) {
            trackEventCleverTap(TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
              source: 'tcoc',
              section: 'Horizontal List',
              section_title: sectionTitle,
              sub_series_id: subSeriesId,
              shorts: item
            })
            navigation.navigate('PokerTvShorts', { shortsItem: item, subSeriesId, subSeriesName: title, seriesName: sectionTitle })
          } else {
            store.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'pokerTv.errorNetworkPlayingVideoRedirect'
            })
          }
        }
        return (
          <PokerTvShortsListCard key={item.id} shortsData={item}  onPress={onOverlayPress} isFromNpsHome={false}/>
        )
      },
      [shorts, store?.isLobbyConnected]
    )

    return (
      <CustomFlatList
        keyExtractor={keyExtractor}
        data={shorts}
        renderItem={renderItem}
        contentContainerStyle={styles.ListContentContainer}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={3}
        ItemSeparatorComponent={() => <ItemSeparatorComponent />}
      />
    )
  }

  const navigationTo = (): void => {
    trackEventCleverTap(TRACK_EVENTS.TCOC_HOMESCREEN_ITEM_CLICKED, store.AuthStore, {
      banner_name: sectionName,
      cta: sectionTitle
    })
    navigation.navigate('PokerTvShortsList', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES, subSeriesId: npsShortVideo?.id })
  }

  return (
    <CustomView
      style={ styles.MediaContainerWithoutBackground}
    >
      <PokerTvMediaListHeader title={sectionTitle} navigateTo={navigationTo} testID={'chow'} />
      {npsShortVideo && (
        <CustomView style={styles.MediaContainer}>
          <ShortsList
            shorts={npsShortVideo?.shorts}
            subSeriesId={npsShortVideo.id}
            title={npsShortVideo.title}
            sectionTitle={npsShortVideo?.title}
          />
        </CustomView>
      )}
    </CustomView>
  )

}
)
