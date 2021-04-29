import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, InteractionManager, Text, View } from 'react-native'
import { convertNumberToCommasKLC, images } from '@utils'
import { CardView, LoadProgress, useToaster, CustomImage, GenericErrorLottie, Filter } from '@components'
import { styles } from './cash-game.styles'
import { colors, Icon } from '@theme'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { FILTER_TYPE, filters, GAME_TYPES } from '../../constants'
import { props } from 'ramda'
import UpArrow from '../../assets/up-arrow.svg'
import DownArrow from '../../assets/down-arrow.svg'
import { observer } from 'mobx-react-lite'
import moment from 'moment'
import Presets from '../../../home-cash-games/components/game-list-item/game-list-item.presets'
import { translate } from '../../../../i18n'

const Cash = images['image_cash']
const Coin = images['image_coin']
const noResultsImage = images['image_no_results']
const ITEM_HEIGHT = 113

const ScreenID = 'HandHistory.CashGame'

interface CashGameHandHistoryProps {}

const arrow = <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

export const CashGameHandHistory = observer((props: CashGameHandHistoryProps) => {
  const [isPullToRefresh, setIsPullToRefresh] = useState(false)
  const isFocused = useIsFocused()
  const rootStore = useStores()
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
  } = rootStore.GamingHistoryStore

  useToaster(ScreenID, rootStore.GamingHistoryStore)
  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        await setFilter(ScreenID, FILTER_TYPE.TODAY, GAME_TYPES.CASH)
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

  const renderItem = useCallback(({ item, index }) => {
    return <CashGameItem {...item} setSelectedInternalRef={setSelectedInternalRef}/>
  }, [])

  const onEndReached = () => {
    if (gameType === GAME_TYPES.CASH && totalRecords[GAME_TYPES.CASH] > cashGameTableHistoryList.length) {
      increaseOffset(GAME_TYPES.CASH)
      getTableHistory(ScreenID, GAME_TYPES.CASH)
    }
  }

  const onPullToRefresh = () => {
    setIsPullToRefresh(true)
    resetOffset(GAME_TYPES.CASH)
    getTableHistory(ScreenID, GAME_TYPES.CASH)
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`emptyStateMessages.noHandHistoryDrawerAvailableText`)}
      actionText={translate(`emptyStateMessages.noHandHistoryDrawerActionText`)}
      onPress={() => { navigation.goBack() }}
      lottieSource={noResultsImage}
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
          <Filter filterList={filters} selectedFilter={selectedFilter[GAME_TYPES.CASH]?.value} onChange={(value) => setFilter(ScreenID, value.name)}/>
          <FlatList
            contentContainerStyle={styles.FlatListConatiner}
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

const CashGameItem = (props) => {
  const navigation = useNavigation()
  const { blinds, buyIn, gameType, minigamesTypeId, startGameTime, winLoss, internalRef, setSelectedInternalRef } = props
  const SVG = +winLoss > 0 ? UpArrow : DownArrow
  let stakes = 'NA'
  if (blinds) {
    stakes = convertNumberToCommasKLC((blinds || '').toString().split("/")[0], true) + "/" + convertNumberToCommasKLC((blinds || '').toString().split("/")[1], true)
  }

  const onItemPress = () => {
    setSelectedInternalRef(internalRef)
    navigation.navigate('DrawerHandHistorySession')
  }

  const formatDate = (date) => {
    return moment(date).format("DD MMMM YYYY, h:mm A")
  }

  return (
    <CardView isTouchable={true} style={styles.ItemConatiner} onPress={onItemPress}>
      <View style={styles.ItemHeader}>
        <Text style={[styles.HeaderLeftText, Presets[minigamesTypeId]]}>{minigamesTypeId ? translate(`gameVariants.variant-${minigamesTypeId}`).toUpperCase() : 'NA'}</Text>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <Text style={styles.HeaderRightText}>{formatDate(startGameTime)}</Text>
        </View>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomImage style={styles.CoinImage} source={Coin}/>
            <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{stakes || 'NA'}</Text>
          </View>
          <Text style={styles.CardInfoDescText}>Blinds</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomImage style={styles.CashImage} source={Cash}/>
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
        {arrow}
      </View>
    </CardView>
  )
}
