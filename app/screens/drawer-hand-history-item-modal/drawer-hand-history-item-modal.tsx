import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { Button, CustomView, Icon, ScreenHeader } from '@components'
import { API_GAME_NAME_TYPES, RAISE_A_BUG_NAVIGATION_FROM, RAI_GAME_VARIANT } from '@constants'
import { useStores } from '@models'
import { colors } from '@theme'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'

import { DrawerHandHistoryItemModalTopNavigator } from '../../navigation/hand-history-item-modal-navigator'

import { useNavigation } from '@react-navigation/core'
import { styles } from './drawer-hand-history-item-modal.styles'
import { RaiseABugIngressButton } from '../raise-a-bug/components'
import { PokerGameUtils } from '../poker-tables/poker-table-main/utils'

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

export const DrawerHandHistoryItemModal = observer((props: DrawerHandHistoryItemModalProps) => {
  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setLoading] = useState(true)
  const { internalRef, hands, index, tableId, miniGamesTypeId, gameVariant, tournamentId } = props?.route?.params || {}
  const handData = hands?.[index]
  const sessionData = store.GamingHistoryStore.sessionData[internalRef] || {}

  const { handId, bigBlind } = handData
  const gameName = API_GAME_NAME_TYPES[sessionData.gameName] || 'tournament'
  const playerDetails = store.GamingHistoryStore.handsData[handId]?.summaryList || []
  useEffect(() => {
    ;(async () => {
      setLoading(true)
      await store.GamingHistoryStore.getHandHistoryDetail(gameName, handId)
      setLoading(false)
    })()
  }, [handId])

  const handleHandReplay = () => {
    const name = sessionData.gameName || 'tournament'
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_SESSION_HAND_ID_REPLAYER_CLICKED, store.AuthStore, {
      big_blind: bigBlind,
      list_type: name,
      game_type: miniGamesTypeId,
      table_id: tableId,
      hand_id: handData.handId
    })
    navigation.navigate('PokerTableReplayer', {
      index,
      handHistoryList: hands,
      isAPIHandHistory: true,
      tableId,
      gameName: name,
      miniGamesTypeId,
      isInteractiveRitEnabled: store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled
    })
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
    isOfc: RAI_GAME_VARIANT.OFC === gameVariant
  }

  const handInfo = {
    gameInfo,
    handId: handData?.handId || '',
    stakeBB: bigBlind,
    tableId,
    miniGamesTypeId,
    gameType: PokerGameUtils.getGameNameFromGameState(gameInfo)
  }

  if (tournamentId) {
    handInfo.tournamentId = tournamentId
  }

  const RightComponent = (
    <RaiseABugIngressButton handInfo={handInfo} variant={RAISE_A_BUG_NAVIGATION_FROM.HAND_HISTORY} playerDetails={playerDetails} />
  )

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={'Hand Info'} rightComponent={RightComponent} />
      <DrawerHandHistoryItemModalTopNavigator
        handData={handData}
        sessionData={sessionData}
        miniGamesTypeId={miniGamesTypeId}
        tableId={tableId}
        isLoading={isLoading}
      />
      {showHandPlayButton && (
        <CustomView style={styles.ReplayerButtonContainer}>
          <Button
            buttonStyle={styles.Button}
            title={'Replay Hand'}
            titleStyle={styles.Title}
            icon={<Icon name={'play-circle'} size={20} color={colors.palette.white} />}
            onPress={handleHandReplay}
          />
        </CustomView>
      )}
    </CustomView>
  )
})
