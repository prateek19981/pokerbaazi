import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { images } from '@utils'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-remove-chips.styles'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { useStores } from '@models'
import { LOBBY_ID } from '@constants'

interface TableRemoveChipsProps {
  table: PokerTableViewNew
  sharedComponents: SharedComponentsRef
  gameState: any
}

export const TableRemoveChipsButton: React.FunctionComponent<TableRemoveChipsProps> = observer((props) => {
  const store = useStores()
  const { table, sharedComponents, gameState } = props
  
  const handleOpenRemoveChipsModal = useRef(() => {
    sharedComponents?.removeChips.current && sharedComponents?.removeChips.current.show(gameState)
  }).current

  // if (table.isTableClosed || table.lobbyId !== LOBBY_ID.ALL_IN_OR_FOLD || !table?.userSeated) {
  //   return null
  // } else {
    return (
      <CustomTouchableOpacity style={styles.TableRemoveChipsButton} onPress={handleOpenRemoveChipsModal}>
        <CustomImage source={images['image_remove_chips']} style={styles.RemoveChipsIcon} />
      </CustomTouchableOpacity>
    )
  // }
})
