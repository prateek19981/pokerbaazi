import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, InteractionManager, Text, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import moment from 'moment'

import { CardView, LoadProgress, CustomImage, GenericErrorLottie, Filter } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { GameVariants } from '@constants'

import UpArrow from '../../assets/up-arrow.svg'
import DownArrow from '../../assets/down-arrow.svg'
import Presets from '../../../home-cash-games/components/game-list-item/game-list-item.presets'
import { FILTER_TYPE, filters, GAME_TYPES } from '../../constants'

import { styles } from './cash-game.styles'

const ITEM_HEIGHT = 113

const screenId = 'HandHistory.CashGame'

const CashGameItem = (props) => {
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

  const onItemPress = () => {
    setSelectedInternalRef(internalRef)
    navigation.navigate('DrawerHandHistorySession')
  }

  const formatDate = (date) => {
    return moment(date).format("DD MMMM YYYY, h:mm A")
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
          <Text style={styles.HeaderRightText}>{formatDate(startGameTime)}</Text>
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
            <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)}</Text>
          </View>
          <Text style={styles.CardInfoDescText}>Total Buy-in</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</Text>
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
  const [isPullToRefresh, setIsPullToRefresh] = useState(false)
  const isFocused = useIsFocused()
  const store = useStores()
  const navigation = useNavigation()
  const {
    setGameType,
    getTableHistory,
    cashGameTableHistoryList,
    setSelectedInternalRef,
    isTableHistoryLoading,
    totalRecords,
    increaseOffset,
    resetOffset,
    gameType,
    isTableHistoryAppending,
    selectedFilter,
    setFilter
  } = store.GamingHistoryStore

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        await setFilter(screenId, FILTER_TYPE.TODAY, GAME_TYPES.CASH)
      })()
    })
    return () => {
      resetOffset(GAME_TYPES.CASH)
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
      increaseOffset(GAME_TYPES.CASH)
      getTableHistory(screenId, GAME_TYPES.CASH)
    }
  }

  const onPullToRefresh = () => {
    setIsPullToRefresh(true)
    resetOffset(GAME_TYPES.CASH)
    getTableHistory(screenId, GAME_TYPES.CASH)
  }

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
      {(isTableHistoryLoading[GAME_TYPES.CASH] && !isPullToRefresh) ? (
        <LoadProgress visible={true}/>
      ) : (
        <>
          <Filter filterList={filters} selectedFilter={selectedFilter[GAME_TYPES.CASH]?.value} onChange={(value) => setFilter(screenId, value.name)}/>
          <FlatList
            contentContainerStyle={styles.FlatListContainer}
            data={cashGameTableHistoryList}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${index}`}
            refreshing={isPullToRefresh}
            onRefresh={onPullToRefresh}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.1}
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
          />
        </>
      )}
    </View>
  )
})
