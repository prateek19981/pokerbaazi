import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity } from '@components'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-hand-history-button.styles'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { LOBBY_ID } from '@constants'

interface TableTopUpProps {
  sharedComponents : SharedComponentsRef
  gameState: any
  table: PokerTableView
}

export const TableHandHistoryButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {

  const { sharedComponents, gameState, table } = props

  const store = useStores()

  const handleHandHistory = useCallback(() => {
    trackCustomEventFirebase(TRACK_EVENTS.GAME_HAND_HISTORY_CLICKED, store.AuthStore,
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
    sharedComponents.handHistory.current && sharedComponents.handHistory.current.show(gameState)
  }, [])

  if (table.isTableClosed || table.isTutorial) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.ButtonHand} onPress={handleHandHistory}>
        <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF} />
      </CustomTouchableOpacity>
    )
  }

})
