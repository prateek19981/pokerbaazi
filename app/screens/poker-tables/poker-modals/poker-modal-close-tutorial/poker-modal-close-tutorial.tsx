import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { Text, View } from 'react-native'

import { CustomImage, CustomTouchableOpacity, SwipeModal } from '@components'
import { colors } from '@theme'

import { styles } from './poker-modal-close-tutorial.styles'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { images } from '@utils'
import { LearningVideos } from './components/poker-modal-close-tutorial'
import { useStores } from '@models'
import { CommonActions, useNavigation } from '@react-navigation/native'

interface PokerModalCloseTutorialProps {}

export const PokerModalCloseTutorial = observer(
  forwardRef((props: PokerModalCloseTutorialProps, ref) => {
    const store = useStores()
    const navigation = useNavigation()
    const { learningVideos } = store.AppStaticConfigStore.tutorialConfig

    const closeTutorialRef = useRef(null)

    const goBack = useRef(() => {
      navigation.dispatch((state) => CommonActions.reset({ ...state, history: [] }))
      navigation.navigate('LobbyNavigator')
    }).current

    const show = useRef(() => {
      closeTutorialRef.current?.show()
    }).current

    const hide = useRef(() => {
      closeTutorialRef.current?.hide()
    }).current

    const closeTutorial = useRef(() => {
      const tableToExit = store.PokerTables.activeTable
      if (tableToExit) {
        tableToExit?.setTableExiting(true)
        goBack()
        store.PokerTables.exitTable(tableToExit, true)
      }
      hide()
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
          <Text style={styles.QuitText}>{translate('pokerTable.wantToQuit')}</Text>
          <Text style={styles.WatchTips}>{translate('pokerTable.learnFaster')}</Text>
          <LearningVideos videos={learningVideos} />
        </View>
        <View style={styles.LowerContainer}>
          <CustomTouchableOpacity style={styles.ButtonContainer} onPress={closeTutorial}>
            <Text style={styles.ContinueLaterText}>{translate('pokerTable.continueLater')}</Text>
          </CustomTouchableOpacity>
        </View>
      </SwipeModal>
    )
  }),
)
