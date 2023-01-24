import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { Device, images } from '@utils'

import { styles } from './table-pause-button.styles'
import { useStores } from '@models'

interface TablePauseButtonProps {
  table: any
  modals: any
  gameState: any
}

export const TablePauseButton = observer((props: TablePauseButtonProps) => {
  const { table } = props
  const store = useStores()
  const [paused, setPaused] = useState(false)
  const { isAppMinimized } = store

  if (!table.isTutorial) {
    return null
  }

  /** Looping through all the events that are ongoing to pause or resume all those events
   * @param pause: { 'true' to pause and 'false' to resume all the events }
  */
  const handlePauseTutorialEvents = (pause: boolean) => {
    const { tutorialTimer } = store.PokerTables?.activeTable || {}

    if (!tutorialTimer) return

    for (const key of Object.keys(tutorialTimer)) {
      if (pause) {
        tutorialTimer?.[key]?.pause()
      } else {
        tutorialTimer?.[key]?.resume()

      }
    }
  }

  /** handling pause or play functionality on press of a pause/play button */
  const handlePress = () => {
    const { setPauseGameplay, pauseGameplay } = store.PokerTables.activeTable
    if (!pauseGameplay) {
      handlePauseTutorialEvents(true)
      table.c.fireAnimationEvent('table-tutorial-toggle-audio', { pause: true })
    } else {
      handlePauseTutorialEvents(false)
      table.c.onPressPlay()
      table.c.fireAnimationEvent('table-tutorial-toggle-audio', { pause: false })
    }
    setPaused(!pauseGameplay)
    setPauseGameplay(!pauseGameplay)
  }

  const handleLongPress = () => {
    table.c.fireAnimationEvent('table-show-tooltip', {
      title: 'pause',
      modalContainerStyle: { top: (Device.tableHeight + 1.25 * Device.tableShift + 4 * Device.tableScale - Math.ceil(12 * Device.tableScale)), left: 62 },
      customImageName: 'image_left_arrow_tooltip',
      slideInDirection: 'left'
    })
  }

  const handlePressOut = () => {
    table.c.fireAnimationEvent('table-hide-tooltip')
  }

  /** useEffect added for app minimized functionality i.e pause the tutorial when app gets minimized */
  useEffect(() => {
    const { setPauseGameplay, tutorialModalOpened, showPauseButton } = store.PokerTables?.activeTable || {}
    if (isAppMinimized) {
      handlePauseTutorialEvents(true)
      setPaused(true)
      setPauseGameplay(true)
    }
    /** !isAppMinimized - to check if app is maximized again
     *  !tutorialModalOpened - to check if any other modal is opened or not (we have already paused the gameplay while opening that modal)
     *  showPauseButton - this check is added to confirm if pause button is shown or not
     */
    else if (!isAppMinimized && !tutorialModalOpened && showPauseButton) {
      handlePauseTutorialEvents(false)
      setPaused(false)
      setPauseGameplay(false)
    }
  }, [isAppMinimized])

  return store.PokerTables?.activeTable?.showPauseButton ? (
    <CustomTouchableOpacity
      activeOpacity={0.5}
      style={styles.TablePauseButton}
      onPress={handlePress}
      onLongPress={handleLongPress}
      onPressOut={handlePressOut}
      delayLongPress={500}
    >
      <CustomImage source={images[paused ? 'image_pause_button' : 'image_play_gameplay_button']} style={styles.PauseButton} />
    </CustomTouchableOpacity>
  ) : null
})
