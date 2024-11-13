import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomAnimatedButtonWithLottie, CustomLinearGradient, CustomImage, CustomLottieView, CustomText, CustomTouchableOpacity, SwipeModal } from '@components'
import { translate } from '@translate'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'

import { styles } from './poker-tutorial-second-hand-ending-modal.styles'
import { Lotties } from '@assets'

interface PokerTutorialSecondHandEndingModalProps {
  table?: any
  modals?: any
}

export const PokerTutorialSecondHandEndingModal = observer(
  forwardRef((props: PokerTutorialSecondHandEndingModalProps, ref) => {
    const { modals } = props
    const store = useStores()
    const secondRoundModalRef = useRef(null)
    const [loading, setLoading] = useState(false)
    const { appLanguage } = store.AppStateStore
    const buttonAnimationRef = useRef(null)

    const show = useRef(() => {
      store.PokerTables.activeTable?.setTutorialModalOpened(true)
      secondRoundModalRef.current?.show()
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_COMPLETED, store.AuthStore, {
        hands_completed: 2,
        language: appLanguage
      })
      buttonAnimationRef.current?.animateButton()
    }).current

    const hide = async (): Promise<void> => {
      if (loading) return
      store.PokerTables.activeTable?.setTutorialModalOpened(false)
      store.PokerTables.activeTable?.c?.userActionPerformed('secondHandEndingModal')
      await modals.closeTutorial?.current?.closeTutorial(true)
      secondRoundModalRef.current?.hide()
    }

    const joinPracticeTable = async() => {
      const { configId, buyInAmount, gameType, bigBlind, miniGameTypeId, coinType } = store.AppStaticConfigStore.cashGameConfig.practiceTableConfig || {}

      setLoading(true)
      await store.PokerTables.joinGameRequest(configId, buyInAmount, gameType, bigBlind, miniGameTypeId, coinType)
      setLoading(false)
    }

    const navigateToPracticeTable = (userClicked?: boolean): void => {
      const { tutorialScreenNo } = store.UserStore
      const { appLanguage } = store.AppStateStore
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_PRACTICE_CLICKED, store.AuthStore, {
        screen_number: tutorialScreenNo,
        hands_completed: 2,
        source: userClicked ? 'manual' : 'auto',
        language: appLanguage
      })

      joinPracticeTable()
      modals.closeTutorial?.current?.closeTutorial(false)
      hide()
      buttonAnimationRef.current?.resetAnimation()
    }

    const onClosePress = () => {
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_PRACTICE_MODAL_CLOSED, store.AuthStore, {
        hands_played: 2
      })
      hide()
    }

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <SwipeModal
        tag={'PokerTutorialSecondHandEndingModal'}
        ref={secondRoundModalRef}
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
          <CustomImage source={images.image_kudos} style={styles.Kudos} contentFit={'contain'} />
          <CustomText style={styles.SubTitle}>{translate('tutorial.allSetToPlay').toUpperCase()}</CustomText>
          <View style={styles.Image}>
            <CustomImage source={images.image_practice_poker} style={styles.PracticePokerImage} contentFit={'contain'} />
          </View>
          <View style={styles.ButtonContainer}>
            <CustomAnimatedButtonWithLottie
              showLottie={false}
              ref={buttonAnimationRef}
              loading={loading}
              onPress={navigateToPracticeTable}
              buttonStyle={styles.ButtonStyle}
              title={translate('tutorial.headToPracticeTable').toUpperCase()}
            />
          </View>
        </CustomLinearGradient>
      </SwipeModal>
    )
  })
)

PokerTutorialSecondHandEndingModal.displayName = 'PokerTutorialSecondHandEndingModal'
