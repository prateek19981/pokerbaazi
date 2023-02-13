import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'

import { styles } from './table-close-button.styles'
import { useStores } from '@models'

interface TableCloseButtonProps {
  modals: any
}

export const TableCloseButton = observer((props: TableCloseButtonProps) => {
  const { modals } = props
  const store = useStores()

  const handlePress = useCallback(() => {
    const { tutorialScreenNo } = store.UserStore
    const { appLanguage } = store.AppStateStore

    trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_SKIP_CLICKED, store.AuthStore, {
      screen_number: tutorialScreenNo,
      language: appLanguage
    })
    modals.closeTutorial?.current.show()
  }, [])

  return (
    <CustomTouchableOpacity style={styles.TableCloseButton} onPress={handlePress}>
      <CustomImage source={images['image_close']} style={styles.CloseButton} />
    </CustomTouchableOpacity>
  )
})
