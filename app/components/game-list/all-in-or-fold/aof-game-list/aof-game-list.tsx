import React, { memo, useCallback } from 'react'
import { View } from 'react-native'

import { AnimatedList, CustomShimmerPlaceholder, GenericErrorLottie, LoadProgress, TinyCarousel } from '@components'
import { images, countOccurrences } from '@utils'
import { translate } from '@translate'

import { AofGameListItem } from '../aof-game-list-item/aof-game-list-item'
import { styles } from './aof-game-list.styles'
import { GAME_LIST_TYPE } from '@constants'

const ITEM_HEIGHT = 125

export interface AofGameListProps {
  isLoading: boolean
  isRefreshing: boolean
  list
  onRefresh
  onItemPress
  onItemLongPress
  showEmptyFooter: boolean
  flatListStyle?,
  keyExtractor?
  openTablesConfigIds?
  banners?: any
}

const GameListComponent: React.FunctionComponent<AofGameListProps> = (props) => {
  const { isLoading, list = [], onRefresh, onItemPress, onItemLongPress, isRefreshing, showEmptyFooter, flatListStyle, openTablesConfigIds, banners } = props

  const renderListItem = useCallback(
    ({ item }) => {
      return <AofGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onItemLongPress} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
    },
    [onItemPress, openTablesConfigIds.length],
  )

  return (
    <View style={styles.Container}>
      {
        (isLoading || isRefreshing) ? (
          <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
        ) : (
        <AnimatedList
          isEmptyList={!list.length}
          shouldAnimate={!isLoading && !isRefreshing}
          itemHeight={ITEM_HEIGHT}
          layoutMargin={12}
          contentContainerStyle={[styles.FlatList, flatListStyle]}
          data={list}
          bounces={true}
          overScrollMode={'always'}
          scrollPosition={null}
          scrollEnabled={!(isRefreshing || isLoading)}
          renderItem={renderListItem}
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          ListEmptyComponent={
            <GenericErrorLottie
              style={styles.ErrorLottie}
              title={translate(`emptyStateMessages.noAllinFoldAvailableHeading`)}
              detail={translate(`emptyStateMessages.noAllinFoldAvailableText`)}
              lottieSource={images['image_no_results']}
              isLottie={false}
              isImage={true}
            />
          }
          scrollEventThrottle={16}
          ListHeaderComponent={
            banners
              ? <TinyCarousel
                  tournamentBanners={banners}
                  from={GAME_LIST_TYPE.All_IN_OR_FOLD}
                  showHowToPlay={false}
                  showLb={false}
                />
              : null
          }
          ListFooterComponent={showEmptyFooter ? <View style={styles.FlatListFooter}/> : null}
        />
        )
      }
    </View>
  )
}

export const AofGameList = memo(GameListComponent)
