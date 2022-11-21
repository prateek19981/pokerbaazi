import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity } from '@components'
import { colors, Icon } from '@theme'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

import { styles } from './table-chat-button.styles'
import { LOBBY_ID } from '@constants'

interface TableTopUpProps {
  sharedComponents: SharedComponentsRef
  gameState: any
  table: PokerTableView
}

export const TableChatButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()

  const { sharedComponents, gameState, table } = props

  const isZoomGame = table?.lobbyId && table?.lobbyId === LOBBY_ID.ZOOM_GAME

  const handleChatSidebar = useRef(() => {
    trackCustomEventFirebase(TRACK_EVENTS.GAME_CHAT_CLICKED, store.AuthStore,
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
    sharedComponents?.chat.current && sharedComponents?.chat.current.show(gameState)
  }).current

  if (isZoomGame || table.isTutorial) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.ButtonChat} onPress={handleChatSidebar}>
        <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF} />
      </CustomTouchableOpacity>
    )
  }

})
