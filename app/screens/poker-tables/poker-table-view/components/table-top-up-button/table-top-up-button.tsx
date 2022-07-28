import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { AppHaptics, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-top-up-button.styles'
import { LOBBY_ID } from '@constants'

interface TableTopUpProps {
  table: PokerTableView
  sharedComponents: SharedComponentsRef
  gameState: any
}

export const TableTopUpButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()

  const { table, sharedComponents, gameState } = props

  const handleOpenTopUp = useRef(() => {

    trackCustomEventFirebase(TRACK_EVENTS.GAME_TOPUP_SHORTCUT_CLICKED, store.AuthStore,
      {
        miniGameTypeId: table?.gameId,
        bigBlind: gameState.state?.gameBigBlind,
        gameNumberOfSeats: gameState.state?.gameNumberOfSeats,
        isFreeRollTourney: gameState.state?.isFreeRollTourney,
        isPracticeGame: gameState.state?.isPracticeGame,
        isPrivateTable: gameState.state?.isPrivateTable,
        isSng: gameState.state?.isSng,
        isTournament: gameState.state?.isTourney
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

  if (
    table.isTableClosed ||
    gameState.state?.isTourney ||
    !table?.userSeated ||
    table.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD
  ) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.TableTopUpButton} onPress={handleOpenTopUp}>
        <CustomImage source={images['image_top_up']} style={styles.TopUpIcon} />
      </CustomTouchableOpacity>
    )
  }
})
