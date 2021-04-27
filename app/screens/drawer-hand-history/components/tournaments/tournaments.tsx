import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, InteractionManager, Text, View } from 'react-native'
import { styles } from './tournaments.styles'
import { CardView, GenericErrorLottie, LoadProgress, useToaster, Filter } from '@components'
import { colors, Icon } from '@theme'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { FILTER_TYPE, filters, GAME_TYPES } from '../../constants'
import { convertNumberToCommasKLC, images } from '@utils'
import UpArrow from '../../assets/up-arrow.svg'
import DownArrow from '../../assets/down-arrow.svg'
import { observer } from 'mobx-react-lite'
import moment from 'moment'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { translate } from '@translate'

const Cash = images['image_cash']
const noResultsImage = images['image_no_results']
const ScreenID = 'HandHistory.Tournament'
const ITEM_HEIGHT = 127

interface TournamentHandHistoryProps {}

const arrow = <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

export const TournamentHandHistory = observer((props: TournamentHandHistoryProps) => {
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

  useToaster(ScreenID, rootStore.GamingHistoryStore)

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

  const renderItem = useCallback(({ item, index }) => {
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
      lottieSource={noResultsImage}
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
            contentContainerStyle={styles.FlatListConatiner}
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
  const { rank, buyIn, internalRef, minigamesTypeId, startGameTime, tournamentName, winLoss, setSelectedInternalRef } = props
  const SVG = +winLoss > 0 ? UpArrow : DownArrow

  const onPress = () => {
    setSelectedInternalRef(internalRef)
    navigation.navigate('DrawerHandHistorySession')
  }

  const formatDate = (date) => {
    return moment(date).format("DD MMMM YYYY, h:mm A")
  }

  return (
    <CardView style={styles.ItemConatiner} isTouchable={true} onPress={onPress}>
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
