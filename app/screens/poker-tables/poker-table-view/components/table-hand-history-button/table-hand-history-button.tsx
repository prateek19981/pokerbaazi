import React, { useCallback } from 'react'
import { TouchableOpacity } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './table-hand-history-button.styles'
import { colors, Icon } from '@theme'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { trackCustomEvent } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'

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
    trackCustomEvent(
      store.AuthStore,
      translate(`trackingEventNames.gameHandHistoryClicked`),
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
    <TouchableOpacity style={styles.ButtonHand} onPress={handleHandHistory}>
      <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF} />
    </TouchableOpacity>
  )

})
