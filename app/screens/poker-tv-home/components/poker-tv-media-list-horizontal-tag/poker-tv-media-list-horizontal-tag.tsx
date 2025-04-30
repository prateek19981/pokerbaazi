import React, { useCallback, useMemo, useState } from 'react'

import { AnimationType, CustomFlatList, CustomImage, CustomImageBackground, CustomText, CustomTouchable, CustomView, Icon } from '@components'
import { POKER_TV_SERIES_CONTENT_TYPE, SNACKBAR_STATUS } from '@constants'

import { styles } from './poker-tv-media-list-horizontal-tag.styles'
import { PokerTvMixTab } from '../poker-tv-mix-tab'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useStores } from '@models'
import { PokerTvHorizontalVideo } from '../poker-tv-horizontal-video'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { colors } from '@theme'
import { PokerTvShortsListCard } from '../poker-tv-shorts-list-card'
import { observer } from 'mobx-react-lite'

interface PokerTvMediaListTagHeaderProps {
  title?: string
  navigateTo?: () => void
  icon?: string
}
export interface PokerTvMediaHorizontalListTagProps {
  testID: string
  series?:  Record<string, any>
  configData?: Record<string, any>
  screenName: string // for clevertap ids
}

type ActiveSeriesList = 'videos' | 'shorts'

