import React, { JSX, memo, useCallback, useMemo } from 'react'
import { FadeInDown } from 'react-native-reanimated'

import { CustomPlotlineWidget, OpenFacePracticeList, ReanimatedFlatList } from '@components'
import { countOccurrences, Device, images, insertPlotlineWidgets } from '@utils'
import { GAME_LIST_TYPE, LOBBY_ID, PLOTLINE_WIDGET_TYPE } from '@constants'
import { translate } from '@translate'
import { useStores } from '@models'
import { config } from '@config'

import { GenericErrorLottie } from '../../../generic-error-lottie/generic-error-lottie'
import { LoadProgress } from '../../../load-progress/load-progress'
import { HowToPlayTile } from '../../../how-to-play-tile-view/how-to-play-tile-view'

import { CashGameListItem } from '../cash-game-list-item/cash-game-list-item'
import { CashGameListItemFree } from '../cash-game-list-item-free/cash-game-list-item-free'
import { CustomShimmerPlaceholder } from '../../../custom-shimmer-placeholder'
import { TinyCarouselReanimated } from '../../../carousel-reanimated'
import { AofGameListItem } from '../../all-in-or-fold'
import { CashGameListCompact } from '../cash-game-list-compact/cash-game-list-compact'

import { CARD_HEIGHT_WITH_FOOTER } from '../cash-game-list-item/cash-game-list-item.styles'
import { styles } from './cash-game-list.styles'

export interface GameListProps {
  isLoading: boolean
  isRefreshing: boolean
  list: CashGameGroupType[]
  onRefresh: FunctionType
  onItemPress: FunctionType
  onLongPress: FunctionType
  showEmptyFooter: boolean
  gameListType: GAME_LIST_TYPE
  keyExtractor?: FunctionType
  openTablesConfigIds: string[]
  banners?: DeeplinkNavigationDataType[]
  funBanners?: DeeplinkNavigationDataType[]
  estimatedItemSize?: number
}

const EmptyComponent = (): JSX.Element => (
  <GenericErrorLottie
    detail={translate('emptyStateMessages.noGamesAvailable')}
    lottieSource={images.image_no_results}
    isLottie={false}
    isImage={true}
  />
)

const keyExtractor = (item: { itemType: string; gameId: number; bigBlind: number; lobbyId: LOBBY_ID; coinTypeId: COIN_TYPE; newGameEngine: boolean }, index: number): string =>
  item.itemType === 'FUN_FORMATS'
    ? 'FUN_FORMATS'
    : `cash-item-${item.gameId}-${item.bigBlind}-${item.lobbyId}-${item.coinTypeId}-${item.newGameEngine ? 'NGE' : 'OGE'}-${index}`

const Loader = (): JSX.Element => (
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
  const { isLoading, list = [], onRefresh, onItemPress, onLongPress, isRefreshing, gameListType, openTablesConfigIds, banners = CARD_HEIGHT_WITH_FOOTER } = props
  const store = useStores()
  const { plotlineWidgetConfig } = store.AppStaticConfigStore.plotlineConfig
  const { cashGameListWidgets = [], practiceGameListWidgets = [], aofListWidgets = [], bombPotListWidgets = [] } = plotlineWidgetConfig || {}

  const data = useMemo(() => {
    const mergedData: CashGameGroupType[] = [...list]

    let plotlineCashListWidgets: number[]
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
      case GAME_LIST_TYPE.BOMB_POT:
        plotlineCashListWidgets = bombPotListWidgets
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

    if (item.itemType === PLOTLINE_WIDGET_TYPE) {
      return <CustomPlotlineWidget testID={item.testID}/>
    }

    if (item.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
      return <AofGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onLongPress} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
    }
    if (Device.isFull) {
      return <CashGameListItem item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onLongPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0} showFlashFooter={true}/>
    } else {
      return <CashGameListItemFree item={item} isPlaceholder={!!item.isPlaceholder} onPress={onItemPress} onLongPress={onLongPress} gameListType={gameListType} activeTableCount={openTablesConfigIds ? countOccurrences(openTablesConfigIds, item.configId) : 0}/>
    }
  }, [openTablesConfigIds?.length])

  const HeaderComponent = useMemo(() => (
    <>
      {banners ? <TinyCarouselReanimated items={banners} from={GAME_LIST_TYPE.CASH_GAME} showHowToPlay={true} showLb={gameListType === GAME_LIST_TYPE.CASH_GAME} /> : null}
      <CashGameListCompact onPress={onItemPress} onLongPress={onLongPress} gameListType={gameListType} />
    </>
  ), [banners])

  const FooterComponent = useMemo(() => (
    <OpenFacePracticeList listType={gameListType}/>
  ), [])

  return (
    <>
      {
        (isLoading && !isRefreshing)
          ? <Loader />
          : (
            <ReanimatedFlatList
              data={data}
              renderItem={renderItem}
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              keyExtractor={keyExtractor}
              ListEmptyComponent={EmptyComponent}
              ListHeaderComponent={HeaderComponent as JSX.Element}
              ListFooterComponent={Device.isFull ? FooterComponent : <HowToPlayTile containerStyle={styles.FreeHowToPlayPoker} source={'FREE_APP_GAME_LIST'}/> as JSX.Element}
              scrollEventThrottle={16}
              contentContainerStyle={styles.FlatList}
              showsVerticalScrollIndicator={false}
              entering={FadeInDown}
            />
          )
      }
    </>
  )
}

export const CashGameList = memo(GameListComponent)
