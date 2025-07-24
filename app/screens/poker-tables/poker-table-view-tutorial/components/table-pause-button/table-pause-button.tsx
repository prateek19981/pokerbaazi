import React, { useEffect } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { Device, images } from '@utils'

import { styles } from './table-pause-button.styles'
import { useStores } from '@models'

interface TablePauseButtonProps {
  table: any
}

export const TablePauseButton = observer((props: TablePauseButtonProps) => {
  const store = useStores()
  const { isAppMinimized } = store

  const table = store.PokerTables.activeTable

  const playing = table?.playingTutorial

  const handleLongPress = () => {
    table.showTooltip({
      title: 'pause',
      modalContainerStyle: {
        top: Device.tableHeight + 1.25 * Device.tableShift + 4 * Device.tableScale - Math.ceil(12 * Device.tableScale),
        left: Device.tableWidth / 2 - (110 * Device.tableScale)
      },
      customImageName: 'image_right_arrow_tooltip'
    })
  }

  const handlePress = () => {
    if (playing) {
      table?.handlePauseTutorialEvents?.(true)
      table.setPausedManually(true)
    } else {
      table?.handlePauseTutorialEvents?.(false)
    }
    table?.toggleTutorialPlay?.()
  }

  const handlePressOut = () => {
    table.hideTooltip()
  }

  /** useEffect added for app minimized functionality i.e pause the tutorial when app gets minimized */
  useEffect(() => {
    const activeTable = store.PokerTables.activeTable

    if (isAppMinimized) {
      table?.toggleTutorialPlay?.(false)
    } else if (activeTable?.initialized && !isAppMinimized && !activeTable?.tutorialModalOpened && !activeTable.pausedManually) {
      /** !isAppMinimized - to check if app is maximized again
       *  !tutorialModalOpened - to check if any other modal is opened or not (we have already paused the gameplay while opening that modal)
       *  pausedManually - this check is added to confirm if pause button is clicked by user or not       */
      table?.toggleTutorialPlay?.(true)
    }
  }, [isAppMinimized])

  return table?.showControllerButton
    ? (
      <CustomTouchableOpacity
        activeOpacity={0.5}
        style={styles.TablePauseButton}
        onPress={handlePress}
        onLongPress={handleLongPress}
        onPressOut={handlePressOut}
        delayLongPress={500}
      >
        <CustomImage source={images[!playing ? 'image_pause_button' : 'image_play_gameplay_button']} style={styles.PauseButton} />
      </CustomTouchableOpacity>
    )
    : null
})
