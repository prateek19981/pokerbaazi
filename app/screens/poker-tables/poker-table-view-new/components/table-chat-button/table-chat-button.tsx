import React, { useCallback } from 'react'
import { Pressable } from 'react-native'
import { colors, Icon } from '@theme'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-chat-button.styles'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

interface TableTopUpProps {
  sharedComponents: SharedComponentsRef
  table: PokerTableView
}

export const TableChatButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()

  const { sharedComponents, table } = props
  const gameState = table.c.gameState

  const isZoomGame = table?.lobbyId && table?.lobbyId === 11

  const handleChatSidebar = useCallback(() => {
    // trackCustomEventFirebase(TRACK_EVENTS.GAME_CHAT_CLICKED, store.AuthStore,
    //   {
    //     miniGameTypeId: table?.gameId,
    //     bigBlind: gameState.state?.gameBigBlind,
    //     gameNumberOfSeats: gameState.state?.gameNumberOfSeats,
    //     isFreeRollTourney: gameState.state?.isFreeRollTourney,
    //     isPracticeGame: gameState.state?.isPracticeGame,
    //     isPrivateTable: gameState.state?.isPrivateTable,
    //     isSng: gameState.state?.isSng,
    //     isTournament: gameState.state?.isTourney
    //   },
    // )
    sharedComponents?.chat.current && sharedComponents?.chat.current.show(gameState)
  }, [])

  if (isZoomGame) {
    return null
  } else {
    return (
      <Pressable style={styles.ButtonChat} onPress={handleChatSidebar}>
        <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF} />
      </Pressable>
    )
  }

})
