import React, { useCallback, useRef } from 'react'
import { CustomFlatList, CustomText, CustomView } from '@components'
import { styles } from './poker-tv-more-videos.styles'
import { PokerTvHorizontalVideo } from '../../../poker-tv-home/components/poker-tv-horizontal-video'
import { FlatList } from 'react-native'

export interface PokerTvMediaHorizontalListProps {
  title: string
  videos: ObjectType []
  onPressItem: (videoItem: ObjectType) => void
}

export const PokerTvMoreVideos: React.FunctionComponent<PokerTvMediaHorizontalListProps> = ({ title, videos, onPressItem = () => {} }) => {
  const keyExtractor = (item) => `poker-tv-video-item-${item?.id}`
  const scrollRef = useRef< FlatList|null >(null)

  const renderItem = useCallback(
    ({ item }) => {
      const onOverlayPress = (): void => {
        onPressItem(item)
        scrollRef.current?.scrollToIndex?.({ index: 0,  viewOffset: 16 })
      }
      return (
        <PokerTvHorizontalVideo
          item={item}
          showProgress= {true}
          progress={0}
          onOverlayPress={onOverlayPress}
        />
      )
    },
    [videos]
  )

  if (!videos?.length) {
    return null
  }
  return (
    <CustomView style={ styles.MediaContainerWithoutBackground } >
      <CustomView style={styles.TitleContainer}>
        <CustomText style={styles.Title}>{title}</CustomText>
      </CustomView>
      <CustomView style={styles.MediaContainer}>
        <CustomFlatList
          ref={scrollRef}
          keyExtractor={keyExtractor}
          data={videos}
          renderItem={renderItem}
          contentContainerStyle={styles.ListContentContainerVideo}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          removeClippedSubviews={true}
          maxToRenderPerBatch={3}
        />
      </CustomView>
    </CustomView>
  )
}
