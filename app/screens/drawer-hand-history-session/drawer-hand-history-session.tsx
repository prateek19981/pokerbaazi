import React, { useCallback, useEffect } from 'react'
import { ActivityIndicator, FlatList, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText, GenericErrorLottie, LoadProgress, OverlapCardHolder, ScreenHeader } from '@components'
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
  const { handsHistory: { blinds } } = store.GamingHistoryStore
  const [_, bigBlind] = (blinds || '').toString().split("/")

  const SVG = winLoss > 0 ? UpArrow : DownArrow
  const isOverlappedCard = tableRitCards && tableRitCards.length > 0

  const onPress = () => {
    setSelectedHandIndex(index)
    navigation.navigate('DrawerHandHistoryItemModal')
  }

  return (
    <CardView style={styles.ItemContainer} isTouchable={true} onPress={onPress}>
      <View style={styles.ItemHeader}>
        <CustomText style={styles.ItemLeftText}>Hand ID: <CustomText style={styles.HandIdText}>{handId}</CustomText></CustomText>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.black00} />
          <CustomText style={styles.ItemRightText}>{formatDate(startDateTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
        </View>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.TextInfoWrapper}>
          <OverlapCardHolder cards={[playerCards]} style={isOverlappedCard && styles.OverlappedCard}/>
          <CustomText style={styles.CardInfoDescText}>My Cards</CustomText>
        </View>
        <View style={styles.TextInfoWrapper}>
          <OverlapCardHolder cards={[tableCards, tableRitCards]}/>
          <CustomText style={styles.CardInfoDescText}>Board Cards</CustomText>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={[styles.RowCenter, styles.RightAlign, { height: 37 + (isOverlappedCard ? 24 : 0) }]}>
            <CustomText style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</CustomText>
            <CustomText style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(winLoss, bigBlind, false, true)})</CustomText>
            <SVG/>
          </View>
          <CustomText style={styles.CardInfoDescText}>Profit/Loss</CustomText>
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
  const [_, bb] = (blinds || '').toString().split("/")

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
                <CustomText style={styles.TournamentNameText}>{tournamentName}</CustomText>
              ) : (
                <CustomText style={[styles.HeaderLeftText, GameVariantColorPresets[miniGamesTypeId]]}>{GameVariants[miniGamesTypeId]?.toUpperCase()}</CustomText>
              )}
              <CustomText style={styles.HeaderRightText}>{formatDate(startDateTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
            </View>
            {isTournament ? (
              <View style={styles.ItemBody}>
                <View style={styles.TextInfoWrapper}>
                  <View style={styles.RowCenter}>
                    <CustomImage style={styles.Cash} source={images['image_cash']}/>
                    <CustomText style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)}</CustomText>
                    <CustomText style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(buyIn, bb, false, true)})</CustomText>
                  </View>
                  <CustomText style={styles.CardInfoDescText}>Total Buy-in</CustomText>
                </View>
                <View style={styles.TextInfoWrapper}>
                  <View style={[styles.RowCenter, styles.RightAlign]}>
                    <CustomText style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</CustomText>
                    <SVG/>
                  </View>
                  <CustomText style={styles.CardInfoDescText}>Winnings</CustomText>
                </View>
                <View style={styles.TextInfoWrapper}>
                  <View style={styles.RowCenter}>
                    <CustomText style={[styles.CardInfoText, styles.IconTextRightMargin]}>{rank}</CustomText>
                  </View>
                  <CustomText style={styles.CardInfoDescText}>Rank</CustomText>
                </View>
              </View>
            ) : (
              <View style={styles.ItemBody}>
                <View style={styles.TextInfoWrapper}>
                  <View style={styles.RowCenter}>
                    <CustomImage style={styles.Coin} source={images['image_coin']}/>
                    <CustomText style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{stakes}</CustomText>
                  </View>
                  <CustomText style={styles.CardInfoDescText}>Blinds</CustomText>
                </View>
                <View style={styles.TextInfoWrapper}>
                  <View style={styles.RowCenter}>
                    <CustomImage style={styles.Cash} source={images['image_cash']}/>
                    <CustomText style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)}</CustomText>
                    <CustomText style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(buyIn, bb, false, true)})</CustomText>
                  </View>
                  <CustomText style={styles.CardInfoDescText}>Total Buy-in</CustomText>
                </View>
                <View style={styles.TextInfoWrapper}>
                  <View style={[styles.RowCenter, styles.RightAlign]}>
                    <CustomText style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</CustomText>
                    <CustomText style={styles.BbInfoText}>({store.PokerTables.getFormattedBalance(winLoss, bb, false, true)})</CustomText>
                    <SVG/>
                  </View>
                  <CustomText style={styles.CardInfoDescText}>Profit/Loss</CustomText>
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
