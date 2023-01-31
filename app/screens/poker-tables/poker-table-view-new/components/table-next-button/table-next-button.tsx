import React from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { Device, images } from '@utils'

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

  const handlePress = () => {
    const { setPauseGameplay } = store.PokerTables?.activeTable || {}
    table.c.onPressNextButton()
    setPauseGameplay(false)
    store.UserStore.setSkipTutorial(false)

    const { currentUserTurnTimer } = store.PokerTables?.activeTable || {}

    if (!currentUserTurnTimer) return
    for (const key of Object.keys(currentUserTurnTimer)) {
      currentUserTurnTimer?.[key]?.clear()
      currentUserTurnTimer?.[key]?.resume()
    }
  }

  const handleLongPress = () => {
    table.c.fireAnimationEvent('table-show-tooltip', {
      title: 'Next  ',
      modalContainerStyle: {
        top: Device.tableHeight + 1.25 * Device.tableShift + 4 * Device.tableScale - Math.ceil(12 * Device.tableScale),
      },
      customImageName: 'image_right_arrow_tooltip',
      slideInDirection: 'right',
    })
  }

  const handlePressOut = () => {
    table.c.fireAnimationEvent('table-hide-tooltip')
  }

  if (!table.isTutorial) {
    return null
  }

  return store.PokerTables?.activeTable?.showNextButton ? (
    <CustomTouchableOpacity
      activeOpacity={0.5}
      style={styles.TableNextButton}
      onPress={handlePress}
      onLongPress={handleLongPress}
      onPressOut={handlePressOut}
      delayLongPress={500}
    >
      <CustomImage source={images['image_next_button']} style={styles.CloseButton} />
    </CustomTouchableOpacity>
  ) : null
})
