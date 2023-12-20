import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { getGameListType, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { styles } from './table-info-button.styles'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { GameVariants } from '@constants'
import { useStores } from '@models'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { InfoType, PokerGameUtils } from '../../../poker-table-main/utils'

interface TableInfoButtonProps {
  sharedComponents : SharedComponentsRef
  table: PokerTableViewNew
  modals: any
}

export const TableInfoButton: React.FunctionComponent<TableInfoButtonProps> = observer((props) => {
  const { table, sharedComponents, modals } = props
  const store = useStores()

  let eventName = ''
  let infoModalType = null
  if (table?.isTableAllInFold) {
    eventName = TRACK_EVENTS.AOF_INFO_BUTTON
    infoModalType = InfoType.AOF
  } else if (table?.isSuperHoldem) {
    eventName = TRACK_EVENTS.SUPER_HOLDEM_INFO_BUTTON
    infoModalType = InfoType.SUPER_HOLDEM
  }

  const handleOpenInfoButtonModal = useRef(() => {
    const gameState = table?.c?.gameState
    trackEventCleverTap(eventName, store.AuthStore, {
      hand_id: gameState?.gameHandId,
      table_id: table.roomId,
      gameType: GameVariants[table.gameId],
      listType: getGameListType(gameState)
    })
    PokerGameUtils.showInfoPopup(sharedComponents, store.PokerTables.isVibrationSelected, gameState, modals, infoModalType)
  }).current

  return (
    <CustomTouchableOpacity style={styles.TableInfoButton} onPress={handleOpenInfoButtonModal}>
      <CustomImage source={images['image_table_info']} style={styles.InfoIcon} />
    </CustomTouchableOpacity>
  )
})
