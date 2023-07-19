import React, { useCallback } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

import { CardView, CustomText, CustomTouchableOpacity, OverlapCardHolder } from '@components'
import { convertNumberToCommasKLC, Device, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'

import Chip from '../../assets/chip.svg'

import { makeStyles } from './detail.styles'

const actionThemeColor = (action) => {
  switch (action) {
    case 'CALL': return colors.palette.green65
    case 'RAISE': return colors.palette.yellow03
    case 'FOLD': return colors.palette.green95
    case 'ALLIN': return colors.palette.red515
    case 'CHECK': return colors.palette.green65
    default: return colors.palette.grey777
  }
}

const DetailRow = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { action, bet, position, username, userId, bigBlind } = props
  const backgroundColor = actionThemeColor(action)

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
        <CustomText style={styles.UsernameText}>{username}</CustomText>
      </CustomTouchableOpacity>
      <View style={styles.UserActionTextContainer}>
        <CustomText style={[styles.UserActionText, { backgroundColor }]}>{action}</CustomText>
      </View>
      <Chip height={12} width={12}/>
      <CustomText style={styles.ChipText}>
        {convertNumberToCommasKLC(bet, true)} {bigBlind ? `(${store.PokerTables.getFormattedBalance(bet, bigBlind, false, true)})` : ''}
      </CustomText>
    </View>
  )
}

const DetailItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { type, tableCards, usersAction, bigBlind } = props
  return (
    <CardView style={styles.CardContainer}>
      <View style={styles.ItemHeaderContainer}>
        <CustomText style={styles.ItemHeaderText}>{type}</CustomText>
        <OverlapCardHolder cards={[tableCards || []]}/>
      </View>
      <View style={styles.ItemBodyContainer}>
        {(usersAction || []).map((item, index) => <DetailRow key={index} {...item} bigBlind={bigBlind}/>)}
      </View>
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
  const { bigBlind, handId } = handData

  const { flop, preFlop, river, turn } = store.GamingHistoryStore.handsData[handId]?.detailList || {}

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
      {preFlop?.usersAction && <DetailItem type={'PRE FLOP'} {...preFlop} bigBlind={bigBlind}/>}
      {flop?.usersAction && <DetailItem type={'FLOP'} {...flop} bigBlind={bigBlind} />}
      {turn?.usersAction && <DetailItem type={'TURN'} {...turn} bigBlind={bigBlind}/>}
      {river?.usersAction && <DetailItem type={'RIVER'} {...river} bigBlind={bigBlind}/>}
    </ScrollView>
  )
})
