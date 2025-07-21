import React, { memo } from 'react'
import { ResultCardProps } from '../../poker-tv-discover-results.props'
import { useStores } from '@models'
import { StackActions, useNavigation } from '@react-navigation/native'
import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity, CustomView } from '@components'
import { styles } from './result-card.styles'
import { getImage, SVGS } from '@assets'
import { PokerTvShortsListCard } from '../../../poker-tv-home/components'

export const ResultCardShorts: React.FC<ResultCardProps> = memo((props) => {
  const { item, selectedFilter } = props
  const updatedItem = { ...item, title: '', videoDuration: '' }
  const navigation = useNavigation()
  const store = useStores()
  const onPress = (): void => {
    const params = {
      shortsItem: { id: item?.id },
      subSeriesId: item?.subSeriesId,
      selectedTabSection: store?.PokerTvStore.selectedTab
    }
    navigation.dispatch(StackActions.push('PokerTvShorts', params))
  }
  return (
    selectedFilter === 'All'
      ? <CustomTouchableOpacity style={styles.VideoCardContainer} onPress={onPress}>
        <CustomView style={styles.VideoThumbnailOuterContainer}>
          <CustomImage source={getImage('poker_tv_search_byte_tag')} style={styles.VideoTag} />
          <CustomImageBackground source={getImage('poker_tv_all_card_background')} resizeMode={'cover'} style={styles.ShortsThumbnailContainer}>
            <CustomImage source={{ uri: item?.thumbnailUrl }} style={styles.ShortsThumbnailAll}/>
            <CustomView style={styles.PlayIconWrapper}>
              <SVGS.TvPlay height={18} width={18}/>
            </CustomView>
          </CustomImageBackground>
        </CustomView>
        <CustomView style={styles.VideoTextContainer}>
          <CustomFastText numberOfLines={2} style={styles.ResultCardTitle}>{item?.name}</CustomFastText>
        </CustomView>
      </CustomTouchableOpacity>
      : selectedFilter === 'Bytes'
        ? <CustomView style={styles.PokerTvShortsCardContainer}>
          <PokerTvShortsListCard key={item?.id} shortsData={updatedItem} onPress={onPress} isFromNpsHome={false}/>
        </CustomView>
        : null
  )
})