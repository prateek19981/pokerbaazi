import React, { useCallback, useEffect } from 'react'
import { ActivityIndicator, FlatList, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, GenericErrorLottie, LoadProgress, OverlapCardHolder, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { GameVariants, GameVariantColorPresets } from '@constants'

import UpArrow from './assets/up-arrow.svg'
import DownArrow from './assets/down-arrow.svg'

import { makeStyles } from './drawer-hand-history-session.styles'

const ITEM_HEIGHT = 127

const OFFSET_KEY = 'session'

const HandItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const navigation = useNavigation()
  const { handId, startDateTime, playerCards, tableCards, tableRitCards, winLoss, setSelectedHandIndex, index } = props
  const { handsHistory:{blinds} } = store.GamingHistoryStore
  const [smallBlind, bigBlind] = (blinds || '').toString().split("/")

  const SVG = winLoss > 0 ? UpArrow : DownArrow
  const isOverlappedCard = tableRitCards && tableRitCards.length > 0

  const onPress = () => {
    setSelectedHandIndex(index)
    navigation.navigate('DrawerHandHistoryItemModal')
  }

  return (
    <CardView style={styles.ItemContainer} isTouchable={true} onPress={onPress}>
      <View style={styles.ItemHeader}>
        <Text style={styles.ItemLeftText}>Hand ID: <Text style={styles.HandIdText}>{handId}</Text></Text>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.black00} />
          <Text style={styles.ItemRightText}>{formatDate(startDateTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</Text>
        </View>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.TextInfoWrapper}>
          <OverlapCardHolder cards={[playerCards]} style={isOverlappedCard && styles.OverlappedCard}/>
          <Text style={styles.CardInfoDescText}>My Cards</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <OverlapCardHolder cards={[tableCards, tableRitCards]}/>
          <Text style={styles.CardInfoDescText}>Board Cards</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={[styles.RowCenter, styles.RightAlign, { height: 37 + (isOverlappedCard ? 24 : 0) }]}>
            <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</Text>
            <Text style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(winLoss, bigBlind, false, true)})</Text>
            <SVG/>
          </View>
          <Text style={styles.CardInfoDescText}>Profit/Loss</Text>
        </View>
      </View>
    </CardView>
  )
}

export const DrawerHandHistorySession = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { handsHistory, isHandHistoryLoading, gameType, isHandSessionHistoryAppending } = store.GamingHistoryStore
  const { blinds, buyIn, miniGamesTypeId, startDateTime, tournamentName, winLoss, hands, rank, totalRecords } = handsHistory
  const [sb, bb] = (blinds || '').toString().split("/")

  useEffect(() => {
    store.GamingHistoryStore.getHandHistory()
    return () => { store.GamingHistoryStore.resetOffset(OFFSET_KEY) }
  }, [])

  const isTournament = gameType === 'tournament'

  const renderItem = useCallback(({ item, index }) => {
    return <HandItem {...item} index={index} bigBlind={bb} setSelectedHandIndex={store.GamingHistoryStore.setSelectedHandIndex}/>
  }, [])

  const SVG = +winLoss > 0 ? UpArrow : DownArrow
  const stakes = convertNumberToCommasKLC(blinds.toString().split("/")[0], true) + "/" + convertNumberToCommasKLC(blinds.toString().split("/")[1], true)

  const onEndReached = () => {
    if (totalRecords > hands.length) {
      store.GamingHistoryStore.increaseOffset(OFFSET_KEY)
      store.GamingHistoryStore.getHandHistory()
    }
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Hand History Session'}/>
      {isHandHistoryLoading ? (
        <LoadProgress visible={true}/>
      ) : !startDateTime ? (
          <GenericErrorLottie
            detail={'Oops! We are facing some issues while fetching the data. Please try again later'}
            actionText={'Go Back'}
            onPress={() => { navigation.goBack() }}
            lottieSource={images['image_no_results']}
            isLottie={false}
            isImage={true}
          />
      )
        : (
        <>
          <View style={styles.HeaderContainer}>
            <View style={styles.ItemHeader}>
              {isTournament ? (
                <Text style={styles.TournamentNameText}>{tournamentName}</Text>
              ) : (
                <Text style={[styles.HeaderLeftText, GameVariantColorPresets[miniGamesTypeId]]}>{GameVariants[miniGamesTypeId]?.toUpperCase()}</Text>
              )}
              <Text style={styles.HeaderRightText}>{formatDate(startDateTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</Text>
            </View>
            {isTournament ? (
              <View style={styles.ItemBody}>
                <View style={styles.TextInfoWrapper}>
                  <View style={styles.RowCenter}>
                    <CustomImage style={styles.Cash} source={images['image_cash']}/>
                    <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)}</Text>
                    <Text style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(buyIn, bb, false, true)})</Text>
                  </View>
                  <Text style={styles.CardInfoDescText}>Total Buy-in</Text>
                </View>
                <View style={styles.TextInfoWrapper}>
                  <View style={[styles.RowCenter, styles.RightAlign]}>
                    <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</Text>
                    <SVG/>
                  </View>
                  <Text style={styles.CardInfoDescText}>Winnings</Text>
                </View>
                <View style={styles.TextInfoWrapper}>
                  <View style={styles.RowCenter}>
                    <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{rank}</Text>
                  </View>
                  <Text style={styles.CardInfoDescText}>Rank</Text>
                </View>
              </View>
            ) : (
              <View style={styles.ItemBody}>
                <View style={styles.TextInfoWrapper}>
                  <View style={styles.RowCenter}>
                    <CustomImage style={styles.Coin} source={images['image_coin']}/>
                    <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{stakes}</Text>
                  </View>
                  <Text style={styles.CardInfoDescText}>Blinds</Text>
                </View>
                <View style={styles.TextInfoWrapper}>
                  <View style={styles.RowCenter}>
                    <CustomImage style={styles.Cash} source={images['image_cash']}/>
                    <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)}</Text>
                    <Text style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(buyIn, bb, false, true)})</Text>
                  </View>
                  <Text style={styles.CardInfoDescText}>Total Buy-in</Text>
                </View>
                <View style={styles.TextInfoWrapper}>
                  <View style={[styles.RowCenter, styles.RightAlign]}>
                    <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</Text>
                    <Text style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(winLoss, bb, false, true)})</Text>
                    <SVG/>
                  </View>
                  <Text style={styles.CardInfoDescText}>Profit/Loss</Text>
                </View>
              </View>
            )}
          </View>
          <FlatList
            contentContainerStyle={styles.FlatListContainer}
            data={hands}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${index}`}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.2}
            getItemLayout={getItemLayout}
            ListFooterComponent={
              isHandSessionHistoryAppending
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
