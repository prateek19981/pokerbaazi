import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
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

  const handleOpenTopUp = useRef(() => {
    const { gameState } = table.c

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
    if (_table?.lobbyId === 11 && (_table.userKickedOut)) {
      _table.reJoinTable()
    } else {
      sharedComponents?.topUp.current && sharedComponents?.topUp.current.show(table.c.gameState)
    }

  }).current

  if (
    table.isTableClosed ||
    table.c.gameState?.isTourney ||
    table.isTutorial ||
    !table?.userSeated ||
    table.isTableAllInFold
  ) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.TableTopUpButton} onPress={handleOpenTopUp} testID='game-table-top-up-button'>
        <CustomImage source={images['image_top_up']} style={styles.TopUpIcon} resizeMode={'contain'} />
      </CustomTouchableOpacity>
    )
  }
})
