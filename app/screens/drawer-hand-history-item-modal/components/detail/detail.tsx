import React, { useCallback } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

import { CardView, CustomFastText, CustomImageBackground, CustomText, CustomTouchableOpacity, CustomView, OverlapCardHolder } from '@components'
import { convertNumberToCommasKLC, Device, trackCustomEventFirebase, TRACK_EVENTS, images, addCommasToNumber } from '@utils'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'

import { makeStyles } from './detail.styles'
import { PokerGameUtils } from '../../../poker-tables/poker-table-main/utils'

const actionThemeColor = (action) => {
  switch (action) {
    case 'CALL': return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'RAISE': return { backgroundColor: colors.palette.orange15, color: colors.palette.white }
    case 'FOLD': return { backgroundColor: colors.palette.green36, color: colors.palette.black21 }
    case 'ALLIN': return { backgroundColor: colors.palette.redA8, color: colors.palette.white }
    case 'CHECK': return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'SB': return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'BB': return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'STRADDLE': return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    default: return { backgroundColor: colors.palette.grey777, color: colors.palette.white }
  }
}

const DetailRow = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { action, bet, position, username, userId, bigBlind } = props
  const { backgroundColor, color } = actionThemeColor(action)

  const handlePress = () => {
    if (Device.isFull) {
      navigation.navigate('DrawerMyCareer', { userId, userName: username })
    } else {
      store.AppBannersStore.showBanner(true)
    }
  }

  return (
    <View style={styles.DetailRowContainer}>
      <View style={styles.ActionTextContainer}>
        <CustomText style={styles.ActionText}>{position}</CustomText>
      </View>
      <CustomTouchableOpacity disabled={!(userId && username)} onPress={handlePress} style={styles.UsernameContainer}>
        <CustomText style={styles.UsernameText} numberOfLines={1}>{username}</CustomText>
      </CustomTouchableOpacity>
      <View style={[styles.UserActionTextContainer, { backgroundColor }]}>
        <CustomText style={[styles.UserActionText, { color }]}>{action}</CustomText>
      </View>
      {bet && Number(bet) > 0 ? <CustomText style={styles.ChipText}>
        {convertNumberToCommasKLC(bet, true)} {bigBlind ? `(${PokerGameUtils.getFormattedGameBalance(bet, bigBlind, true)})` : ''}
      </CustomText> : null}
    </View>
  )
}

const DetailItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { type, tableCards, usersAction, bigBlind, summaryData = null, splashDetails, store } = props
  return (
    <CardView style={styles.CardContainer}>
      <View style={styles.ItemHeaderContainer}>
        <CustomText style={styles.ItemHeaderText}>{type}</CustomText>
        <OverlapCardHolder cards={[tableCards || []]}/>
        {splashDetails?.splashAmount ? <CustomFastText style={styles.SplashText}>{`${splashDetails?.megaSplashDropped ? `Mega ` : ``}Splash`}: <CustomFastText style={styles.SplashTextAmount}>
          {addCommasToNumber(splashDetails?.splashAmount)}
        </CustomFastText></CustomFastText> : null}
      </View>
      <View style={styles.ItemBodyContainer}>
        {(usersAction || []).map((item, index) => <DetailRow key={index} {...item} bigBlind={bigBlind}/>)}
      </View>
          {summaryData && summaryData.length > 0 && summaryData.map(playerDetail => {
            const { amountWon, evUsed, potAmount, equityPercentage, userId, username } = playerDetail
            const isSelf = username === store.AuthStore.userNickname
            if (!evUsed) {
              return null
            }
            return <CustomImageBackground source={isDark ? images['image_drawer_ev_line_bg_dark'] : images['image_drawer_ev_line_bg']} key={userId} style={styles.EVContainer} >
            <View style={styles.EVUserRow}>
              <CustomText numberOfLines={1} style={isSelf ? styles.ItemSelfText : styles.ItemText}>{username}</CustomText>
              <CustomText style={styles.EVPointText}>
                {convertNumberToCommasKLC(amountWon, true, false, parseFloat(amountWon) >= 100)} ({PokerGameUtils.getFormattedGameBalance(amountWon, bigBlind || props.bigBlind, true)})
              </CustomText>
            </View>
            <View style={styles.EVStatsRow}>
              <CustomText style={styles.EVStatsText}>Pot: </CustomText>
              <CustomText style={styles.EVStatsBoldText}>{potAmount}</CustomText>
              <CustomText style={styles.EVStatsDivider}>     </CustomText>
              <CustomText style={styles.EVStatsText}>Equity: </CustomText>
              <CustomText style={styles.EVStatsBoldText}>{equityPercentage}%</CustomText>
            </View>
          </CustomImageBackground>
          })
        }
    </CardView>
  )
}

interface DetailProps {
  sessionData: any
  handData: any
  miniGamesTypeId: any
  tableId: any
}

export const Detail = observer((props:DetailProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { handData, sessionData, miniGamesTypeId, tableId } = props
  const { bigBlind, handId, megaSplashDropped, splashAmount } = handData
  const splashDetails = { megaSplashDropped, splashAmount }

  const { flop, preFlop, river, turn } = store.GamingHistoryStore.handsData[handId]?.detailList || {}
  const summaryData = store.GamingHistoryStore.handsData[handId]?.summaryList || []
  const { evRoundName = null } = summaryData.length > 0 && summaryData[0]

  useFocusEffect(useCallback(() => {
    trackCustomEventFirebase(TRACK_EVENTS.HAND_SESSION_TABS_CLICKED, store.AuthStore, {
      big_blind: bigBlind,
      list_type: sessionData.gameName || 'tournament',
      game_type: miniGamesTypeId,
      table_id: tableId,
      hand_id: handData.handId,
      tab: 'Details'
    })
  }, []))

  return (
    <ScrollView style={styles.FullFlex}>
      {preFlop?.usersAction && <DetailItem type={'PRE FLOP'} {...preFlop} splashDetails={splashDetails} bigBlind={bigBlind} summaryData={evRoundName === 'PREFLOP' ? summaryData : null} store={store} />}
      {flop?.usersAction && <DetailItem type={'FLOP'} {...flop} bigBlind={bigBlind} summaryData={evRoundName === 'FLOP' ? summaryData : null} store={store} />}
      {turn?.usersAction && <DetailItem type={'TURN'} {...turn} bigBlind={bigBlind} summaryData={evRoundName === 'TURN' ? summaryData : null} store={store} />}
      {river?.usersAction && <DetailItem type={'RIVER'} {...river} bigBlind={bigBlind} summaryData={evRoundName === 'RIVER' ? summaryData : null} store={store} />}
    </ScrollView>
  )
})
