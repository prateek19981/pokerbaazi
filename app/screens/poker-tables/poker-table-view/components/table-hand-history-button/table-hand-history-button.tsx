import { getImage } from '@assets'
import React, { useCallback } from 'react'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { PokerTableType, useStores } from '@models'
import { trackCustomEventFirebase, TRACK_EVENTS, AppHaptics } from '@utils'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-hand-history-button.styles'
import { PokerGameUtils } from '../../../poker-table-main/utils'
import { FestivalIcon } from '../festival-icon'

interface TableHandHistoryButtonProps {
  sharedComponents: SharedComponentsRef
  table: PokerTableType
}

export const TableHandHistoryButton: React.FunctionComponent<TableHandHistoryButtonProps> = (props) => {

  const { sharedComponents, table } = props

  const store = useStores()

  const { isEnabled: areFestivitiesEnabled, enabledLobbyTypes } = store.AppStaticConfigStore?.festivitiesConfig || {}
  const displayFestivities = areFestivitiesEnabled && enabledLobbyTypes && enabledLobbyTypes.includes(table.lobbyId)

  const handleHandHistory = useCallback(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const gameState = table?.c?.gameState
    trackCustomEventFirebase(TRACK_EVENTS.GAME_HAND_HISTORY_CLICKED, store.AuthStore.userTypeInfo,
      {
        miniGameTypeId: table?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney,
        list_type: PokerGameUtils.getGameNameFromGameState(gameState),
        game_type: table?.gameId,
        table_id: table?.id
      }
    )
    sharedComponents.handHistory.current && sharedComponents.handHistory.current.show()
  }, [])

  if (!table || table?.isTableClosed || table?.isTutorial) {
    return null
  } else {
    return (
      <CustomTouchableOpacity testID='game-table-hand-history-button' style={styles.ButtonHand} onPress={handleHandHistory}>
        {displayFestivities && <FestivalIcon />}
        <CustomImage source={getImage('game_table_hand_history_icon')} style={styles.HandHistoryIcon} />
      </CustomTouchableOpacity>
    )
  }
}
