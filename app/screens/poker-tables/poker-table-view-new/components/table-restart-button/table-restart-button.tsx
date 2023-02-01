import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { images } from '@utils'

import { styles } from './table-restart-button.styles'
import { useStores } from '@models'
import { View } from 'react-native'
import { translate } from '@translate'
import { PokerModalCommon } from '../../../../../screens/poker-tables/poker-modals'

interface TableRestartButtonProps {
  table: any
  modals: any
  blocks: any
}

export const TableRestartButton = observer((props: TableRestartButtonProps) => {
  const { table, modals, blocks } = props
  const store = useStores()
  const commonModalRef = useRef(null)

  const handlePauseTutorialEvents = async (pause: boolean) => {
    const { tutorialTimer, currentUserTurnTimer } = store.PokerTables?.activeTable || {}
    if (!tutorialTimer) return
    await new Promise((resolve) => {
      for (const key of Object.keys(tutorialTimer)) {
        if (pause) {
          tutorialTimer?.[key]?.pause()
        } else {
          tutorialTimer?.[key]?.resume()
        }
      }
      for (const key of Object.keys(currentUserTurnTimer)) {
        if (pause) {
          currentUserTurnTimer?.[key]?.pause()
        } else {
          currentUserTurnTimer?.[key]?.resume()
        }
      }
      resolve(true)
    })
  }

  const clearTimers = async () => {
    const { tutorialTimer, currentUserTurnTimer } = store.PokerTables?.activeTable || {}
    if (!tutorialTimer) return
    for (const key of Object.keys(tutorialTimer)) {
      clearTimeout(tutorialTimer?.[key])
      delete tutorialTimer?.[key]
    }
    for (const key of Object.keys(currentUserTurnTimer)) {
      clearTimeout(currentUserTurnTimer?.[key])
      delete currentUserTurnTimer?.[key]
    }
  }

  const handlePauseGameplay = (pause: boolean) => {
    const { setPausedManually, setPauseGameplay } = store.PokerTables?.activeTable || {}
    table.c.fireAnimationEvent('table-tutorial-toggle-audio', { pause })
    setPausedManually(pause)
    setPauseGameplay(pause)
    handlePauseTutorialEvents(pause)
  }

  const playGameplay = () => {
    const { pausedManually } = store.PokerTables?.activeTable || {}
    if (pausedManually) {
      handlePauseGameplay(false)
    }
    commonModalRef.current.hide()
  }

  const restartGameplay = async () => {
    const { setTutorialModalOpened, setPausedManually, setPauseGameplay, setTableExiting } = store.PokerTables?.activeTable || {}
    const { userSeats } = store.AppStaticConfigStore.tutorialConfig
    const { userName } = store.AppStaticConfigStore.tutorialUsersData
    // hiding all the data
    commonModalRef.current.hide()
    modals.tooltip?.current?.hide()
    modals.tableTutorialAnimations?.current?.hideArrowLottie()
    modals.tableTutorialAnimations?.current?.hidePlaceholders()
    blocks.dealer?.current?.getByIndex()?.hide(false)
    /** resetting current user stake  */
    table.c.fireAnimationEvent('table-player-balance', { betChipsInfo: [{ seatId: 0, amount: 0, balance: 200 }] })
    /** hiding all the players except current user */
    table.c.fireAnimationEvent('table-zoom-players-hide', {
      seatIds: table.c.userList.filter((users) => users.username !== userName.currentUser).map((users) => users.seatId),
      userWasSeated: false,
      timestamp: Date.now(),
    })
    table.c.setUserList(userSeats)

    /** Breaking loop for prev tutorial events */
    setTableExiting(true)

    /** Resetting table data and other flags */
    clearTimers()
    table.setResetTable(true)
    modals.narratorText?.current?.resetHandler()
    setTutorialModalOpened?.(false)
    await table.resetGameplay()
    playGameplay()
    table.setResetTable(false)
    setPausedManually(false)
    setPauseGameplay(false)

    /** Playing fameplay from start */
    table.playTutorial()
  }

  const handlePress = async () => {
    handlePauseGameplay(true)
    commonModalRef.current.show({
      message: translate('tutorial.restartTableInfoMessage'),
      buttons: [
        { label: 'Restart', handler: restartGameplay },
        { label: 'Cancel', handler: playGameplay },
      ],
    })
  }

  if (!table.isTutorial) {
    return null
  }
  return (
    <>
      <PokerModalCommon ref={commonModalRef} />
      <View style={styles.Container}>
        <CustomTouchableOpacity style={styles.TableRestartButton} onPress={handlePress}>
          <CustomImage source={images['image_restart_button']} style={styles.RestartButton} />
        </CustomTouchableOpacity>
        <CustomText style={styles.RestartText}>{translate('tutorial.restart')}</CustomText>
      </View>
    </>
  )
})
