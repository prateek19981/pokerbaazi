import { colors } from '@theme'
import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, Icon } from '@components'
import { getGameListType, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { GameVariants } from '@constants'
import { PokerTableType, useStores } from '@models'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { InfoType, PokerGameUtils } from '../../../poker-table-main/utils'
import { Modals } from '../../import/use-game-modals'

import { styles } from './table-info-button.styles'

interface TableInfoButtonProps {
  sharedComponents: SharedComponentsRef
  table: PokerTableType
  modals: Modals
}

export const TableInfoButton: React.FunctionComponent<TableInfoButtonProps> = observer((props) => {
  const { table, sharedComponents, modals } = props
  const store = useStores()

  let eventName = ''
  let infoModalType: InfoType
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
    PokerGameUtils.showInfoPopup(sharedComponents, modals, table, infoModalType)
  }).current

  return (
    <CustomTouchableOpacity style={styles.TableInfoButton} onPress={handleOpenInfoButtonModal}>
      <Icon name={'info-icon-big'} size={22} color={colors.palette.orangeDarker} style={styles.InfoIcon} />
    </CustomTouchableOpacity>
  )
})
