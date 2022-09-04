import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, InteractionManager, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText, Filter, GenericErrorLottie, LoadProgress } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { Icon, useTheme } from '@theme'

import { FILTER_TYPE, filters, GAME_TYPES } from '../../constants'

import UpArrow from '../../assets/up-arrow.svg'
import DownArrow from '../../assets/down-arrow.svg'

import { makeStyles } from './tournaments.styles'

const screenId = 'HandHistory.Tournament'
const ITEM_HEIGHT = 127

const TournamentListItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const { rank, buyIn, internalRef, startGameTime, tournamentName, winLoss, setSelectedInternalRef } = props
  const SVG = +winLoss > 0 ? UpArrow : DownArrow

  const onPress = () => {
    setSelectedInternalRef(internalRef)
    navigation.navigate('DrawerHandHistorySession')
  }

  return (
    <CardView style={styles.ItemContainer} isTouchable={true} onPress={onPress}>
      <View style={styles.ItemHeader}>
        <CustomText numberOfLines={1} style={styles.HeaderLeftText}>{tournamentName}</CustomText>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <CustomText style={styles.HeaderRightText}>{formatDate(startGameTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
        </View>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomImage style={styles.CashImage} source={images['image_cash']}/>
            <CustomText style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)}</CustomText>
          </View>
          <CustomText style={styles.CardInfoDescText}>Total Buy-in</CustomText>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <CustomText style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</CustomText>
            <SVG/>
          </View>
          <CustomText style={styles.CardInfoDescText}>Winnings</CustomText>
        </View>
        <View style={styles.TextInfoWrapper}>
          <CustomText style={[styles.CardInfoText, styles.IconTextRightMargin]}>{rank}</CustomText>
          <CustomText style={styles.CardInfoDescText}>Rank</CustomText>
        </View>
        <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />
      </View>
    </CardView>
  )
}

export const TournamentHandHistory = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isPullToRefresh, setIsPullToRefresh] = useState(false)
  const isFocused = useIsFocused()
  const store = useStores()
  const navigation = useNavigation()
  const {
    tournamentGameTableHistoryList,
    isTableHistoryLoading,
    totalRecords,
    gameType,
    isTableHistoryAppending,
    selectedFilter,
  } = store.GamingHistoryStore

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        await store.GamingHistoryStore.setFilter(screenId, FILTER_TYPE.TODAY, GAME_TYPES.TOURNAMENT)
      })()
    })
    return () => {
      store.GamingHistoryStore.resetOffset(GAME_TYPES.TOURNAMENT)
      task.cancel()
    }
  }, [isDark])

  useEffect(() => {
    if (isFocused) {
      store.GamingHistoryStore.setGameType(GAME_TYPES.TOURNAMENT)
    }
  }, [isFocused])

  useEffect(() => {
    if (isPullToRefresh) {
      setIsPullToRefresh(isTableHistoryLoading[GAME_TYPES.TOURNAMENT])
    }
  }, [isTableHistoryLoading[GAME_TYPES.TOURNAMENT]])

  const renderItem = useCallback(({ item }) => {
    return <TournamentListItem {...item} setSelectedInternalRef={store.GamingHistoryStore.setSelectedInternalRef}/>
  }, [])

  const onEndReached = () => {
    if (gameType === GAME_TYPES.TOURNAMENT && totalRecords[GAME_TYPES.TOURNAMENT] > tournamentGameTableHistoryList.length) {
      store.GamingHistoryStore.increaseOffset(GAME_TYPES.TOURNAMENT)
      store.GamingHistoryStore.getTableHistory(screenId, GAME_TYPES.TOURNAMENT)
    }
    return false
  }

  const onPullToRefresh = () => {
    setIsPullToRefresh(true)
    store.GamingHistoryStore.resetOffset(GAME_TYPES.TOURNAMENT)
    store.GamingHistoryStore.getTableHistory(screenId, GAME_TYPES.TOURNAMENT)
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`emptyStateMessages.noHandHistoryDrawerAvailableText`)}
      actionText={translate(`emptyStateMessages.noHandHistoryDrawerActionText`)}
      onPress={() => { navigation.navigate('Home') }}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  return (
    <View style={styles.FullFlex}>

      <Filter filterList={filters} selectedFilter={selectedFilter[GAME_TYPES.TOURNAMENT]?.value} onChange={(value) => store.GamingHistoryStore.setFilter(screenId, value?.name || '')} />
      {(isTableHistoryLoading[GAME_TYPES.TOURNAMENT] && !isPullToRefresh) ? (
        <LoadProgress visible={true}/>
      ) : (
        <>
          <FlatList
            contentContainerStyle={styles.FlatListContainer}
            data={tournamentGameTableHistoryList}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${index}`}
            refreshing={isPullToRefresh}
            onRefresh={onPullToRefresh}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            getItemLayout={getItemLayout}
            ListEmptyComponent={listEmptyComponent}
            ListFooterComponent={
              isTableHistoryAppending[GAME_TYPES.TOURNAMENT]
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
