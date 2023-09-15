import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { getGameListType, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { styles } from './table-info-button.styles'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { GAME_ID, GameVariants, LOBBY_ID } from '@constants'
import { useStores } from '@models'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { showAOFInfoPopup, showSuperHoldemInfoPopup } from '../../import/use-game-events'

interface TableInfoButtonProps {
  sharedComponents : SharedComponentsRef
  table: PokerTableViewNew
}

export const TableInfoButton: React.FunctionComponent<TableInfoButtonProps> = observer((props) => {
  const { table, sharedComponents } = props
  const store = useStores()

  let eventName = ''
  let showInfoPopup = null
  let showButton = false
  if (table.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
    showButton = true
    eventName = TRACK_EVENTS.AOF_INFO_BUTTON
    showInfoPopup = showAOFInfoPopup
  } else if (table.gameId === GAME_ID.SUPER_HOLD_EM) {
    showButton = true
    eventName = TRACK_EVENTS.SUPER_HOLDEM_INFO_BUTTON
    showInfoPopup = showSuperHoldemInfoPopup
  }

  const handleOpenInfoButtonModal = useRef(() => {
    if (showButton) {
      const gameState = table?.c?.gameState
      trackEventCleverTap(eventName, store.AuthStore, {
        hand_id: gameState?.gameHandId,
        table_id: table.roomId,
        gameType: GameVariants[table.gameId],
        listType: getGameListType(gameState)
      })
      showInfoPopup(sharedComponents, store.PokerTables.isVibrationSelected, gameState)
    }
  }).current

  if (showButton) {
    return (
      <CustomTouchableOpacity style={styles.TableInfoButton} onPress={handleOpenInfoButtonModal}>
        <CustomImage source={images['image_table_info']} style={styles.InfoIcon} />
      </CustomTouchableOpacity>
    )
  } else {
    return null
  }
})
