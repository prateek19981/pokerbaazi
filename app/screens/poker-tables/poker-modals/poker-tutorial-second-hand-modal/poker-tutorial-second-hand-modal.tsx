import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, SwipeModal } from '@components'
import { colors } from '@theme'

import { styles } from './poker-tutorial-second-hand-modal.styles'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'

interface PokerTutorialSecondHandModalProps {
  table?: any
  modals?: any
}

export const PokerTutorialSecondHandModal = observer(
  forwardRef((props: PokerTutorialSecondHandModalProps, ref) => {
    const { table, modals } = props
    const store = useStores()
    const secondRoundModalRef = useRef(null)
    const [loading, setLoading] = useState(false)

    const show = useRef(() => {
      const { setTutorialModalOpened } = store.PokerTables?.activeTable || {}
      const { appLanguage } = store.AppStateStore
      setTutorialModalOpened(true)
      secondRoundModalRef.current?.show()
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_COMPLETED, store.AuthStore, {
        hands_completed: 1,
        language: appLanguage,
      })
    }).current

    const hide = () => {
      if (loading) return
      const { setTutorialModalOpened } = store.PokerTables?.activeTable || {}
      setTutorialModalOpened(false)
      table.c.onPressFirstHandModalButtonClick()
      secondRoundModalRef.current?.hide()
    }

    const joinPracticeTable = async () => {
      const { configId, buyInAmount, gameType, bigblind, miniGameType, coinType } =
        store.AppStaticConfigStore.cashGameConfig.practiceTableConfig

      store.PokerTables.setShowTutorialErrorMessage(false)
      setLoading(true)
      await store.PokerTables.joinGameRequest(configId, buyInAmount, gameType, bigblind, miniGameType, coinType)
      setLoading(false)
    }

    const navigateToPracticeGames = async () => {
      const { tutorialScreenNo } = store.UserStore
      const { appLanguage } = store.AppStateStore
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_PRACTICE_CLICKED, store.AuthStore, {
        screen_number: tutorialScreenNo,
        hands_completed: 1,
        source: 'manual',
        language: appLanguage,
      })
      await joinPracticeTable()
      modals.closeTutorial?.current?.closeTutorial(true, false)
      hide()
    }

    const continueTutorial = () => {
      const { tutorialScreenNo } = store.UserStore
      hide()
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_CONTINUE_SECOND_HAND, store.AuthStore, {
        screen_number: tutorialScreenNo,
      })
    }

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <SwipeModal
        tag={'PokerTutorialSecondHandModal'}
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
        <View style={styles.Container}>
          <CustomTouchableOpacity style={styles.CloseButtonContainer} onPress={hide}>
            <CustomImage source={images['image_close']} style={styles.CloseButton} />
          </CustomTouchableOpacity>
          <CustomText style={styles.Title}>{translate('tutorial.congratulations').toUpperCase()}</CustomText>
          <CustomText style={styles.SubTitle}>{translate('tutorial.nowStartPlaying')}</CustomText>
          <View style={styles.Image}>
            <CustomImage source={images['image_practice_poker']} style={styles.PracticePokerImage} resizeMode={'contain'} />
          </View>
          <CustomTouchableOpacity style={[styles.ButtonContainer, styles.GreenButton]} onPress={navigateToPracticeGames}>
            {loading ? (
              <View style={styles.LoadingContainer}>
                <CustomText style={styles.LoadingText}>{translate('tutorial.loading')}</CustomText>
                <ActivityIndicator color={colors.palette.white} />
              </View>
            ) : (
              <CustomText style={styles.AnotherRound}>{translate('tutorial.playPracticeGames').toUpperCase()}</CustomText>
            )}
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.ButtonContainer} onPress={continueTutorial}>
            <CustomText style={styles.AnotherRound}>{translate('tutorial.playAnotherRound').toUpperCase()}</CustomText>
          </CustomTouchableOpacity>
        </View>
      </SwipeModal>
    )
  }),
)
