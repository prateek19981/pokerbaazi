import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomLinearGradient, CustomImage, CustomLottieView, CustomText, CustomTouchableOpacity, SwipeModal } from '@components'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'

import { styles } from './poker-tutorial-first-hand-ending-modal.styles'
import { Lotties } from '@assets'

interface PokerTutorialFirstHandEndingModalProps {
  table?: any
  modals?: any
}

export const PokerTutorialFirstHandEndingModal = observer(
  forwardRef((props: PokerTutorialFirstHandEndingModalProps, ref) => {
    const { modals } = props
    const store = useStores()
    const firstRoundModalRef = useRef(null)
    const [loading, setLoading] = useState(false)

    const show = useRef(() => {
      store.PokerTables.activeTable?.setTutorialModalOpened(true)
      firstRoundModalRef.current?.show()
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_COMPLETED, store.AuthStore, {
        hands_completed: 1,
        language: store.AppStateStore.appLanguage
      })
    }).current

    const hide = () => {
      if (loading) return
      store.PokerTables.activeTable?.setTutorialModalOpened(false)
      store.PokerTables.activeTable?.c.userActionPerformed('firstHandEndingModal')
      firstRoundModalRef.current?.hide()
    }

    const joinPracticeTable = async () => {
      const { configId, buyInAmount, gameType, bigBlind, miniGameTypeId, coinType } =
        store.AppStaticConfigStore.cashGameConfig.practiceTableConfig

      store.PokerTables.setShowTutorialErrorMessage(false)
      setLoading(true)
      await store.PokerTables.joinGameRequest(configId, buyInAmount, gameType, bigBlind, miniGameTypeId, coinType)
      setLoading(false)
    }

    const navigateToPracticeGames = (): void => {
      const { tutorialScreenNo } = store.UserStore
      const { appLanguage } = store.AppStateStore
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_PRACTICE_CLICKED, store.AuthStore, {
        screen_number: tutorialScreenNo,
        hands_completed: 1,
        source: 'manual',
        language: appLanguage
      })
      joinPracticeTable()
      modals.closeTutorial?.current?.closeTutorial(false)
      hide()
    }

    const continueTutorial = () => {
      const { tutorialScreenNo } = store.UserStore
      hide()
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_CONTINUE_SECOND_HAND, store.AuthStore, {
        screen_number: tutorialScreenNo
      })
    }

    const onClosePress = () => {
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_PRACTICE_MODAL_CLOSED, store.AuthStore, {
        hands_played: 1
      })
      hide()
    }

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <SwipeModal
        tag={'PokerTutorialFirstHandEndingModal'}
        ref={firstRoundModalRef}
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
        <CustomLinearGradient
          colors={[colors.palette.purpleC29, colors.palette.purpleB63, colors.palette.purple43E]}
          start={{ x: 0, y: 0.25 }}
          end={{ x: 0, y: 1.0 }}
          useAngle={true}
          angle={90}
          style={styles.Container}
        >
          <CustomLottieView style={styles.Confetti} source={Lotties.TutorialConfetti} resizeMode={'contain'} loop={true} autoPlay={true} />
          <CustomTouchableOpacity style={styles.CloseButtonContainer} onPress={onClosePress}>
            <CustomImage source={images.image_close} style={styles.CloseButton} />
          </CustomTouchableOpacity>
          <CustomText style={styles.Title}>{translate('tutorial.congratulations').toUpperCase()}</CustomText>
          <CustomText style={styles.SubTitle}>{translate('tutorial.completedFirstHand')}</CustomText>
          <View style={styles.Image}>
            <CustomImage source={images.image_practice_poker} style={styles.PracticePokerImage} contentFit={'contain'} />
          </View>
          <CustomTouchableOpacity style={[styles.ButtonContainer, styles.GreenButton]} onPress={navigateToPracticeGames}>
            {loading
              ? (
                <View style={styles.LoadingContainer}>
                  <CustomText style={styles.LoadingText}>{translate('tutorial.loading')}</CustomText>
                  <ActivityIndicator color={colors.palette.white} />
                </View>
              )
              : (
                <CustomText style={styles.AnotherRound}>{translate('tutorial.playPracticeGames').toUpperCase()}</CustomText>
              )}
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.ButtonContainer} onPress={continueTutorial}>
            <CustomText style={styles.AnotherRound}>{translate('tutorial.playAnotherRound').toUpperCase()}</CustomText>
          </CustomTouchableOpacity>
        </CustomLinearGradient>
      </SwipeModal>
    )
  })
)

PokerTutorialFirstHandEndingModal.displayName = 'PokerTutorialFirstHandEndingModal'