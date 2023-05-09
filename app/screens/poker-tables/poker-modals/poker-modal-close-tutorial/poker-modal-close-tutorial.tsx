import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'

import { AnimationType, CustomImage, CustomPressable, CustomText, SwipeModal } from '@components'
import { colors } from '@theme'

import { styles } from './poker-modal-close-tutorial.styles'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { LearningVideos } from './components/learning-videos'
import { useStores } from '@models'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
import { LOBBY_ID } from '@constants'

interface PokerModalCloseTutorialProps {
  table: PokerTableView | PokerTableViewNew
}

export const PokerModalCloseTutorial = observer(
  forwardRef((props: PokerModalCloseTutorialProps, ref) => {
    const store = useStores()
    const navigation = useNavigation()

    const closeTutorialRef = useRef(null)
    const videoRef = useRef(null)

    const goBack = useRef((tutorialClosedManually, navigateToHome) => {
      if (!tutorialClosedManually) {
        store.UserStore.setHeadToPracticeGamesModalVisible(true)
      }
      if (navigateToHome) {
        navigation.dispatch((state) => CommonActions.reset({ ...state, history: [] }))
        navigation.navigate('HomeNavigator')
      }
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
      const { tutorialTimer, clearTutorialTimer } = store.PokerTables?.activeTable || {}
      if (!tutorialTimer) return
      for (const key of Object.keys(tutorialTimer)) {
        tutorialTimer?.[key]?.clear()
      }
      clearTutorialTimer?.()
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

    const hide = useRef((clearEvents = false) => {
      const { setTutorialModalOpened, setShowPauseButton, setPauseGameplay, pausedManually } = store.PokerTables?.activeTable || {}
      if (clearEvents) {
        handleClearTutorialEvents()
      } else {
        handlePauseTutorialEvents?.(false)
      }
      setTutorialModalOpened?.(false)
      setShowPauseButton?.(true)
      if (!pausedManually) {
        setPauseGameplay?.(false)
      }
      stopVideo()
      closeTutorialRef.current?.hide()
    }).current

    const closeTutorial = useRef((tutorialClosedManually = false, navigateToHome = true) => {
      const tableToExit = store.PokerTables?.openTables?.find(table => table.lobbyId === LOBBY_ID.TUTORIAL)

      store.AppStateStore.setTutorialCompleted(false)
      hide(true)
      if (tableToExit) {
        tableToExit.setTableExiting(true)
        tableToExit.c.fireAnimationEvent('table-tutorial-reset-audio', {})
        goBack(tutorialClosedManually, navigateToHome)
        store.PokerTables?.exitTable(tableToExit, false)
        tableToExit.setPlayingTutorial(false)
      }
      stopVideo()
    }).current

    const handleCloseTutorial = useRef(() => {
      const { tutorialScreenNo } = store.UserStore
      const { appLanguage } = store.AppStateStore

      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_SKIP_COMPLETED, store.AuthStore, {
        screen_number: tutorialScreenNo,
        language: appLanguage
      })
      closeTutorial(true)
    }).current

    const handleResumeTutorial = useRef(() => {
      const { tutorialScreenNo } = store.UserStore
      const { appLanguage } = store.AppStateStore
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_SKIP_CANCELLED, store.AuthStore, {
        screen_number: tutorialScreenNo,
        language: appLanguage
      })
      hide()
    }).current

    useImperativeHandle(ref, () => ({ show, hide, closeTutorial }))

    return (
      <SwipeModal
        tag={'PokerModalCloseTutorial'}
        ref={closeTutorialRef}
        onBackdropPress={handleResumeTutorial}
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
          <CustomPressable useRn={true} animationType={AnimationType.OPACITY} style={styles.CloseButtonContainer} onPress={handleResumeTutorial}>
            <CustomImage source={images['image_close']} style={styles.CloseButton} />
          </CustomPressable>
          <CustomText style={styles.QuitText}>{translate('tutorial.wantToQuit')}</CustomText>
          <CustomText style={styles.WatchTips}>{translate('tutorial.quickVideo')}</CustomText>
          <LearningVideos videoRef={videoRef} />
        </View>
        <View style={styles.LowerContainer}>
          <CustomPressable useRn={true} style={[styles.ButtonContainer, styles.ButtonContainerSkip]} onPress={handleCloseTutorial}>
            <CustomText style={styles.ButtonText}>{translate('tutorial.continueLater')}</CustomText>
          </CustomPressable>
          <CustomPressable useRn={true} style={[styles.ButtonContainer, styles.ButtonContainerResume]} onPress={handleResumeTutorial}>
            <CustomText style={styles.ButtonText}>{translate('tutorial.takeMeBack')}</CustomText>
          </CustomPressable>
        </View>
      </SwipeModal>
    )
  }),
)
