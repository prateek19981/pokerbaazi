import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { Pressable } from 'react-native'
import { CustomFastImage } from '../../../../../components/custom-fast-image'
import { AppHaptics, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-top-up-button.styles'

interface TableTopUpProps {
  table: PokerTableView
  sharedComponents: SharedComponentsRef
}

export const TableTopUpButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()

  const { table, sharedComponents } = props
  const gameState = table.c.gameState

  const handleOpenTopUp = useRef(() => {

    trackCustomEventFirebase(TRACK_EVENTS.GAME_TOPUP_SHORTCUT_CLICKED, store.AuthStore,
      {
        miniGameTypeId: table?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney
      },
    )

    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const _table = store.PokerTables.activeTable
    if (_table?.lobbyId === 11 && (_table.userKickedOut || !!_table.sitOutRefId)) {
      _table.reJoinZoomTable()
    } else {
      sharedComponents?.topUp.current && sharedComponents?.topUp.current.show(gameState)
    }

  }).current

  if (table.isTableClosed || gameState?.isTourney || !table?.userSeated) {
    return null
  } else {
    return (
      <Pressable style={styles.TableTopUpButton} onPress={handleOpenTopUp}>
        <CustomFastImage source={images['image_top_up']} style={styles.TopUpIcon} />
      </Pressable>
    )
  }
})
