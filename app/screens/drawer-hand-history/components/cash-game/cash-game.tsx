import React, { useCallback, useEffect, useState } from 'react'
import { InteractionManager, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText, Filter, LoadProgress } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { GameVariants, GameVariantColorPresets } from '@constants'

import UpArrow from '../../assets/up-arrow.svg'
import DownArrow from '../../assets/down-arrow.svg'
import { FILTER_TYPE, filters, GAME_TYPES } from '../../constants'

import { makeStyles } from './cash-game.styles'
import { CustomFlashList } from '../../../../components/custom-flash-list'

const screenId = 'HandHistory.CashGame'

const CashGameItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()
  const { blinds, buyIn, miniGamesTypeId, startGameTime, winLoss, internalRef, setSelectedInternalRef, gameName } = props
  const isZoomGame = gameName === 'zoom'
  const SVG = +winLoss > 0 ? UpArrow : DownArrow
  let stakes = 'NA'
  if (blinds) {
    const [smallBlind, bigBlind] = (blinds || '').toString().split("/")
    stakes = convertNumberToCommasKLC(smallBlind, true, false, false, false) +
      "/" + convertNumberToCommasKLC(bigBlind, true, false, false, false)
  }
  const [_, bb] = (blinds || '').split("/")

  const onItemPress = () => {
    setSelectedInternalRef(internalRef)
    navigation.navigate('DrawerHandHistorySession')
  }

  return (
    <CardView isTouchable={true} style={styles.ItemContainer} onPress={onItemPress}>
      <View style={styles.ItemHeader}>
        <View style={styles.HeaderIconView}>
        <CustomText style={[styles.HeaderLeftText, GameVariantColorPresets[miniGamesTypeId]]}>{miniGamesTypeId ? GameVariants[miniGamesTypeId].toUpperCase() : 'NA'}</CustomText>
          {isZoomGame && <CustomImage source={images['image_zoom_play']} style={styles.ZoomImage} />}
        </View>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <CustomText style={styles.HeaderRightText}>{formatDate(startGameTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
        </View>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.BlindsTextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomImage style={styles.CoinImage} source={images['image_coin']}/>
            <CustomText style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{stakes || 'NA'}</CustomText>
          </View>
          <CustomText style={styles.CardInfoDescText}>Blinds</CustomText>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomImage style={styles.CashImage} source={images['image_cash']}/>
            <CustomText style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)} </CustomText>
            <CustomText style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(buyIn, bb, false, true)})</CustomText>
          </View>
          <CustomText style={styles.CardInfoDescText}>Total Buy-in</CustomText>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomText style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</CustomText>
            <CustomText style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(winLoss, bb, false, true)})</CustomText>
            <SVG/>
          </View>
          <CustomText style={styles.CardInfoDescText}>Profit/Loss</CustomText>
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
  const {
    setGameType,
    cashGameTableHistoryList,
    setSelectedInternalRef,
    isTableHistoryLoading,
    totalRecords,
    gameType,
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
        </>
      )}
    </View>
  )
})
