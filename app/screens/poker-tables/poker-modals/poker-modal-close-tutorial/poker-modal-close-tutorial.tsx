import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { Text, View } from 'react-native'

import { CustomImage, CustomTouchableOpacity, SwipeModal } from '@components'
import { colors } from '@theme'

import { styles } from './poker-modal-close-tutorial.styles'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { LearningVideos } from './components/learning-videos'
import { useStores } from '@models'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { Audio } from 'expo-av'

interface PokerModalCloseTutorialProps {
  table: PokerTableView | PokerTableViewNew
}

export const PokerModalCloseTutorial = observer(
  forwardRef((props: PokerModalCloseTutorialProps, ref) => {
    const store = useStores()
    const navigation = useNavigation()

    const closeTutorialRef = useRef(null)
    const videoRef = useRef(null)

    const goBack = useRef((tutorialClosedManually) => {
      if (!tutorialClosedManually) {
        store.UserStore.setHeadToPracticeGamesModalVisible(true)
      }
      navigation.dispatch((state) => CommonActions.reset({ ...state, history: [] }))
      navigation.navigate('HomeNavigator')

    }).current

    /** Looping through all the events that are ongoing to pause or resume all those events
     * @param pause: { 'true' to pause and 'false' to resume all the events }
     */
    const handlePauseTutorialEvents = (pause: boolean) => {
      const { tutorialTimer, pausedManually } = store.PokerTables?.activeTable || {}
      const { table } = props
      if (!tutorialTimer || pausedManually) return

      for (const key of Object.keys(tutorialTimer)) {
        if (pause) {
          tutorialTimer?.[key]?.pause()
        } else {
          tutorialTimer?.[key]?.resume()
        }
      }
      table.c.fireAnimationEvent('table-tutorial-toggle-audio', { pause })
    }

    const handleClearTutorialEvents = () => {
      const { tutorialTimer } = store.PokerTables?.activeTable || {}

      if (!tutorialTimer) return
      for (const key of Object.keys(tutorialTimer)) {
        tutorialTimer?.[key]?.clear()
        tutorialTimer?.[key]?.resume()
      }
    }

    const show = useRef(() => {
      const { setTutorialModalOpened, setShowPauseButton, setPauseGameplay } = store.PokerTables?.activeTable || {}
      handlePauseTutorialEvents(true)
      setShowPauseButton?.(false)
      setPauseGameplay?.(true)
      setTutorialModalOpened(true)
      closeTutorialRef.current?.show()
    }).current

    const stopVideo = useRef(() => {
      videoRef.current?.stopAsync()
    }).current

    const hide = useRef(() => {
      const { setTutorialModalOpened, setShowPauseButton, setPauseGameplay, pausedManually, clearTutorialTimer } = store.PokerTables?.activeTable || {}
      handleClearTutorialEvents()
      clearTutorialTimer?.()
      setTutorialModalOpened?.(false)
      setShowPauseButton?.(true)
      if (!pausedManually) {
        setPauseGameplay?.(false)
      }
      stopVideo()
      closeTutorialRef.current?.hide()
    }).current

    const closeTutorial = useRef((tutorialClosedManually?) => {
      const tableToExit = store.PokerTables.activeTable
      store.AppStateStore.setTutorialClosed(false)
      hide()
      if (tableToExit) {
        tableToExit.setPlayingTutorial(false)
        tableToExit.setTableExiting(true)
        goBack(tutorialClosedManually)
        tableToExit.c.fireAnimationEvent('table-tutorial-reset-audio', {})
        store?.PokerTables?.exitTable(tableToExit, true)
      }
      store.PokerTables.setActiveTable(null)
      stopVideo()

    }).current

    const handleCloseTutorial = useRef(() => {
      const { tutorialScreenNo } = store.UserStore

      trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_SKIPPED_COMPLETED, store.AuthStore, {
        screenNumber: tutorialScreenNo,
      })
      closeTutorial(true)
    }).current

    useImperativeHandle(ref, () => ({ show, hide, closeTutorial }))

    return (
      <SwipeModal
        tag={'PokerModalCloseTutorial'}
        ref={closeTutorialRef}
        onBackdropPress={hide}
        onModalHide={hide}
        animationOffset={-500}
        modalStyle={styles.Modal}
        showHeader={false}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={false}
        backdropColor={colors.transparent}
        containerStyle={styles.ModalContainer}
        slideDirection={'bottom'}
      >
        <View style={styles.UpperContainer}>
          <CustomTouchableOpacity style={styles.CloseButtonContainer} onPress={hide}>
            <CustomImage source={images['image_close']} style={styles.CloseButton} />
          </CustomTouchableOpacity>
          <Text style={styles.QuitText}>{translate('tutorial.wantToQuit')}</Text>
          <Text style={styles.WatchTips}>{translate('tutorial.quickVideo')}</Text>
          <LearningVideos videoRef={videoRef} />
        </View>
        <View style={styles.LowerContainer}>
          <CustomTouchableOpacity style={styles.ButtonContainer} onPress={hide}>
            <Text style={styles.TakeMeBackText}>{translate('tutorial.takeMeBack')}</Text>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={handleCloseTutorial}>
            <Text style={styles.ContinueLaterText}>{translate('tutorial.continueLater')}</Text>
          </CustomTouchableOpacity>
        </View>
      </SwipeModal>
    )
  }),
)
