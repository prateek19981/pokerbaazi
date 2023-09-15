import { observer } from 'mobx-react-lite'
import React, { useCallback } from 'react'

import { CustomTouchableOpacity, Icon } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { trackCustomEventFirebase, TRACK_EVENTS, AppHaptics } from '@utils'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { getGameNameFromGameState, HandHistoryAnimatedButton } from '@screens'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { styles } from './table-hand-history-button.styles'

interface TableTopUpProps {
  sharedComponents : SharedComponentsRef
  table: PokerTableView
}

export const TableHandHistoryButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {

  const { sharedComponents, table } = props

  const store = useStores()
  const { firstHandPlayed, animatedHandHistoryIconShown } = store.AppStateStore
  const { handReplayerConfig } = store.AppStaticConfigStore
  const handReplayerEnabled =
    (table?.newGameEngine && handReplayerConfig?.enabledForNGE) || (!table?.newGameEngine && handReplayerConfig?.enabledForOGE)

  const showAnimatedHandHistoryButton = handReplayerEnabled && firstHandPlayed && !animatedHandHistoryIconShown

  const handleHandHistory = useCallback(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const { gameState } = table.c
    trackCustomEventFirebase(TRACK_EVENTS.GAME_HAND_HISTORY_CLICKED, store.AuthStore,
      {
        miniGameTypeId: table?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney,
        list_type: getGameNameFromGameState(gameState),
        game_type: table?.gameId,
        table_id: table.id,
      },
    )
    sharedComponents.handHistory.current && sharedComponents.handHistory.current.show()
  }, [])

  if (table.isTableClosed || table.isTutorial) {
    return null
  } else {
    return showAnimatedHandHistoryButton ? (
      <HandHistoryAnimatedButton testID='game-table-hand-history-button' style={styles.ButtonHand} onPress={handleHandHistory} />
    ) : (
      <CustomTouchableOpacity testID='game-table-hand-history-button' style={styles.ButtonHand} onPress={handleHandHistory}>
        <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF} />
      </CustomTouchableOpacity>
    )
  }
})
