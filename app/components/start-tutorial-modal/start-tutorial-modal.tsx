import React, { forwardRef, useCallback, useRef } from 'react'
import { Text, View } from 'react-native'

import {
  CustomAnimatedButtonWithLottie,
  CustomFastImage,
  CustomImageBackground,
  CustomTouchableOpacity,
  SwipeModal,
  StatusBar,
} from '@components'
import { colors } from '@theme'

import { styles } from './start-tutorial-modal.styles'
import { observer } from 'mobx-react-lite'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { translate } from '@translate'
import { useStores } from '@models'
import { LOBBY_ID } from '@constants'

interface StartTutorialModalProps {}

export const StartTutorialModal = observer(
  forwardRef((props: StartTutorialModalProps, ref) => {
    const navigation = useNavigation()
    const store = useStores()
    const buttonAnimationRef = useRef(null)

    const { isStartTutorialVisible, setIsStartTutorialVisible } = store.UserStore

    useFocusEffect(
      useCallback(() => {
        if (isStartTutorialVisible) {
          buttonAnimationRef.current.animateButton()
        }
      }, [isStartTutorialVisible]),
    )

    const hide = useRef(() => {
      setIsStartTutorialVisible(false)
      buttonAnimationRef.current.resetAnimation()
    }).current

    const startTutorial = useRef((userClicked?: boolean) => {
      const { tutorialScreenNo, isStartTutorialVisible } = store.UserStore

      if (!isStartTutorialVisible) {
        return
      }

      trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_STARTED_IT, store.AuthStore, {
        source: userClicked ? 'manual' : 'auto',
        screenNumber: tutorialScreenNo,
      })
      hide()
      navigation.navigate('PokerTableMain', {
        openTableIds: [
          {
            id: 'Tutorial',
            roomId: 'Tutorial',
            serverAddress: '',
            lobbyId: LOBBY_ID.TUTORIAL,
            gameId: 1,
            uniquePlayerId: 100,
            zoomConfigId: 1,
            numberOfSeats: 3,
            isSitOutDummyTable: false,
            isDummy: true,
            showTutorial: true,
          },
        ],
        disableAnimation: true,
      })
      navigation.dispatch(StackActions.popToTop())
    }).current

    if (!isStartTutorialVisible) {
      return null
    }

    return (
      <>
        <StatusBar hidden />

        <SwipeModal
          tag={'StartTutorialModal'}
          isVisible={true}
          onBackdropPress={hide}
          onModalHide={hide}
          animationOffset={-500}
          modalStyle={styles.Modal}
          showHeader={false}
          avoidKeyboard={true}
          keyboardVerticalOffset={-140}
          enableSwipe={false}
          backdropColor={colors.transparent}
          slideDirection={'bottom'}
        >
          <View style={styles.ModalBackground}>
            <CustomImageBackground source={images['image_background_tutorial_0']} style={styles.ImageBackground}>
              <CustomFastImage source={images['image_desk_tutorial_0']} style={styles.TableBackground} resizeMode="contain" />
              <CustomTouchableOpacity onPress={hide} style={styles.CloseImageContainer}>
                <CustomFastImage source={images['image_close']} style={styles.CloseImage} />
              </CustomTouchableOpacity>
              <View style={styles.ImagesContainer}>
                <CustomFastImage source={images['image_narrator_bitmoji']} style={styles.NarratorImage} resizeMode={'contain'} />
                <CustomFastImage source={images['image_learn_poker']} style={styles.LearnPokerImage} resizeMode={'contain'} />
                <View style={styles.NumberOfPlayersContainer}>
                  <CustomFastImage source={images['image_lightbulb']} style={styles.LighbulbImage} resizeMode={'contain'} />
                  <View>
                    <Text style={styles.NumberOfPlayersText}>{translate('tutorial.benefitedMoreThan')}</Text>
                    <Text style={styles.NumberOfPlayersText}>{translate('tutorial.totalPlayes')}</Text>
                  </View>
                </View>
                <View style={styles.ButtonContainer}>
                  <CustomAnimatedButtonWithLottie
                    ref={buttonAnimationRef}
                    onPress={startTutorial}
                    title={translate('tutorial.startTutorial').toUpperCase()}
                  />
                  <CustomTouchableOpacity style={styles.Flex} onPress={hide}>
                    <Text style={styles.ProText}>{translate('tutorial.iamPro')}</Text>
                    <CustomFastImage style={styles.ArrowForward} source={images['image_arrow_forward']}></CustomFastImage>
                  </CustomTouchableOpacity>
                </View>
              </View>
            </CustomImageBackground>
          </View>
        </SwipeModal>
      </>
    )
  }),
)
