import React, { memo, useCallback, useMemo } from 'react'
import { CustomPlotlineWidget } from '@components'

import { GenericErrorLottie } from '../../../generic-error-lottie/generic-error-lottie'
import { LoadProgress } from '../../../load-progress/load-progress'
import { HowToPlayTile } from '../../../how-to-play-tile-view/how-to-play-tile-view'
import { countOccurrences, Device, images, insertPlotlineWidgets } from '@utils'
import { translate } from '@translate'

import { CashGameListItem } from '../cash-game-list-item/cash-game-list-item'
import { styles } from './cash-game-list.styles'
import { GAME_LIST_TYPE, LOBBY_ID, PLOTLINE_WIDGET_TYPE } from '@constants'
import { CashGameListItemFree } from '../cash-game-list-item-free/cash-game-list-item-free'
import { FlashGameListItem } from '../../flash'
import { config } from '@config'
import { CustomShimmerPlaceholder } from '../../../custom-shimmer-placeholder'
import { TinyCarouselReanimated } from '../../../carousel-reanimated'
import { AofGameListItem } from '../../all-in-or-fold'
import { CashGameListCompact } from '../cash-game-list-compact/cash-game-list-compact'
import { GameListFunFormats } from '../../game-list-fun-formats'
import { CARD_HEIGHT_WITH_FOOTER } from '../cash-game-list-item/cash-game-list-item.styles'
import { FlatList } from 'react-native'
import { useStores } from '@models'

export interface GameListProps {
  isLoading: boolean
  isRefreshing: boolean
  list: any
  onRefresh: any
  onItemPress: any
  onLongPress: any
  showEmptyFooter: boolean
  gameListType?: GAME_LIST_TYPE
  keyExtractor?: any
  openTablesConfigIds?: any
  banners?: any
  funBanners?: any
  estimatedItemSize?: number
}

const EmptyComponent = () => (
  <GenericErrorLottie
    detail={translate(`emptyStateMessages.noGamesAvailable`)}
    lottieSource={images['image_no_results']}
    isLottie={false}
    isImage={true}
  />
)

const keyExtractor = (item: { itemType: string; gameId: any; bigBlind: any; lobbyId: any; coinTypeId: any; newGameEngine: any }, index) =>
  item.itemType === 'FUN_FORMATS'
    ? `FUN_FORMATS`
    : `cash-item-${item.gameId}-${item.bigBlind}-${item.lobbyId}-${item.coinTypeId}-${item.newGameEngine ? 'NGE' : 'OGE'}-${index}`

const Loader = () => (
  config.ENABLE_SHIMMER_PLACEHOLDER
    ? <CustomShimmerPlaceholder
        count={7}
        style={styles.ShimmerPlaceholder}
        containerStyle={styles.ShimmerPlaceholderContainer}
        incrementalDelay={0}
        duration={1500}
      />
    : <LoadProgress visible={true} />
)

const GameListComponent: React.FunctionComponent<GameListProps> = (props) => {
  const { isLoading, list = [], onRefresh, onItemPress, onLongPress, isRefreshing, gameListType, openTablesConfigIds, banners, funBanners, estimatedItemSize = CARD_HEIGHT_WITH_FOOTER } = props
  const store = useStores()
  const { plotlineWidgetConfig = {} } = store.AppStaticConfigStore.plotlineConfig
  const {
    cashGameListWidgets = [],
    practiceGameListWidgets = [],
    aofListWidgets = []
  } = plotlineWidgetConfig

  const data = useMemo(() => {
    const mergedData = [...list]
    mergedData.splice(3, 0, { lobbyId: 'FUN_FORMATS' })

    let plotlineCashListWidgets = []
    switch (gameListType) {
      case GAME_LIST_TYPE.CASH_GAME:
        plotlineCashListWidgets = cashGameListWidgets
        break
      case GAME_LIST_TYPE.PRACTICE_GAME:
        plotlineCashListWidgets = practiceGameListWidgets
        break
      case GAME_LIST_TYPE.All_IN_OR_FOLD:
        plotlineCashListWidgets = aofListWidgets
        break
      default:
        plotlineCashListWidgets = []
        break
    }
    if (plotlineCashListWidgets.length && mergedData?.length) {
      return insertPlotlineWidgets(mergedData, plotlineCashListWidgets, gameListType)
    }
    return mergedData
  }, [list])

  const renderItem = useCallback(({ item }) => {

    if (item.lobbyId === 'FUN_FORMATS') {
      return <GameListFunFormats funBanners={funBanners} />
    }

    if (item.itemType === PLOTLINE_WIDGET_TYPE) {
      return <CustomPlotlineWidget testID={item.testID}/>
    }

    if (item.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
      return <AofGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onLongPress} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
    }
    if (item.lobbyId === LOBBY_ID.ZOOM_GAME) {
      return <FlashGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onLongPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
    }
    if (Device.isFull) {
      return <CashGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onLongPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0} />
    } else {
      return <CashGameListItemFree item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onLongPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
    }
  }, [openTablesConfigIds.length])

  const HeaderComponent = useMemo(() => {
    return (
      <>
        {banners ? <TinyCarouselReanimated items={banners} from={GAME_LIST_TYPE.CASH_GAME} showHowToPlay={true} showLb={gameListType === GAME_LIST_TYPE.CASH_GAME} /> : null}
        <CashGameListCompact onPress={onItemPress} onLongPress={onLongPress} gameListType={gameListType} />
      </>
    )
  }, [banners])

  return (
    <>
      {
        (isLoading && !isRefreshing)
          ? <Loader />
          : <FlatList
              data={data}
              // estimatedItemSize={estimatedItemSize}
              renderItem={renderItem}
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              keyExtractor={keyExtractor}
              ListEmptyComponent={EmptyComponent}
              ListHeaderComponent={HeaderComponent as any}
              ListFooterComponent={Device.isFull ? null : <HowToPlayTile containerStyle={styles.FreeHowToPlayPoker} source={'FREE_APP_GAME_LIST'}/> as any}
              scrollEventThrottle={16}
              contentContainerStyle={styles.FlatList}
              showsVerticalScrollIndicator={false}
              // getItemType={(item) => item.lobbyId}
            />
      }
    </>
  )
}

export const CashGameList = memo(GameListComponent)
