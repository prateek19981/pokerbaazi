import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity } from '@components'
import { TRACK_EVENTS, trackCustomEvent } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-hand-history-button.styles'

interface TableTopUpProps {
  sharedComponents : SharedComponentsRef
  gameState: any
  tableIndex: number
}

export const TableHandHistoryButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {

  const { sharedComponents, gameState, tableIndex } = props

  const store = useStores()
  const table = store.PokerTables.openTables[tableIndex]

  const handleHandHistory = useCallback(() => {
    trackCustomEvent(TRACK_EVENTS.GAME_HAND_HISTORY_CLICKED, store.AuthStore,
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

  return (
    <CustomTouchableOpacity style={styles.ButtonHand} onPress={handleHandHistory}>
      <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF} />
    </CustomTouchableOpacity>
  )

})
