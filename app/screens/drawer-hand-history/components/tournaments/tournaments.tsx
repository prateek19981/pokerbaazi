import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, InteractionManager, Text, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import moment from 'moment'

import { CardView, GenericErrorLottie, LoadProgress, Filter, CustomImage } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { colors, Icon } from '@theme'

import { FILTER_TYPE, filters, GAME_TYPES } from '../../constants'

import UpArrow from '../../assets/up-arrow.svg'
import DownArrow from '../../assets/down-arrow.svg'

import { styles } from './tournaments.styles'

const ScreenID = 'HandHistory.Tournament'
const ITEM_HEIGHT = 127

const arrow = <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

export const TournamentHandHistory = observer(() => {
  const [isPullToRefresh, setIsPullToRefresh] = useState(false)
  const isFocused = useIsFocused()
  const rootStore = useStores()
  const navigation = useNavigation()
  const {
    setGameType,
    getTableHistory,
    tournamentGameTableHistoryList,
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

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        await setFilter(ScreenID, FILTER_TYPE.TODAY, GAME_TYPES.TOURNAMENT)
      })()
    })
    return () => {
      resetOffset(GAME_TYPES.TOURNAMENT)
      task.cancel()
    }
  }, [])

  useEffect(() => {
    if (isFocused) {
      setGameType(GAME_TYPES.TOURNAMENT)
    }
  }, [isFocused])

  useEffect(() => {
    if (isPullToRefresh) {
      setIsPullToRefresh(isTableHistoryLoading[GAME_TYPES.TOURNAMENT])
    }
  }, [isTableHistoryLoading[GAME_TYPES.TOURNAMENT]])

  const renderItem = useCallback(({ item }) => {
    return <TournamentListItem {...item} setSelectedInternalRef={setSelectedInternalRef}/>
  }, [])

  const onEndReached = () => {
    if (gameType === GAME_TYPES.TOURNAMENT && totalRecords[GAME_TYPES.TOURNAMENT] > tournamentGameTableHistoryList.length) {
      increaseOffset(GAME_TYPES.TOURNAMENT)
      getTableHistory(ScreenID, GAME_TYPES.TOURNAMENT)
    }
    return false
  }

  const onPullToRefresh = () => {
    setIsPullToRefresh(true)
    resetOffset(GAME_TYPES.TOURNAMENT)
    getTableHistory(ScreenID, GAME_TYPES.TOURNAMENT)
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
      {(isTableHistoryLoading[GAME_TYPES.TOURNAMENT] && !isPullToRefresh) ? (
        <LoadProgress visible={true}/>
      ) : (
        <>
          <Filter filterList={filters} selectedFilter={selectedFilter[GAME_TYPES.TOURNAMENT]?.value} onChange={(value) => setFilter(ScreenID, value?.name || '')}/>
          <FlatList
            contentContainerStyle={styles.FlatListContainer}
            data={tournamentGameTableHistoryList}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${index}`}
            refreshing={isPullToRefresh}
            onRefresh={onPullToRefresh}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.1}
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

const TournamentListItem = (props) => {
  const navigation = useNavigation()
  const { rank, buyIn, internalRef, startGameTime, tournamentName, winLoss, setSelectedInternalRef } = props
  const SVG = +winLoss > 0 ? UpArrow : DownArrow

  const onPress = () => {
    setSelectedInternalRef(internalRef)
    navigation.navigate('DrawerHandHistorySession')
  }

  const formatDate = (date) => {
    return moment(date).format("DD MMMM YYYY, h:mm A")
  }

  return (
    <CardView style={styles.ItemContainer} isTouchable={true} onPress={onPress}>
      <View style={styles.ItemHeader}>
        <Text style={styles.HeaderLeftText}>{tournamentName}</Text>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <Text style={styles.HeaderRightText}>{formatDate(startGameTime)}</Text>
        </View>
      </View>
      <View style={styles.ItemBody}>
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
          <Text style={styles.CardInfoDescText}>Winnings</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{rank}</Text>
          <Text style={styles.CardInfoDescText}>Rank</Text>
        </View>
        {arrow}
      </View>
    </CardView>
  )
}
