import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity } from '@components'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-hand-history-button.styles'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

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
        bigBlind: gameState.state?.gameBigBlind,
        gameNumberOfSeats: gameState.state?.gameNumberOfSeats,
        isFreeRollTourney: gameState.state?.isFreeRollTourney,
        isPracticeGame: gameState.state?.isPracticeGame,
        isPrivateTable: gameState.state?.isPrivateTable,
        isSng: gameState.state?.isSng,
        isTournament: gameState.state?.isTourney
      },
    )
    sharedComponents.handHistory.current && sharedComponents.handHistory.current.show(gameState)
  }, [])

  if (table.isTableClosed) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.ButtonHand} onPress={handleHandHistory}>
        <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF} />
      </CustomTouchableOpacity>
    )
  }

})
