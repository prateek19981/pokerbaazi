import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { View } from 'react-native'

import { CustomText, Icon, OverlapCardHolder, ScreenHeader } from '@components'
import { API_GAME_NAME_TYPES, RAISE_A_BUG_NAVIGATION_FROM, RAI_GAME_VARIANT } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'

import { DrawerHandHistoryItemModalTopNavigator } from '../../navigation/hand-history-item-modal-navigator'

import { useNavigation } from '@react-navigation/core'
import { HandReplayButton } from '../poker-table-replayer'
import { makeStyles } from './drawer-hand-history-item-modal.styles'
import { PokerGameUtils } from '../poker-tables/poker-table-main/utils'
import { RaiseABugIngressButton } from '../raise-a-bug/components'

interface DrawerHandHistoryItemModalProps {
  route: {
    params: {
      internalRef: string
      hands: any
      index: number
      tableId: any
      miniGamesTypeId: any
      gameVariant?: RAI_GAME_VARIANT
      tournamentId?: string
    }
  }
}

export const DrawerHandHistoryItemModal = observer((props:DrawerHandHistoryItemModalProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setLoading] = useState(true)
  const { internalRef, hands, index, tableId, miniGamesTypeId, gameVariant, tournamentId } = props?.route?.params || {}
  const handData = hands?.[index]
  const sessionData = store.GamingHistoryStore.sessionData[internalRef] || {}

  const { handId, bigBlind, startDateTime, playerCards, tableCards, tableRitCards, winLoss } = handData
  const gameName = API_GAME_NAME_TYPES[sessionData.gameName] || 'tournament'
  const isWinning = +winLoss > 0
  const playerDetails = store.GamingHistoryStore.handsData[handId]?.summaryList || []

  useEffect(() => {
    (async () => {
      setLoading(true)
      await store.GamingHistoryStore.getHandHistoryDetail(gameName, handId)
      setLoading(false)
    })()
  }, [handId])

  function handleHandReplay() {
    const name = sessionData.gameName || 'tournament'
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_SESSION_HAND_ID_REPLAYER_CLICKED, store.AuthStore, {
      big_blind: bigBlind,
      list_type: name,
      game_type: miniGamesTypeId,
      table_id: tableId,
      hand_id: handData.handId
    })
    navigation.navigate('PokerTableReplayer', { index, handHistoryList: hands, isAPIHandHistory: true, tableId, gameName: name, miniGamesTypeId })
  }

  const showHandPlayButton = store.AppStaticConfigStore?.handReplayerConfig?.enabledForAPI

  const gameInfo = {
    isCashGame: RAI_GAME_VARIANT.CASH === gameVariant || RAI_GAME_VARIANT.RING === gameVariant,
    isPrivateTable: RAI_GAME_VARIANT.PRIVATE === gameVariant,
    isSng: RAI_GAME_VARIANT.SNG === gameVariant,
    isFreeRollTourney: RAI_GAME_VARIANT.FREEROLLS === gameVariant,
    isTournament: RAI_GAME_VARIANT.TOURNAMENT === gameVariant,
    isAllInFold: RAI_GAME_VARIANT.AOF === gameVariant,
    isPracticeGame: RAI_GAME_VARIANT.PRACTICE === gameVariant,
    isZoomGame: RAI_GAME_VARIANT.ZOOM === gameVariant,
    isOfc: RAI_GAME_VARIANT.OFC === gameVariant, // TODO : find data.
  }

  const handInfo = {
    gameInfo,
    handId: handData?.handId || '',
    stakeBB: bigBlind,
    tableId,
    miniGamesTypeId,
    gameType: PokerGameUtils.getGameNameFromGameState(gameInfo),
  }

  if (tournamentId) { handInfo['tournamentId'] = tournamentId }

  const RightComponent = <RaiseABugIngressButton handInfo={handInfo}
      variant={RAISE_A_BUG_NAVIGATION_FROM.HAND_HISTORY}
      playerDetails={playerDetails}
      />

  return (
    <View style={styles.Container}>
      <ScreenHeader title={`Hand History`} rightComponent={RightComponent} />
      <View style={styles.ItemContainer}>
        <View style={styles.ItemHeader}>
          <CustomText style={styles.ItemLeftText}>Hand ID: <CustomText style={styles.HandIdText}>{handId}</CustomText></CustomText>
          <View style={styles.TimeContainer}>
            <Icon size={14} name={'watch'} color={colors.inverseBlackWhiteColor} />
            <CustomText style={styles.ItemRightText}>{formatDate(startDateTime, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>
          </View>
        </View>
        <View style={styles.ItemBody}>
          <View style={styles.TextInfoWrapper}>
            <OverlapCardHolder style={styles.OverlapCardStyle} cards={[playerCards]}/>
            <CustomText style={styles.CardInfoDescText}>My Cards</CustomText>
          </View>
          <View style={styles.TextInfoWrapper}>
            <OverlapCardHolder style={styles.OverlapCardStyle} cards={[tableCards, tableRitCards]}/>
            <CustomText style={styles.CardInfoDescText}>Board Cards</CustomText>
          </View>
          <View style={styles.TextInfoWrapper}>
            <View style={styles.RowCenter}>
              <CustomText style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</CustomText>
              <CustomText style={styles.BbInfoText}>{bigBlind ? `(${PokerGameUtils.getFormattedGameBalance(winLoss, bigBlind, true)})` : ''}</CustomText>
              <Icon name={isWinning ? 'profit' : 'loss'} color={isWinning ? colors.palette.green04A : colors.palette.redA00} style={styles.ArrowIcon}/>
            </View>
            <CustomText style={styles.CardInfoDescText}>Profit/Loss</CustomText>
          </View>
        </View>
      </View>
      <DrawerHandHistoryItemModalTopNavigator handData={handData} sessionData={sessionData} miniGamesTypeId={miniGamesTypeId} tableId={tableId} isLoading={isLoading}/>
      {showHandPlayButton && <HandReplayButton onPress={handleHandReplay} style={styles.HandReplayButton} shortButton={false}/>}
    </View>
  )
})
