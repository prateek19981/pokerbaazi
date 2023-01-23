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

interface PokerModalCloseTutorialProps {
  table: PokerTableView | PokerTableViewNew
}

export const PokerModalCloseTutorial = observer(forwardRef((props: PokerModalCloseTutorialProps, ref) => {
  const store = useStores()
  const navigation = useNavigation()
  const { learningVideo } = store.AppStaticConfigStore.tutorialConfig

  const closeTutorialRef = useRef(null)

  const goBack = useRef((params) => {
    navigation.dispatch((state) => CommonActions.reset({ ...state, history: [] }))
    navigation.navigate('HomeNavigator')

    if (params?.openModal) {
      return store.UserStore.setHeadToPracticeGamesModalVisible(true)
    }
  }).current

  /** Looping through all the events that are ongoing to pause or resume all those events
   * @param pause: { 'true' to pause and 'false' to resume all the events }
  */
  const handlePauseTutorialEvents = (pause: boolean) => {
    const { tutorialTimer, setPauseGameplay, setShowPauseButton } = store.PokerTables?.activeTable || {}
    const { table } = props

    if (!tutorialTimer) return

    for (const key of Object.keys(tutorialTimer)) {
      if (pause) {
        tutorialTimer?.[key]?.pause()
      } else {
        tutorialTimer?.[key]?.resume()
      }
    }
    setShowPauseButton(!pause)
    setPauseGameplay(pause)
    table.c.fireAnimationEvent('table-tutorial-toggle-audio', { pause })
  }

  const show = useRef(() => {
    const { setTutorialModalOpened } = store.PokerTables?.activeTable || {}
    handlePauseTutorialEvents(true)
    setTutorialModalOpened(true)
    closeTutorialRef.current?.show()
  }).current

  const hide = useRef(() => {
    handlePauseTutorialEvents(false)
    closeTutorialRef.current?.hide()
  }).current

  const closeTutorial = useRef((params) => {
    const tableToExit = store.PokerTables.activeTable
    if (tableToExit) {
      tableToExit?.setTableExiting(true)
      goBack(params)
      store.PokerTables.exitTable(tableToExit, true)
      tableToExit.c.fireAnimationEvent('table-tutorial-reset-audio', {})
    }
    store.AppStateStore.setTutorialClosed(false)
    store.AppStateStore.setStartTutorialVisible(false)

    hide()
  }).current

  const handleCloseTutorial = useRef(() => {
    const { tutorialScreenNo } = store.UserStore

    trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_SKIPPED_COMPLETED, store.AuthStore, {
      screenNumber: tutorialScreenNo
    })
    closeTutorial({})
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
          <LearningVideos video={learningVideo} />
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
