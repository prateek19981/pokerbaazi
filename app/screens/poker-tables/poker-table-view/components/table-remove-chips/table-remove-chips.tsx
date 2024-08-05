import { PokerTableType } from '@models'
import React, { useRef } from 'react'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { images } from '@utils'

import { styles } from './table-remove-chips.styles'
import { observer } from 'mobx-react-lite'

interface TableRemoveChipsProps {
  table: PokerTableType
}

export const TableRemoveChipsButton: React.FunctionComponent<TableRemoveChipsProps> = observer((props) => {
  const { table } = props

  const onPress = useRef(() => {
    table.c?.fireAnimationEvent('table-show-remove-chips', {})
  }).current

  if (table?.userSeated) {
    return (
      <CustomTouchableOpacity style={styles.TableRemoveChipsButton} onPress={onPress}>
        <CustomImage source={images['image_remove_chips']} style={styles.RemoveChipsIcon} />
      </CustomTouchableOpacity>
    )
  } else {
    return null
  }
})
