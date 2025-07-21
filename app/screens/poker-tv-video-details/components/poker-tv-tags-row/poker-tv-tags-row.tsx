import React, {  } from 'react'
import { observer } from 'mobx-react-lite'
import { StackActions, useNavigation } from '@react-navigation/core'
import { styles } from './poker-tv-tags-row.styles'
import { CustomText, CustomScrollView, CustomTouchableOpacity } from '@components'

import { TagsRowProps } from '../../poker-tv-video-details.props'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

export const TagsRow: React.FC<TagsRowProps> = observer((props) => {
  const { tagsData = [], sectionTitleToUse, subSeriesIdToUse, title, selectedTab } = props
  const navigation = useNavigation()
  const store = useStores()

  if (!tagsData.length || !tagsData[0]?.name) {
    return <></>
  }
  return (
    <CustomScrollView
      style={styles.TagsScrollContainer}
      contentContainerStyle={styles.TagsContentContainer}
      horizontal
      showsHorizontalScrollIndicator={false}
      bounces={false}
    >
      {tagsData.map((item, index) => {
        const onPress = (): void => {
          trackEventCleverTap(TRACK_EVENTS.HASHTAGS_CLICKED, store?.AuthStore, {
            series_name: sectionTitleToUse,
            sub_series_id: subSeriesIdToUse,
            screen_name: 'PokerTvVideoDetails',
            video_name: title,
            hash_tag: item?.name
          })

          item?.id && navigation.dispatch(StackActions.push('PokerTvSeriesGroup', {
            groupId: item?.id,
            from: selectedTab,
            groupType: 'tag',
            title: item?.name
          }))
        }
        return (
          <CustomTouchableOpacity key={`${item?.id}-${index}`} style={styles.SingleTagContainer} onPress={onPress}>
            <CustomText style={styles.Tag}>{item?.name}</CustomText>
          </CustomTouchableOpacity>
        )
      })}
    </CustomScrollView>
  )
})
