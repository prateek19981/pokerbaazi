import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity } from '@components'
import { colors, Icon } from '@theme'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

import { styles } from './table-chat-button.styles'

interface TableTopUpProps {
  sharedComponents: SharedComponentsRef
  gameState: any
  table: PokerTableView
}

export const TableChatButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()

  const { sharedComponents, gameState, table } = props

  const isZoomGame = table?.lobbyId && table?.lobbyId === 11

  const handleChatSidebar = useRef(() => {
    trackCustomEventFirebase(TRACK_EVENTS.GAME_CHAT_CLICKED, store.AuthStore,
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

  if (isZoomGame) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.ButtonChat} onPress={handleChatSidebar}>
        <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF} />
      </CustomTouchableOpacity>
    )
  }

})
