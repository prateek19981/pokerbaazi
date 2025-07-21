import React, { memo } from 'react'
import { ResultCardProps } from '../../poker-tv-discover-results.props'
import { useStores } from '@models'
import { StackActions, useNavigation } from '@react-navigation/native'
import { POKER_TV_SERIES_NAVIGATION_TYPE } from '@constants'
import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity, CustomView } from '@components'
import { styles } from './result-card.styles'
import { getImage } from '@assets'

export const ResultCardCollection: React.FC<ResultCardProps> = memo((props) => {
  const { item, contentType } = props
  const navigation = useNavigation()
  const store = useStores()

  const onPressCategory = (): void => {
    navigation.dispatch(StackActions.push('PokerTvSeriesGroup', {
      groupId: item?.id,
      from: store?.PokerTvStore.selectedTab,
      groupType: 'category',
      title: item?.name
    }))
  }

  const onPressSeries = (): void => {
    if (item?.categoryId) {
      const params: ObjectType = {
        groupId: item?.categoryId,
        from: store.PokerTvStore.selectedTab,
        defaultSeriesId: item?.id,
        tab: (item?.shortsCount && !item?.videosCount) ? 'ShortsSeries' : 'VideosSeries'
      }
      if (item?.subSeriesId) params.defaultSubSeriesId = item?.subSeriesId
      navigation.dispatch(StackActions.push('PokerTvSeriesGroup', params))
    } else {
      const params: ObjectType = {
        navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SERIES,
        seriesId: item?.id,
        seriesTitle: item?.title,
        tab: (item?.shortsCount && !item?.videosCount) ? 'ShortsSeries' : 'VideosSeries'
      }
      if (item?.subSeriesId) params.subSeriesId = item?.subSeriesId
      navigation.dispatch(StackActions.push('PokerTvSeriesDetails', params))
    }
  }

  const onPressSubSeries = (): void => {
    if (item?.categoryId && item?.seriesId) {
      const params: ObjectType = {
        from: store.PokerTvStore.selectedTab,
        groupId: item?.categoryId,
        defaultSeriesId: item?.seriesId,
        defaultSubSeriesId: item?.id,
        tab: (item?.shortsCount && !item?.videosCount) ? 'ShortsSeries' : 'VideosSeries'
      }
      navigation.dispatch(StackActions.push('PokerTvSeriesGroup', params))
    } else {
      const params: ObjectType = {
        subSeriesId: item?.id,
        navigationType: 'subseries',
        fromSeriesGroup: false
      }
      navigation.dispatch(StackActions.push((item?.shortsCount && !item?.videosCount) ? 'PokerTvShortsList' : 'PokerTvVideosList', params))
    }
  }
  const name = contentType === 'category' ? item?.name : item?.title
  return  (
    <CustomTouchableOpacity
      style={styles.VideoCardContainer}
      onPress={contentType === 'category' ? onPressCategory : contentType === 'series' ? onPressSeries : onPressSubSeries}
    >
      <CustomImageBackground source={getImage('poker_tv_all_card_background')} style={styles.VideoThumbnailContainer}>
        <CustomView style={contentType != 'category' ? styles.SeriesThumbnail : styles.CollectionThumbnail}>
          <CustomImage  source={{ uri: item?.thumbnailUrl }} style={styles.TagImage} resizeMode='contain'/>
        </CustomView>
      </CustomImageBackground>
      <CustomView style={styles.VideoTextContainer}>
        <CustomFastText numberOfLines={2} style={styles.ResultCardTitle}>{name}</CustomFastText>
      </CustomView>
    </CustomTouchableOpacity>
  )
})