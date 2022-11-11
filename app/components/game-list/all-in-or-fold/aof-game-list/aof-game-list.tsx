import React, { memo, useCallback, useMemo } from 'react'
import { View } from 'react-native'

import { CustomFlashList, CustomShimmerPlaceholder, GenericErrorLottie, TinyCarouselReanimated } from '@components'
import { countOccurrences, images } from '@utils'
import { translate } from '@translate'

import { AofGameListItem } from '../aof-game-list-item/aof-game-list-item'
import { styles } from './aof-game-list.styles'
import { GAME_LIST_TYPE } from '@constants'
import { AOF_SVG_HEIGHT } from '../aof-game-list-item/aof-game-list-item.styles'

export interface AofGameListProps {
  isLoading: boolean
  isRefreshing: boolean
  list
  onRefresh
  onItemPress
  onItemLongPress
  showEmptyFooter: boolean
  keyExtractor?
  openTablesConfigIds?
  banners?: any
}

const EmptyComponent = () => (
  <GenericErrorLottie
    detail={translate(`emptyStateMessages.noAllinFoldAvailableHeading`)}
    lottieSource={images['image_no_results']}
    isLottie={false}
    isImage={true}
  />
)

const FooterComponent = () => (
  <View style={styles.FlatListFooter} />
)

const GameListComponent: React.FunctionComponent<AofGameListProps> = (props) => {
  const { isLoading, list = [], onRefresh, onItemPress, onItemLongPress, isRefreshing, openTablesConfigIds, banners } = props

  const renderListItem = useCallback(
    ({ item }) => {
      return <AofGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onItemLongPress} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
    },
    [onItemPress, openTablesConfigIds.length],
  )

  const HeaderComponent = useMemo(() => (
    banners
      ? <TinyCarouselReanimated tournamentBanners={banners} from={GAME_LIST_TYPE.All_IN_OR_FOLD} showHowToPlay={true} showLb={false} />
      : null
  ), [])

  return (
    <View style={styles.Container}>
      {
        (isLoading && !isRefreshing) ? (
          <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
        ) : (
        <CustomFlashList
          estimatedItemSize={AOF_SVG_HEIGHT}
          contentContainerStyle={styles.FlatList}
          data={list}
          scrollEnabled={!(isRefreshing || isLoading)}
          renderItem={renderListItem}
          isRefreshing={isRefreshing}
          onRefresh={onRefresh}
          ListEmptyComponent={EmptyComponent}
          ListHeaderComponent={HeaderComponent as any}
          ListFooterComponent={FooterComponent}
        />
        )
      }
    </View>
  )
}

export const AofGameList = memo(GameListComponent)
