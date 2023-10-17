import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, FlatList, TouchableOpacity, View } from 'react-native'

import {
  CardView,
  CustomImage, CustomShadowedView,
  CustomText,
  CustomTouchableOpacity,
  GenericErrorLottie,
  Icon,
  LoadProgress,
  OverlapCardHolder,
  ScreenHeader,
} from '@components'
import { GameVariantColorPresets, GameVariants } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'

import { makeStyles } from './drawer-hand-history-session.styles'

const ITEM_HEIGHT = 127
const HIT_SLOP = { top: 20, right: 20, bottom: 20, left: 20 }

const covertToBB = (value, bb) => {
  return convertNumberToCommasKLC((value / bb) || 0, false, true, false) + 'BB'
}

const HandItem = ({ data, onItemPress, onHandPlayPress, showHandPlayIcon }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { handId, startDateTime, playerCards, tableCards, tableRitCards, winLoss, bigBlind, evUsed = false } = data

  const isWinning = winLoss > 0
  const isOverlappedCard = tableRitCards && tableRitCards.length > 0

  return (
    <CustomShadowedView>
      <CustomTouchableOpacity style={styles.ItemContainer} onPress={onItemPress}>
        <View style={styles.ItemHeader}>
          <View style={styles.ItemHandIdContainer}>
            {showHandPlayIcon && <TouchableOpacity hitSlop={HIT_SLOP} style={styles.HandPlayButton} onPress={onHandPlayPress}>
              <Icon name="media-play" size={8} color={colors.palette.white} />
            </TouchableOpacity>}
            <CustomText style={styles.ItemLeftText}>
              Hand ID: <CustomText style={styles.HandIdText}>{handId}</CustomText>
            </CustomText>
          </View>
          <View style={styles.TimeContainer}>
            {evUsed && <View style={styles.EVBadge}>
            <CustomText style={styles.EVUsed}>EV Used</CustomText>
          </View>}<Icon size={14} name={'watch'} color={colors.palette.black00} style={styles.Icon} />
            <CustomText style={styles.ItemRightText}>{formatDate(startDateTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
          </View>
        </View>
        <View style={styles.ItemBody}>
          <View>
            <OverlapCardHolder cards={[playerCards]} style={isOverlappedCard && styles.OverlappedCard} />
            <CustomText style={styles.CardInfoDescText}>My Cards</CustomText>
          </View>
          <View>
            <OverlapCardHolder cards={[tableCards, tableRitCards]} />
            <CustomText style={styles.CardInfoDescText}>Board Cards</CustomText>
          </View>
          <View>
            <View style={[styles.RowCenter, styles.RightAlign, { height: 37 + (isOverlappedCard ? 24 : 0) }]}>
              <CustomText style={[styles.AmountInfoText, styles.IconTextRightMargin, !isWinning && styles.LossText]}>{convertNumberToCommasKLC(winLoss, true)}</CustomText>
              <CustomText style={[styles.BbAmountInfoText, !isWinning && styles.LossText]}>{bigBlind ? `(${covertToBB(winLoss, bigBlind)})` : ''}</CustomText>
              <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green04A : colors.palette.redA00} style={styles.Icon}/>
            </View>
            <CustomText style={styles.CardInfoDescText}>Profit/Loss</CustomText>
          </View>
        </View>
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}

interface DrawerHandHistorySessionProps {
  route: {
    params: {
      item: any
    }
  }
}
export const DrawerHandHistorySession = observer((props: DrawerHandHistorySessionProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setLoading] = useState(true)
  const [isLoadingMore, setLoadingMore] = useState(false)

  const { internalRef, gameType } = props?.route?.params?.item || {}

  const { sessionData } = store.GamingHistoryStore
  const { buyIn, miniGamesTypeId, startDateTime, tournamentName, winLoss, hands, rank, smallBlind, bigBlind, totalRecords, tableId } = sessionData[internalRef] || {}

  const onHandItemPress = (handData: any, index: number) => {
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_SESSION_HAND_CLICKED, store.AuthStore, {
      big_blind: bigBlind,
      list_type: gameType,
      game_type: miniGamesTypeId,
      table_id: tableId,
      hand_id: handData.handId
    })
    navigation.navigate('DrawerHandHistoryItemModal', { handData, internalRef, hands, index, tableId, miniGamesTypeId })
  }

  const onHandPlayPress = (index: any) => {
    const gameName = store.GamingHistoryStore.sessionData?.[internalRef]?.gameName ?? 'tournament'
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_HAND_SESSION_REPLAYER_CLICKED, store.AuthStore, {
      big_blind: bigBlind,
      list_type: gameType,
      game_type: miniGamesTypeId,
      table_id: tableId,
      hand_id: hands[index].handId
    })
    navigation.navigate('PokerTableReplayer', { index, handHistoryList: hands, isAPIHandHistory: true, tableId, gameName, miniGamesTypeId })
  }

  const stakes = convertNumberToCommasKLC(smallBlind, true) + '/' + convertNumberToCommasKLC(bigBlind, true)

  const onEndReached = async () => {
    if (hands.length && totalRecords > hands.length) {
      setLoadingMore(true)
      await store.GamingHistoryStore.getHandHistory(gameType, internalRef, true)
      setLoadingMore(false)
    }
  }

  useEffect(() => {
    (async () => {
      setLoading(true)
      await store.GamingHistoryStore.getHandHistory(gameType, internalRef)
      setLoading(false)
    })()
  }, [internalRef])

  const getItemLayout = useRef((data, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })).current

  const showHandPlayIcon =
    store.AppStaticConfigStore?.handReplayerConfig?.enabledForAPI

  const renderItem = useCallback(({ item, index }) => (
    <HandItem data={item} showHandPlayIcon={showHandPlayIcon} onItemPress={() => onHandItemPress(item, index)} onHandPlayPress={() => onHandPlayPress(index)} />
  ), [hands, showHandPlayIcon])

  const headerItems = tournamentName
    ? [
        {
          key: 'totalBuyIn',
          label: 'Total Buy-in',
          value: convertNumberToCommasKLC(buyIn, true),
          subValue: '',
          imageSrc: images.image_games_chip,
          style: { flex: 1, alignItems: 'flex-start' },
        },
        {
          key: 'winnings',
          label: 'Winnings',
          value: convertNumberToCommasKLC(winLoss, true),
          icon: +winLoss > 0 ? 'profit' : 'loss',
          iconColor: +winLoss > 0 ? colors.palette.green04A : colors.palette.redA00,
          subValue: '',
          imageSrc: null,
          style: { flex: 1, alignItems: 'center' },
        },
        {
          key: 'rank',
          label: 'Rank',
          value: rank,
          subValue: '',
          imageSrc: null,
          style: { flex: 1, alignItems: 'flex-end' },
        },
      ]
    : [
        {
          key: 'blinds',
          label: 'Blinds',
          value: stakes,
          subValue: '',
          imageSrc: images.image_games_chip,
          style: { flex: 0.5, alignItems: 'flex-start' },
        },
        {
          key: 'totalBuyIn',
          label: 'Total Buy-in',
          value: convertNumberToCommasKLC(buyIn, true),
          subValue: bigBlind ? `(${covertToBB(buyIn, bigBlind)})` : '',
          imageSrc: images.image_games_tournament_entry,
          style: { flex: 1, alignItems: 'center' },
        },
        {
          key: 'profitLoss',
          label: 'Profit/Loss',
          value: convertNumberToCommasKLC(winLoss, true),
          icon: +winLoss > 0 ? 'profit' : 'loss',
          iconColor: +winLoss > 0 ? colors.palette.green04A : colors.palette.redA00,
          subValue: bigBlind ? `(${covertToBB(winLoss, bigBlind)})` : '',
          imageSrc: images.image_games_tournament_entry,
          style: { flex: 1, alignItems: 'flex-end' },
        },
      ]

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Hand History Session'} />
      {startDateTime ? (
        <>
          <View style={styles.HeaderContainer}>
            <View style={styles.ItemHeader}>
              {tournamentName ? (
                <CustomText style={styles.TournamentNameText}>{tournamentName}</CustomText>
              ) : (
                <CustomText style={[styles.HeaderLeftText, GameVariantColorPresets[miniGamesTypeId]]}>
                  {GameVariants[miniGamesTypeId]}
                </CustomText>
              )}
              <CustomText style={styles.HeaderRightText}>
                {formatDate(startDateTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}
              </CustomText>
            </View>
            <View style={styles.ItemBody}>
              {headerItems.map((item) => {
                return (
                  <View key={item.key} style={item.style}>
                    <View style={styles.RowCenter}>
                      {item.imageSrc ? <CustomImage style={styles.Coin} source={item.imageSrc} /> : null}
                      <CustomText style={styles.CardInfoText}>{item.value}</CustomText>
                      {item.subValue ? <CustomText style={styles.BbInfoText}>{item.subValue}</CustomText> : null}
                      {item.icon ? <Icon name={item.icon} color={item.iconColor} style={styles.Icon}/> : null}
                    </View>
                    <CustomText style={styles.CardInfoDescText}>{item.label}</CustomText>
                  </View>
                )
              })}
            </View>
          </View>
          <FlatList
            contentContainerStyle={styles.FlatListContainer}
            data={hands}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${index}`}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.2}
            getItemLayout={getItemLayout}
            ListFooterComponent={isLoadingMore ? (<ActivityIndicator style={styles.ActivityIndicator} color={colors.palette.blue04} size="large" />) : null}
          />
        </>
      ) : !isLoading ? (
        <GenericErrorLottie
          detail={'Oops! We are facing some issues while fetching the data. Please try again later'}
          actionText={'Go Back'}
          onPress={navigation.goBack}
          lottieSource={images['image_no_results']}
          isLottie={false}
          isImage={true}
        />
      ) : null}
      {isLoading ? <LoadProgress visible={true} absoluteCenter={true} /> : null}
    </View>
  )
})
