import React, { memo } from 'react'
import { ResultCardProps } from '../../poker-tv-discover-results.props'
import { useStores } from '@models'
import { StackActions, useNavigation } from '@react-navigation/native'
import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity, CustomView } from '@components'
import { styles } from './result-card.styles'
import { getImage } from '@assets'

export const ResultCardTags: React.FC<ResultCardProps> = memo((props) => {
  const { item } = props
  const navigation = useNavigation()
  const store = useStores()
  const onPress = (): void => {
    navigation.dispatch(StackActions.push('PokerTvSeriesGroup', {
      groupId: item?.id,
      from: store?.PokerTvStore.selectedTab,
      groupType: 'tag',
      title: item?.name
    }))
  }

  return (
    <CustomTouchableOpacity style={styles.VideoCardContainer} onPress={onPress}>
      <CustomImageBackground source={getImage('poker_tv_all_card_background')} style={styles.TagThumbnailContainer}>
        <CustomView style={styles.TagImageContainer}>
          <CustomImage  source={item?.thumbnailUrl ? { uri: item?.thumbnailUrl } : getImage('poker_tv_search_tag_image')} style={styles.TagImage} resizeMode='contain'/>
        </CustomView>
      </CustomImageBackground>
      <CustomView style={styles.VideoTextContainer}>
        <CustomFastText numberOfLines={2} style={styles.ResultCardTitle}>{item?.name}</CustomFastText>
      </CustomView>
    </CustomTouchableOpacity>
  )
})