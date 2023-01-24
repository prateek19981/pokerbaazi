import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { Text, View } from 'react-native'

import { CustomAnimatedButtonWithLottie, CustomFastImage, CustomImage, CustomTouchableOpacity, SwipeModal } from '@components'
import { colors } from '@theme'

import { styles } from './poker-tutorial-second-hand-modal.styles'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { images } from '@utils'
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
      setTutorialModalOpened(true)
      secondRoundModalRef.current?.show()
    }).current

    const hide = useRef(() => {
      const { setTutorialModalOpened } = store.PokerTables?.activeTable || {}
      setTutorialModalOpened(false)
      table.c.onPressFirstHandModalButtonClick()
      secondRoundModalRef.current?.hide()
    }).current

    const navigateToPracticeGames = () => {
      hide()
      modals.closeTutorial?.current?.closeTutorial()
      navigation.navigate('HomePracticeGames', { tab: FREEROLL_PRACTICE_TABS.practice.name })
    }

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <SwipeModal
        tag={'PokerTutorialSecondHandModal'}
        ref={secondRoundModalRef}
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
          <CustomTouchableOpacity style={styles.ButtonContainer} onPress={hide}>
            <Text style={styles.AnotherRound}>{translate('tutorial.playAnotherRound').toUpperCase()}</Text>
          </CustomTouchableOpacity>
        </View>
      </SwipeModal>
    )
  }),
)
