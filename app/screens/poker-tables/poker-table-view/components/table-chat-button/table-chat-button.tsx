import React, { useRef } from 'react'
import { TouchableOpacity } from 'react-native'

import { colors, Icon } from '@theme'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-chat-button.styles'
import { trackCustomEvent } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'

interface TableTopUpProps {
  sharedComponents: SharedComponentsRef
  gameState: any
  tableIndex: number
}

export const TableChatButton: React.FunctionComponent<TableTopUpProps> = (props) => {

  const { sharedComponents, gameState, tableIndex } = props

  const store = useStores()
  const table = store.PokerTables.openTables[tableIndex]

  const handleChatSidebar = useRef(() => {
    trackCustomEvent(
      store.AuthStore,
      translate(`trackingEventNames.gameChatClicked`),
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
    sharedComponents?.chat.current && sharedComponents?.chat.current.show(gameState)
  }).current

  return (
    <TouchableOpacity style={styles.ButtonChat} onPress={handleChatSidebar}>
      <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF} />
    </TouchableOpacity>
  )

}
