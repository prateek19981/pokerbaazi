import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { images } from '@utils'

import { styles } from './table-next-button.styles'
import { useStores } from '@models'

interface TableNextButtonProps {
  table: any
  modals: any
  gameState: any
}

export const TableNextButton = observer((props: TableNextButtonProps) => {
  const { table, modals } = props
  const store = useStores()

  const handlePress = useCallback(() => {
    table.c.onPressNextButton()
    store.UserStore.setSkipTutorial(false)
  }, [])

  if (!table.isTutorial) {
    return null
  }

  return store.PokerTables?.activeTable?.showNextButton ? (
    <CustomTouchableOpacity activeOpacity={0.5} style={styles.TableNextButton} onPress={handlePress}>
      <CustomImage source={images['image_next_button']} style={styles.CloseButton} />
    </CustomTouchableOpacity>
  ) : null
})
