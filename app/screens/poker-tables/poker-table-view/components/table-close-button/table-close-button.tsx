import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { images } from '@utils'

import { styles } from './table-close-button-styles'
import { PokerTableViewTutorial } from 'app/models/poker-tables/poker-table-view-tutorial'

interface TableCloseButtonProps {
  table: PokerTableViewTutorial
  modals: any
  gameState: any
}

export const TableCloseButton = observer((props: TableCloseButtonProps) => {
  const { table, modals } = props
  const handlePress = useCallback(() => {
    modals.closeTutorial?.current.show()
  }, [])

  if (!table.isTutorial) {
    return null
  }

  return (
    <CustomTouchableOpacity style={styles.TableCloseButton} onPress={handlePress}>
      <CustomImage source={images['image_close']} style={styles.CloseButton} />
    </CustomTouchableOpacity>
  )
})