export const PokerTvMediaHorizontalListTag: React.FunctionComponent<PokerTvMediaHorizontalListTagProps> = observer(({ series, screenName, testID, configData }) => {
  const navigation = useNavigation()
  const hasMixedContent = series?.subSeriesType === POKER_TV_SERIES_CONTENT_TYPE.MIX
  const [activeList, setActiveList] = useState<ActiveSeriesList>(
    hasMixedContent ? POKER_TV_SERIES_CONTENT_TYPE.VIDEOS : series?.subSeries?.[0]?.type
  )
  const store = useStores()
  const selectedTab = store.PokerTvStore.selectedTab
  const firstSubSeriesItem = series?.subSeries?.[0]
  const configDataObj = configData?.data
  const headerTitle =  configData?.sectionTitle || series?.title
  const videoList = firstSubSeriesItem?.videos?.slice(0, configDataObj?.count ?? 4) || []
  const shortList = firstSubSeriesItem?.shorts?.slice(0, configDataObj?.count ?? 4) || []
  const backgroundUrl = configDataObj?.backgroundImageUrl || ''

  const handlePress = (item: ActiveSeriesList) => {
    setActiveList(item)
  }

  const navigteToSeriesGroup = (): void => {
    trackEventCleverTap(TRACK_EVENTS.TAG_CLICKED, store.AuthStore, {
      source: screenName,
      tag_name: series?.title
    })
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      source: screenName,
      tag_name: series?.title,
      tag_id: series?.tagId,
      tab: activeList,
      section: 'Highlighted Tag',
      section_title: headerTitle
    })
    trackEventCleverTap(TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
      source: screenName,
      tag_name: series?.title,
      tag_id: series?.tagId,
      tab: activeList,
      section: 'Highlighted Tag',
      section_title: headerTitle
    })

    navigation.navigate('PokerTvSeriesGroup', {
      groupId: series?.tagId as number,
      title: series?.title as string,
      groupType: 'tag',
      from: selectedTab,
      tab: activeList === 'shorts' ? 'ShortsSeries' : 'VideosSeries' // change default navigation for shorts selection.
    })
  }

  const PokerTvMediaListTagHeader: React.FunctionComponent<PokerTvMediaListTagHeaderProps> = (props) => {
    const { title, navigateTo, icon } = props

    const onHeaderPress = (): void => {
      navigateTo?.()
    }

    const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])

    return (
      <CustomTouchable
        style={styles.HeaderContainer}
        onPress={onHeaderPress}
        useRn={Device.isIOS}
        animated={Device.isIOS}
        animationType={animationType}
        activeOpacity={0.6}
      >
        <CustomView style={styles.Header}>
          <CustomView style={styles.HeaderLeftParent}>
            <CustomView style={styles.ImageParent}>
              <CustomImage source={{ uri: icon }} style={styles.HeaderIconStyle} />
            </CustomView>
            <CustomView>
              <CustomText style={styles.TitleHead}>More like</CustomText>
              <CustomText style={styles.Title}>{title}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.HeaderArrow}>
            <Icon name={'more-arrow'} size={12} color={colors.palette.white} />
          </CustomView>
        </CustomView>
      </CustomTouchable>
    )
  }

  const ShortsList = ({ shorts = [], title, subSeriesId, sectionTitle }): React.JSX.Element => {
    const keyExtractor = (item) => `poker-tv-short-item-${item?.id}`
    const ItemSeparatorComponent = (): React.JSX.Element => (
      <CustomView style={styles.ItemSeparator} />
    )

    const renderItem = useCallback(
      ({ item }) => {
        const onOverlayPress = (): void => {
          if (store?.PokerTvStore?.hasInternet) {
            navigation.navigate('PokerTvShorts', {
              shortsItem: item,
              subSeriesId,
              groupId: series?.tagId as number,
              groupType: 'tag',
              subSeriesName: title,
              seriesName: sectionTitle
            })
            trackEventCleverTap(TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
              section: 'Highlighted Tag',
              source: screenName,
              section_title: headerTitle,
              sub_series_id: subSeriesId,
              shorts: item
            })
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
      [shorts, store?.PokerTvStore?.hasInternet]
    )

    return (
      <CustomFlatList
        keyExtractor={keyExtractor}
        data={shorts}
        renderItem={renderItem}
        contentContainerStyle={styles.ListShortsContentContainer}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={3}
        ItemSeparatorComponent={() => <ItemSeparatorComponent />}
      />
    )
  }
  const VideosList = ({ videos = [], sectionId = 0, sectionTitle = '', subSeriesId = 0, isFromNps = false }): React.JSX.Element => {
    const route = useRoute()
    const keyExtractor = (item) => `poker-tv-video-item-${item?.id}`

    const renderItem = useCallback(
      ({ item }) => {
        const onOverlayPress = () => {
          if (store?.PokerTvStore?.hasInternet) {
            const params = {
              video: { id: item?.id },
              subSeriesId,
              isFromNps,
              groupId: series?.tagId as number,
              groupType: 'tag'
            }
            trackEventCleverTap(TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
              source: screenName,
              section: 'Highlighted Tag',
              section_title: headerTitle,
              sub_series_id: subSeriesId,
              video: item
            })
            if (route.name === 'PokerTvVideoDetails') {
              navigation?.replace('PokerTvVideoDetails', params)
            } else navigation.navigate('PokerTvVideoDetails', params)
          } else {
            store.ToasterStore.showSnackbar({
              status: SNACKBAR_STATUS.ERROR,
              error: 'pokerTv.errorNetworkPlayingVideoRedirect'
            })
          }
        }
        return (
          <PokerTvHorizontalVideo
            item={item}
            showProgress= {true}
            progress={ item?.percentageCompleted || 0}
            onOverlayPress={onOverlayPress}
          />
        )
      },
      [videos, route, store?.PokerTvStore?.hasInternet]
    )

    return (
      <CustomFlatList
        keyExtractor={keyExtractor}
        data={videos}
        renderItem={renderItem}
        contentContainerStyle={styles.ListContentContainer}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={3}
      />
    )
  }

  return (
    <CustomImageBackground
      testID={testID}
      source={{ uri: backgroundUrl }}
      style={backgroundUrl === '' ? styles.MediaContainerWithoutBackground : styles.MediaBackgroundContainer}
      resizeMode={'stretch'}
    >
      <PokerTvMediaListTagHeader title={headerTitle} navigateTo={navigteToSeriesGroup} icon={series?.thumbnailUrl ?? ''} />
      {hasMixedContent && (
        <PokerTvMixTab
          testID={testID}
          activeList={activeList}
          onButtonPress={handlePress}
          showButtons={true}
        />
      )}
      {firstSubSeriesItem && (
        <CustomView style={styles.MediaContainer}>
          {activeList === POKER_TV_SERIES_CONTENT_TYPE.VIDEOS
            ? (
              <VideosList
                videos={videoList}
                sectionId={series?.id}
                subSeriesId={firstSubSeriesItem.id}
              />
            )
            : (
              <ShortsList
                shorts={shortList}
                subSeriesId={firstSubSeriesItem.id}
                title={firstSubSeriesItem.title}
                sectionTitle={series?.title}
              />
            )}
        </CustomView>
      )}
    </CustomImageBackground>
  )
})
