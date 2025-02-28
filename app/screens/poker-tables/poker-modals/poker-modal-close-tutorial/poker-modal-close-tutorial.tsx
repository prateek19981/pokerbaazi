import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CommonActions, useNavigation } from '@react-navigation/native'

import { AnimationType, CustomImage, CustomPressable, CustomText, SwipeModal } from '@components'
import { delay, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { colors } from '@theme'
import { useStores, PokerTableType } from '@models'
import { LOBBY_ID } from '@constants'

import { styles } from './poker-modal-close-tutorial.styles'
import { LearningVideos } from './components/learning-videos'

interface PokerModalCloseTutorialProps {
  table: PokerTableType
}

export const PokerModalCloseTutorial = observer(
  forwardRef((_props: PokerModalCloseTutorialProps, ref) => {
    const store = useStores()
    const navigation = useNavigation()

    const closeTutorialRef = useRef<SwipeModalRef>(null)
    const videoRef = useRef<any>(null)

    const goBack = useRef((navigateToHome: boolean) => {
      if (navigateToHome) {
        navigation.dispatch((state) => CommonActions.reset({ ...state, history: [] }))
        navigation.navigate('LobbyNavigator')
      }
    }).current

    const show = useRef(() => {
      const activeTable = store.PokerTables?.activeTable
      if (!activeTable?.pausedManually) {
        activeTable?.handlePauseTutorialEvents?.(true)
      }
      activeTable?.toggleTutorialPlay?.(false)
      activeTable?.setTutorialModalOpened?.(true)
      closeTutorialRef.current?.show()
    }).current

    const stopVideo = useRef(() => {
      videoRef.current?.stopAsync()
    }).current

    const hide = useRef((clearEvents = false) => {
      const activeTable = store.PokerTables?.activeTable
      activeTable?.setTutorialModalOpened?.(false)
      if (clearEvents) {
        activeTable?.handleClearTutorialEvents?.()
      } else {
        activeTable?.handlePauseTutorialEvents?.(false)
      }
      if (!activeTable?.pausedManually) {
        activeTable?.toggleTutorialPlay?.(true)
      }
      stopVideo()
      store.setShowPendingAppModals()
      closeTutorialRef.current?.hide()
    }).current

    const closeTutorial = useRef(async (navigateToHome = true) => {
      const tableToExit = store.PokerTables.openTables?.find((table: PokerTableType) => table.lobbyId === LOBBY_ID.TUTORIAL)
      store.AppStateStore.setTutorialCompleted(false)
      store.AppStateStore.setTutorialMiniJourneyEvent('')

      hide(true)
      if (tableToExit) {
        tableToExit.setTableExiting(true)
        tableToExit.c.fireAnimationEvent('table-tutorial-reset-audio', {})
        goBack(navigateToHome)
        tableToExit.toggleTutorialPlay?.(false)
        await delay(10)
        store.PokerTables.exitTable(tableToExit, false)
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
          <CustomPressable
            useRn={true}
            animationType={AnimationType.OPACITY}
            style={styles.CloseButtonContainer}
            onPress={handleResumeTutorial}
          >
            <CustomImage source={images.image_close} style={styles.CloseButton} />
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
  })
)

PokerModalCloseTutorial.displayName = 'PokerModalCloseTutorial'
