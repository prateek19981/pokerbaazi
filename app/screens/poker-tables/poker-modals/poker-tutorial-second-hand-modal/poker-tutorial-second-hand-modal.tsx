import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { Text, View } from 'react-native'

import { CustomFastImage, CustomImage, CustomTouchableOpacity, SwipeModal } from '@components'
import { colors } from '@theme'

import { styles } from './poker-tutorial-second-hand-modal.styles'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { FREEROLL_PRACTICE_TABS } from '@constants'
import { useStores } from '@models'

interface PokerTutorialSecondHandModalProps {
  table?: any
  modals? : any
}

export const PokerTutorialSecondHandModal = observer(
  forwardRef((props: PokerTutorialSecondHandModalProps, ref) => {
    const { table, modals } = props
    const store = useStores()
    const navigation = useNavigation()
    const secondRoundModalRef = useRef(null)

    const show = useRef(() => {
      const { setTutorialModalOpened } = store.PokerTables?.activeTable || {}
      const { appLanguage } = store.AppStateStore
      setTutorialModalOpened(true)
      secondRoundModalRef.current?.show()
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_COMPLETED, store.AuthStore, {
        hands_completed: 1,
        language: appLanguage
      })
    }).current

    const hide = useRef(() => {
      const { setTutorialModalOpened } = store.PokerTables?.activeTable || {}
      setTutorialModalOpened(false)
      table.c.onPressFirstHandModalButtonClick()
      secondRoundModalRef.current?.hide()
    }).current

    const navigateToPracticeGames = () => {
      const { tutorialScreenNo } = store.UserStore
      const { appLanguage } = store.AppStateStore
      hide()
      modals.closeTutorial?.current?.closeTutorial({ tutorialClosedManually: true })
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_PRACTICE_CLICKED, store.AuthStore, {
        screen_number: tutorialScreenNo,
        hands_completed: 1,
        source: 'manual',
        language: appLanguage,
      })
      navigation.navigate('HomePracticeGames', { tab: FREEROLL_PRACTICE_TABS.practice.name })
    }

    const continueTutorial = () => {
      const { tutorialScreenNo } = store.UserStore
      hide()
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_CONTINUE_SECOND_HAND, store.AuthStore, {
        screen_number: tutorialScreenNo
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
          <Text style={styles.Title}>{translate('tutorial.congratulations').toUpperCase()}</Text>
          <Text style={styles.SubTitle}>{translate('tutorial.nowStartPlaying')}</Text>
          <View style={styles.Image}>
            <CustomFastImage source={images['image_practice_poker']} style={styles.PracticePokerImage} resizeMode={'contain'} />
          </View>
          <CustomTouchableOpacity style={[styles.ButtonContainer, styles.GreenButton]} onPress={navigateToPracticeGames}>
            <Text style={styles.AnotherRound}>{translate('tutorial.playPracticeGames').toUpperCase()}</Text>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.ButtonContainer} onPress={continueTutorial}>
            <Text style={styles.AnotherRound}>{translate('tutorial.playAnotherRound').toUpperCase()}</Text>
          </CustomTouchableOpacity>
        </View>
      </SwipeModal>
    )
  }),
)
