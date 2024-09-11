import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, FlatList, View } from 'react-native'

import {
  CustomFastText,
  CustomImage,
  CustomShadowedView,
  CustomTouchableOpacity,
  GenericErrorLottie,
  Icon,
  LoadProgress,
  OFPHandHistoryCard,
  ScreenHeader
} from '@components'
import { OFCGameVariantColorPresets, OFPGameType, SNACKBAR_STATUS, ToasterPriority } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { formatDate, images, TRACK_EVENTS, trackCustomEventFirebase, DATE_FORMAT } from '@utils'

import { makeStyles } from './ofp-drawer-hand-history-session.styles'
import Clipboard from '@react-native-clipboard/clipboard'
import { SnackbarData } from '../../models/toaster'
import { getOFPCardImage } from '../poker-tables/poker-table-view-ofc/modals/modal-hand-history-ofc/components'
import { getImage } from '@assets'

const ITEM_HEIGHT = 308

const TOASTER_DATA: SnackbarData = {
  status: SNACKBAR_STATUS.SUCCESS,
  error: 'Hand ID Copied'
}

const TOASTER_OPTIONS: SnackbarOptions = {
  translate: false,
  priority: ToasterPriority.HIGH
}

const HandItem = ({ data, onItemPress }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { handId, dateTime, profitLoss, discardCards = [], bottomHand = [], middleHand = [], topHand = [] } = data

  const isWinning = profitLoss > 0

  const copyHandID = useRef(() => {
    Clipboard.setString(handId.toString())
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
          {dateTime
            ? (
              <View style={styles.TimeContainer}>
                <CustomFastText style={styles.ItemRightText}>{`${formatDate(dateTime, DATE_FORMAT.DD_MMM_H_MM_A)}`}</CustomFastText>
              </View>
            )
            : null}
        </View>
        <View style={styles.DividerContainer}>
          <View style={styles.DashedDivider} />
        </View>
        <View style={styles.ItemBody}>
          <View>
            <View style={styles.LeftHandHistoryItemContainer}>
              {bottomHand.map((card, index) => (
                <CustomImage key={index} source={getOFPCardImage(card)} style={[styles.Card, styles.BottomHand]} />
              ))}
              {middleHand.map((card, index) => (
                <CustomImage key={index} source={getOFPCardImage(card)} style={[styles.Card, styles.MiddleHand]} />
              ))}
              {topHand.map((card, index) => (
                <CustomImage key={index} source={getOFPCardImage(card)} style={[styles.Card, styles.TopHand]} />
              ))}
            </View>
            <CustomFastText style={styles.CardInfoDescText}>My Cards</CustomFastText>
          </View>
          <View>
            <View style={styles.DiscardCardsContainer}>
              {discardCards.map((card, index) => (
                <CustomImage key={index} source={getOFPCardImage(card)} style={styles.DiscardCard} />
              ))}
            </View>
            <CustomFastText style={styles.DiscardCardText}>Discarded</CustomFastText>
          </View>
        </View>
        <View style={styles.DividerContainer}>
          <View style={styles.DashedDivider} />
        </View>
        <View style={styles.Row}>
          <View style={[styles.ProfitLossIconPadding, isWinning ? styles.ProfitAmountColor : styles.LossAmountColor]}>
            <Icon
              name={isWinning ? 'profit' : 'loss'}
              color={isWinning ? colors.palette.green04A : colors.palette.redA00}
              style={styles.DataItemIcon}
            />
          </View>
          <View>
            <CustomFastText style={[styles.DataItemValue, { color: isWinning ? colors.palette.green04A : colors.palette.redA00 }]}>
              {isWinning ? '+' + profitLoss : profitLoss}
            </CustomFastText>
            <CustomFastText style={styles.DataItemLabel}>Profit/Loss</CustomFastText>
          </View>
        </View>
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}

interface OFPDrawerHandHistorySessionProps {
  route: {
    params: {
      item: any
    }
  }
}

export const OFPDrawerHandHistorySession = observer((props: OFPDrawerHandHistorySessionProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setLoading] = useState(true)
  const [isLoadingMore, setLoadingMore] = useState(false)

  const { internalRefNo, gameType } = props?.route?.params?.item || {}

  const { sessionData } = store.GamingHistoryStore
  const { pointValue, totalBuyIn, totalPlayedHands, dateTime, hands } = sessionData[internalRefNo] || {}

  const onHandItemPress = (handData: any, index: number) => {
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_SESSION_HAND_CLICKED, store.AuthStore, {
      point_value: pointValue,
      total_buyin: totalBuyIn,
      game_type: gameType,
      hand_id: handData.handId
    })
    navigation.navigate('OFPDrawerHandHistoryItemModal', { pointValue, internalRefNo, sessionHandId: handData.handId, sessionDateTime: dateTime, playGroupId: handData.playGroupId })
  }

  const onEndReached = async () => {
    if (hands.length && totalPlayedHands > hands.length) {
      setLoadingMore(true)
      await store.GamingHistoryStore.getOFPHandSession(gameType, internalRefNo, true)
      setLoadingMore(false)
    }
  }

  useEffect(() => {
    (async () => {
      setLoading(true)
      await store.GamingHistoryStore.getOFPHandSession(gameType, internalRefNo)
      setLoading(false)
    })()
  }, [internalRefNo])

  const renderItem = useCallback(
    ({ item, index }) => (
      <View style={styles.ListItemContainer}>
        {item.isFantasy
          ? (
            <View style={styles.FantasyBadgeContainer}>
              <CustomImage source={getImage('image_fantasy_badge_hand_history')} style={styles.FantasyBadge} />
            </View>
          )
          : null}
        <HandItem data={item} onItemPress={() => onHandItemPress(item, index)} />
      </View>
    ),
    [hands]
  )

  const getItemLayout = useRef((data, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })).current

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Hand History Session'} />
      {dateTime
        ? (
          <>
            <OFPHandHistoryCard {...sessionData[internalRefNo]} customStyle={styles.BorderRadius}>
              <View style={styles.HeaderIconContainer}>
                <CustomFastText style={[styles.GameTypeTag, OFCGameVariantColorPresets[OFPGameType[gameType]]]}>
                  {gameType.toUpperCase()}
                </CustomFastText>
              </View>
            </OFPHandHistoryCard>

            <FlatList
              contentContainerStyle={styles.FlatListContainer}
              data={hands}
              renderItem={renderItem}
              keyExtractor={(item, index) => `${index}`}
              onEndReached={onEndReached}
              onEndReachedThreshold={0.2}
              showsVerticalScrollIndicator={false}
              getItemLayout={getItemLayout}
              ListFooterComponent={
                isLoadingMore ? <ActivityIndicator style={styles.ActivityIndicator} color={colors.palette.blue04} size="large" /> : null
              }
            />
          </>
        )
        : !isLoading
          ? (
            <GenericErrorLottie
              detail={'Oops! We are facing some issues while fetching the data. Please try again later'}
              actionText={'Go Back'}
              onPress={navigation.goBack}
              lottieSource={images.image_no_results}
              isLottie={false}
              isImage={true}
            />
          )
          : null}
      {isLoading ? <LoadProgress visible={true} absoluteCenter={true} /> : null}
    </View>
  )
})
