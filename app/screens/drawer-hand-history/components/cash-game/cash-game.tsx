import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, Dimensions, FlatList, InteractionManager, Text, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, Filter, GenericErrorLottie, LayoutProvider, LoadProgress, RecyclerView } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, Device, formatDate, images } from '@utils'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { GameVariants } from '@constants'

import UpArrow from '../../assets/up-arrow.svg'
import DownArrow from '../../assets/down-arrow.svg'
import Presets from '../../../../components/game-list/cash-games/cash-game-list-item/cash-game-list-item.presets'
import { FILTER_TYPE, filters, GAME_TYPES } from '../../constants'

import { makeStyles } from './cash-game.styles'
import { CustomFlashList } from '../../../../components/custom-flash-list'

const ITEM_HEIGHT = 113

const screenId = 'HandHistory.CashGame'

const CashGameItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()
  const { blinds, buyIn, miniGamesTypeId, startGameTime, winLoss, internalRef, setSelectedInternalRef, gameName, setGameType } = props
  const isZoomGame = gameName === 'zoom'
  const SVG = +winLoss > 0 ? UpArrow : DownArrow
  let stakes = 'NA'
  if (blinds) {
    const [smallBlind, bigBlind] = (blinds || '').toString().split("/")
    stakes = convertNumberToCommasKLC(smallBlind, true, false, false, false) +
      "/" + convertNumberToCommasKLC(bigBlind, true, false, false, false)
  }
  const [smallBlind, bigBlind] = blinds?.toString().split("/");

  const onItemPress = () => {
    setSelectedInternalRef(internalRef)
    navigation.navigate('DrawerHandHistorySession')
  }

  return (
    <CardView isTouchable={true} style={styles.ItemContainer} onPress={onItemPress}>
      <View style={styles.ItemHeader}>
        <View style={styles.HeaderIconView}>
        <Text style={[styles.HeaderLeftText, Presets[miniGamesTypeId]]}>{miniGamesTypeId ? GameVariants[miniGamesTypeId].toUpperCase() : 'NA'}</Text>
          {isZoomGame && <CustomImage source={images['image_zoom_play']} style={styles.ZoomImage} />}
        </View>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <Text style={styles.HeaderRightText}>{formatDate(startGameTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</Text>
        </View>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomImage style={styles.CoinImage} source={images['image_coin']}/>
            <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{stakes || 'NA'}</Text>
          </View>
          <Text style={styles.CardInfoDescText}>Blinds</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomImage style={styles.CashImage} source={images['image_cash']}/>
            <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)} ({store.PokerTables.getFormattedBalance(buyIn, bigBlind, false, true)})</Text>
          </View>
          <Text style={styles.CardInfoDescText}>Total Buy-in</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)} ({store.PokerTables.getFormattedBalance(winLoss, bigBlind, false, true)})</Text>
            <SVG/>
          </View>
          <Text style={styles.CardInfoDescText}>Profit/Loss</Text>
        </View>
        <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />
      </View>
    </CardView>
  )
}

export const CashGameHandHistory = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isPullToRefresh, setIsPullToRefresh] = useState(false)
  const isFocused = useIsFocused()
  const store = useStores()
  const navigation = useNavigation()
  const {
    setGameType,
    cashGameTableHistoryList,
    setSelectedInternalRef,
    isTableHistoryLoading,
    totalRecords,
    gameType,
    isTableHistoryAppending,
    selectedFilter,
  } = store.GamingHistoryStore

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        await store.GamingHistoryStore.setFilter(screenId, FILTER_TYPE.TODAY, GAME_TYPES.CASH)
      })()
    })
    return () => {
      store.GamingHistoryStore.resetOffset(GAME_TYPES.CASH)
      task.cancel()
    }
  }, [])

  useEffect(() => {
    if (isFocused) {
      setGameType(GAME_TYPES.CASH)
    }
  }, [isFocused])

  useEffect(() => {
    if (isPullToRefresh) {
      setIsPullToRefresh(isTableHistoryLoading[GAME_TYPES.CASH])
    }
  }, [isTableHistoryLoading[GAME_TYPES.CASH]])

  const renderItem = useCallback(({ item }) => {
    return <CashGameItem {...item} setSelectedInternalRef={setSelectedInternalRef} setGameType={setGameType}/>
  }, [])

  const onEndReached = () => {
    if (gameType === GAME_TYPES.CASH && totalRecords[GAME_TYPES.CASH] > cashGameTableHistoryList.length) {
      store.GamingHistoryStore.increaseOffset(GAME_TYPES.CASH)
      store.GamingHistoryStore.getTableHistory(screenId, GAME_TYPES.CASH)
    }
  }

  const onPullToRefresh = () => {
    setIsPullToRefresh(true)
    store.GamingHistoryStore.resetOffset(GAME_TYPES.CASH)
    store.GamingHistoryStore.getTableHistory(screenId, GAME_TYPES.CASH)
  }

  const layoutProvider = useMemo(
    () =>
      new LayoutProvider(
        index => {
          return 1
        },
        (type, dim) => {
          dim.width = Device.screenWidth
          dim.height = ITEM_HEIGHT
        }
      ),
    [cashGameTableHistoryList],
  )

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`emptyStateMessages.noHandHistoryDrawerAvailableText`)}
      actionText={translate(`emptyStateMessages.noHandHistoryDrawerActionText`)}
      onPress={() => { navigation.goBack() }}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  return (
    <View style={styles.FullFlex}>
      <Filter
        filterList={filters}
        selectedFilter={selectedFilter[GAME_TYPES.CASH]?.value}
        onChange={(value) => store.GamingHistoryStore.setFilter(screenId, value.name)}
      />
      {isTableHistoryLoading[GAME_TYPES.CASH] && !isPullToRefresh ? (
        <LoadProgress visible={true} />
      ) : (
        <>
          {/* <RecyclerView
            isLoading={isPullToRefresh}
            data={cashGameTableHistoryList}
            layoutProvider={layoutProvider}
            renderItem={renderItem}
            isRefreshing={isPullToRefresh}
            onRefresh={onPullToRefresh}
            onEndReached={onEndReached}
            emptyListTitle={translate(`emptyStateMessages.noHandHistoryDrawerAvailableText`)}
            emptyListMessage={translate(`emptyStateMessages.noHandHistoryDrawerAvailableText`)}
          /> */}
          <CustomFlashList
            isLoading={isPullToRefresh}
            data={cashGameTableHistoryList}
            renderItem={renderItem}
            isRefreshing={isPullToRefresh}
            onRefresh={onPullToRefresh}
            onEndReached={onEndReached}
            emptyListTitle={translate(`emptyStateMessages.noHandHistoryDrawerAvailableText`)}
            emptyListMessage={translate(`emptyStateMessages.noHandHistoryDrawerAvailableText`)}
          />
          {/* <FlatList
            contentContainerStyle={styles.FlatListContainer}
            data={cashGameTableHistoryList}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${index}`}
            refreshing={isPullToRefresh}
            onRefresh={onPullToRefresh}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            getItemLayout={getItemLayout}
            ListEmptyComponent={listEmptyComponent}
            ListFooterComponent={
              isTableHistoryAppending[GAME_TYPES.CASH]
                ? (
                  <ActivityIndicator
                    style={styles.ActivityIndicator}
                    hidesWhenStopped={true}
                    color={colors.palette.blue04}
                    size="large"
                  />)
                : null
            }
          /> */}
        </>
      )}
    </View>
  )
})
