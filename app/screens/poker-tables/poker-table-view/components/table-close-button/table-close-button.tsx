import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'

import { styles } from './table-close-button-styles'
import { PokerTableViewTutorial } from 'app/models/poker-tables/poker-table-view-tutorial'
import { useStores } from '@models'

interface TableCloseButtonProps {
  table: PokerTableViewTutorial
  modals: any
  gameState: any
}

export const TableCloseButton = observer((props: TableCloseButtonProps) => {
  const { table, modals } = props
  const store = useStores()

  const handlePress = useCallback(() => {
    const { tutorialScreenNo } = store.UserStore

    trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY__SKIPPED_STARTED, store.AuthStore, {
      screenNumber: tutorialScreenNo,
    })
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
