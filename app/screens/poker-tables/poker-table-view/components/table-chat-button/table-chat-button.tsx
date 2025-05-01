import { getImage } from '@assets'
import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { AppHaptics, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { PokerTableType, useStores } from '@models'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-chat-button.styles'
import { FestivalIcon } from '../festival-icon'

interface TableTopUpProps {
  sharedComponents: SharedComponentsRef
  table: PokerTableType
}

export const TableChatButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()

  const { sharedComponents, table } = props

  const { isEnabled: areFestivitiesEnabled, enabledLobbyTypes } = store.AppStaticConfigStore?.festivitiesConfig || {}
  const displayFestivities = areFestivitiesEnabled && enabledLobbyTypes && enabledLobbyTypes.includes(table.lobbyId)

  const handleChatSidebar = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const gameState = table?.c?.gameState

    trackCustomEventFirebase(TRACK_EVENTS.GAME_CHAT_CLICKED, store.AuthStore.userTypeInfo,
      {
        miniGameTypeId: table?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney
      }
    )

    sharedComponents?.chat?.current?.show()
  }).current

  if (table.isZoom || table.isTutorial) {
    return null
  } else {
    return (
      <CustomTouchableOpacity testID='game-table-chat-button' style={styles.ButtonChat} onPress={handleChatSidebar}>
        {displayFestivities && <FestivalIcon />}
        <CustomImage source={getImage('game_table_chat_icon')} style={styles.ChatIcon} />
      </CustomTouchableOpacity>
    )
  }

})
