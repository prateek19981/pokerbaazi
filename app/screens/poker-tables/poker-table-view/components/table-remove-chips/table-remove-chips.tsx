import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { AppHaptics, images } from '@utils'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-remove-chips.styles'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { LOBBY_ID } from '@constants'
import { useStores } from '@models'

interface TableRemoveChipsProps {
  table: PokerTableViewNew
  sharedComponents: SharedComponentsRef
}

export const TableRemoveChipsButton: React.FunctionComponent<TableRemoveChipsProps> = observer((props) => {
  const { table, sharedComponents } = props
  const store = useStores()

  const handleOpenRemoveChipsModal = useRef(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    sharedComponents?.removeChips?.current?.show(table.c.gameState)
  }).current

  if (table.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD && table.userSeated) {
    return (
      <CustomTouchableOpacity style={styles.TableRemoveChipsButton} onPress={handleOpenRemoveChipsModal}>
        <CustomImage source={images['image_remove_chips']} style={styles.RemoveChipsIcon} />
      </CustomTouchableOpacity>
    )
  } else {
    return null
  }
})
