import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, Icon } from '@components'
import { colors } from '@theme'
import { AppHaptics, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

import { styles } from './table-chat-button.styles'

interface TableTopUpProps {
  sharedComponents: SharedComponentsRef
  table: PokerTableView
}

export const TableChatButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()

  const { sharedComponents, table } = props

  const handleChatSidebar = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const gameState = table?.c?.gameState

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

    sharedComponents?.chat?.current?.show()
  }).current

  if (table.isZoom || table.isTutorial) {
    return null
  } else {
    return (
      <CustomTouchableOpacity testID='game-table-chat-button' style={styles.ButtonChat} onPress={handleChatSidebar}>
        <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF} />
      </CustomTouchableOpacity>
    )
  }

})
