import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, FlatList, View } from 'react-native'

import {
  CustomFastText,
  CustomImage,
  CustomShadowedView,
  CustomTouchableOpacity,
  CustomView,
  GenericErrorLottie,
  Icon,
  LoadProgress,
  OverlapCardHolder,
  ScreenHeader,
} from '@components'
import { GameVariantColorPresets, GameVariants, SNACKBAR_STATUS, ToasterPriority } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { addCommasToNumber, convertNumberToCommasKLC, DATE_FORMAT, formatDate, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'

import { makeStyles } from './drawer-hand-history-session.styles'
import Clipboard from '@react-native-clipboard/clipboard'
import { SnackbarData } from '../../models/toaster'
import { PokerGameUtils } from '../poker-tables/poker-table-main/utils'

const ITEM_HEIGHT = 127
const HIT_SLOP = { top: 20, right: 20, bottom: 20, left: 20 }

const convertToBB = (value, bb) => {
  return PokerGameUtils.getFormattedGameBalance(value, bb, true, Number(value) >= Number(bb))
}

const TOASTER_DATA: SnackbarData = {
  status: SNACKBAR_STATUS.SUCCESS,
  error: 'Hand ID Copied',
}

const TOASTER_OPTIONS: SnackbarOptions = {
  translate: false,
  priority: ToasterPriority.HIGH
}

const HandItem = ({ data, onItemPress, onHandPlayPress, showHandPlayIcon }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { handId, startDateTime, playerCards, tableCards, tableRitCards, winLoss, bigBlind, evUsed = false, splashAmount, splashDropped, megaSplashDropped } = data

  const isWinning = winLoss > 0
  const isOverlappedCard = tableRitCards && tableRitCards.length > 0

  const copyHandID = useRef(() => {
    Clipboard.setString(handId)
    store.ToasterStore.showSnackbar(TOASTER_DATA, TOASTER_OPTIONS)
  }).current

  return (
    <CustomShadowedView>
      <CustomTouchableOpacity style={styles.ItemContainer} onPress={onItemPress}>
        <View style={styles.ItemHeader}>
          <CustomTouchableOpacity style={styles.ItemHandIdContainer} onPress={copyHandID}>
            <CustomFastText style={styles.ItemLeftText}>
              Hand ID: <CustomFastText style={[styles.ItemLeftText, styles.HandIdText]}>{handId}</CustomFastText>
            </CustomFastText>
            <Icon name={'copy-icon'} size={12} color={colors.palette.gre7A7} style={styles.CopyIcon} />
          </CustomTouchableOpacity>
          <View style={styles.TimeContainer}>
            {evUsed && (
              <View style={styles.EVBadge}>
                <CustomFastText style={styles.EVUsed}>EV Used</CustomFastText>
              </View>
            )}
            <Icon size={12} name={'watch'} color={colors.palette.gre7A7} style={styles.IconWatch} />
            <CustomFastText style={styles.ItemRightText}>{`${formatDate(startDateTime, 'Do MMM')}, ${formatDate(startDateTime, 'h:mm A')}`}</CustomFastText>
          </View>
        </View>
        <View style={styles.ItemBody}>
          <View>
            <OverlapCardHolder cards={[playerCards]} style={isOverlappedCard && styles.OverlappedCard} />
            <CustomFastText style={styles.CardInfoDescText}>My Cards</CustomFastText>
          </View>
          <View>
            <OverlapCardHolder cards={[tableCards, tableRitCards]} />
            <CustomFastText style={styles.CardInfoDescText}>Board Cards</CustomFastText>
          </View>
          <View>
            <View style={[styles.RowCenter, styles.RightAlign, { height: 37 + (isOverlappedCard ? 24 : 0) }]}>
              <CustomFastText style={[styles.AmountInfoText, !isWinning && styles.LossText]}>
                {convertNumberToCommasKLC(winLoss, true)}
                <CustomFastText style={[styles.AmountInfoText, styles.BbAmountInfoText, !isWinning && styles.LossText]}>{bigBlind ? `(${convertToBB(winLoss, bigBlind)})` : ''}</CustomFastText>
              </CustomFastText>
              <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green04A : colors.palette.redA00} style={styles.Icon}/>
            </View>
            <CustomFastText style={styles.CardInfoDescText}>Profit/Loss</CustomFastText>
          </View>
        </View>
        <View style={styles.ItemFooter}>
          {splashAmount ? <CustomFastText style={styles.SplashText}>{`${megaSplashDropped ? `Mega ` : ``}Splash`}:
            {' '}<CustomFastText style={styles.SplashTextAmount}>
              {addCommasToNumber(splashAmount)}
            </CustomFastText>
          </CustomFastText> : <CustomView />}
          {splashAmount ? <CustomView style={styles.VerticalDivider} /> : null}
          {showHandPlayIcon
            ? (
              <CustomTouchableOpacity hitSlop={HIT_SLOP} style={styles.HandPlayButton} onPress={onHandPlayPress}>
                <Icon name="media-play" size={10} color={colors.palette.white} />
                <CustomFastText style={styles.ReplayText}>REPLAY HAND</CustomFastText>
              </CustomTouchableOpacity>
              )
            : <View />
          }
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
  const {
    buyIn, miniGamesTypeId, startDateTime, tournamentName, winLoss, hands, rank, smallBlind, bigBlind,
    totalRecords, tableId, tournamentId, gameVariant
  } = sessionData[internalRef] || {}

  const onHandItemPress = (handData: any, index: number) => {
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_SESSION_HAND_CLICKED, store.AuthStore, {
      big_blind: bigBlind,
      list_type: gameType,
      game_type: miniGamesTypeId,
      table_id: tableId,
      hand_id: handData.handId
    })
    navigation.navigate('DrawerHandHistoryItemModal', {
      handData, internalRef, hands, index, tableId, miniGamesTypeId, tournamentId, gameVariant
    })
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
          subValue: bigBlind ? `(${convertToBB(buyIn, bigBlind)})` : '',
          imageSrc: images.image_games_tournament_entry,
          style: { flex: 1, alignItems: 'center' },
        },
        {
          key: 'profitLoss',
          label: 'Profit/Loss',
          value: convertNumberToCommasKLC(winLoss, true),
          icon: +winLoss > 0 ? 'profit' : 'loss',
          iconColor: +winLoss > 0 ? colors.palette.green04A : colors.palette.redA00,
          subValue: bigBlind ? `(${convertToBB(winLoss, bigBlind)})` : '',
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
                <CustomFastText style={styles.TournamentNameText}>{tournamentName}</CustomFastText>
              ) : (
                <CustomFastText style={[styles.HeaderLeftText, GameVariantColorPresets[miniGamesTypeId]]}>
                  {GameVariants[miniGamesTypeId]}
                </CustomFastText>
              )}
              <CustomFastText style={styles.HeaderRightText}>
                {formatDate(startDateTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}
              </CustomFastText>
            </View>
            <View style={styles.ItemBody}>
              {headerItems.map((item) => {
                return (
                  <View key={item.key} style={item.style}>
                    <View style={styles.RowCenter}>
                      {item.imageSrc ? <CustomImage style={styles.Coin} source={item.imageSrc} /> : null}
                      <CustomFastText style={styles.CardInfoText}>{item.value}</CustomFastText>
                      {item.subValue ? <CustomFastText style={styles.BbInfoText}>{item.subValue}</CustomFastText> : null}
                      {item.icon ? <Icon name={item.icon} color={item.iconColor} style={styles.Icon}/> : null}
                    </View>
                    <CustomFastText style={styles.CardInfoDescText}>{item.label}</CustomFastText>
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
