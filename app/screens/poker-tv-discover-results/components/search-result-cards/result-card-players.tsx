import React, { memo } from 'react'
import { ResultCardProps } from '../../poker-tv-discover-results.props'
import { useStores } from '@models'
import { StackActions, useNavigation } from '@react-navigation/native'
import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity, CustomView } from '@components'
import { styles } from './result-card.styles'
import { getImage } from '@assets'

export const ResultCardPlayer: React.FC<ResultCardProps> =  memo((props) => {
  const { item, selectedFilter } = props
  const navigation = useNavigation()
  const store = useStores()
  const onPress = (): void => {
    navigation.dispatch(StackActions.push('PokerTvSeriesGroup', {
      groupId: item?.id,
      title: item?.name,
      groupType: 'player',
      from: store?.PokerTvStore.selectedTab
    }))
  }
  return (
    selectedFilter === 'All'
      ?
      <CustomTouchableOpacity style={styles.VideoCardContainer} onPress={onPress}>
        <CustomImageBackground source={getImage('poker_tv_all_card_background')} resizeMode={'cover'} style={styles.ShortsThumbnailContainer}>
          <CustomImage source={{ uri: item?.thumbnailUrl }} style={styles.PlayerThumbnailAll}/>
        </CustomImageBackground>
        <CustomView style={styles.VideoTextContainer}>
          <CustomFastText numberOfLines={2} style={styles.ResultCardTitle}>{item?.name}</CustomFastText>
        </CustomView>
      </CustomTouchableOpacity>
      :
      selectedFilter === 'Players'
        ?
        <CustomTouchableOpacity style={styles.PlayerCardContainer} onPress={onPress}>
          <CustomView style={styles.PlayerThumbnailContainer}>
            <CustomImage style={styles.InnerPlayerThumbnail} source={{ uri: item?.thumbnailUrl }} />
          </CustomView>
          <CustomView style={styles.PlayerNameContainer}>
            <CustomFastText numberOfLines={1} style={styles.CardTitle}>{item?.name}</CustomFastText>
          </CustomView>
        </CustomTouchableOpacity>
        : null
  )
})