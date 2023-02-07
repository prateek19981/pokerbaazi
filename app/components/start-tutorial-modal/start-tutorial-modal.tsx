import React, { useCallback, useRef } from 'react'
import { Text, View, Alert } from 'react-native'
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomAnimatedButtonWithLottie,
  CustomFastImage,
  CustomImageBackground,
  CustomTouchableOpacity,
  SwipeModal,
  StatusBar,
  Switch,
  CustomLottieView,
} from '@components'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'
import { LOBBY_ID } from '@constants'

import { styles } from './start-tutorial-modal.styles'
import arrowLottie from './assets/arrowRight.json'
import { AppLanguage } from '../../models/app-state'

export const StartTutorialModal = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const buttonAnimationRef = useRef(null)

  const { isStartTutorialVisible, setStartTutorialVisible, appLanguage } = store.AppStateStore

  useFocusEffect(
    useCallback(() => {
      if (isStartTutorialVisible) {
        buttonAnimationRef.current?.animateButton()
      }
    }, [isStartTutorialVisible]),
  )

  const hide = useRef(() => {
    setStartTutorialVisible(false)
    buttonAnimationRef.current?.resetAnimation()
  }).current

  const startTutorial = useRef((userClicked?: boolean) => {
    const { isStartTutorialVisible, setTutorialClosed, isTutorialClosed, appLanguage } = store.AppStateStore
    const { tutorialScreenNo } = store.UserStore

    if (isTutorialClosed || !store.AppStaticConfigStore?.tutorialEnableConfig?.enableTutorial) {
      return
    }

    if (store.PokerTables.openTables.length) {
      Alert.alert(translate(`tutorial.alreadyJoined`), translate(`tutorial.alreadyActiveTable`), [
        { text: translate(`commonMessages.continue`), onPress: () => {} },
      ])
      return
    }

    if (!isStartTutorialVisible) {
      setStartTutorialVisible(false)
      return
    }

    trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_STARTED, store.AuthStore, {
      source: userClicked ? 'manual' : 'auto',
      screen_number: tutorialScreenNo,
      language: appLanguage
    })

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
    if (store.NavigationState.currentRouteName !== 'Home') {
      navigation.dispatch(StackActions.popToTop())
    }
    buttonAnimationRef.current?.resetAnimation()
    setTutorialClosed(true)
  }).current

  const onToggleSwitchHandler = useCallback(() => {
    const eventParams = {
      currentLanguage: store.AppStateStore?.appLanguage,
      newLanguage: ''
    }
    store?.AppStateStore?.toggleAppLanguage()
    eventParams.newLanguage = store.AppStateStore?.appLanguage
    trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_LANGUAGE_CHANGED, store.AuthStore, eventParams)
  }, [appLanguage])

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
          <CustomImageBackground source={images['image_background_tutorial_1']} style={styles.ImageBackground}>
            <CustomFastImage source={images['image_desk_tutorial_1']} style={styles.TableBackground} resizeMode="contain" />
            <CustomTouchableOpacity onPress={hide} style={styles.CloseImageContainer}>
              <CustomFastImage source={images['image_close']} style={styles.CloseImage} />
            </CustomTouchableOpacity>
            <View style={styles.ImagesContainer}>
              <CustomFastImage source={images['image_narrator_bit_emoji']} style={styles.NarratorImage} resizeMode={'contain'} />
              <CustomFastImage source={images['image_learn_poker']} style={styles.LearnPokerImage} resizeMode={'contain'} />
              <View style={styles.NumberOfPlayersContainer}>
                <CustomFastImage source={images['image_light_bulb']} style={styles.LightBulbImage} resizeMode={'contain'} />
                <View>
                  <Text style={styles.NumberOfPlayersText}>{translate('tutorial.newPlayers')}</Text>
                  <Text style={styles.NumberOfPlayersText}>{translate('tutorial.helpful')}</Text>
                </View>
              </View>
              <View style={styles.LearnInHindi}>
                <CustomLottieView style={styles.ArrowLottie} source={arrowLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
                <Text style={styles.HindiText}>{translate('tutorial.learnInHindi')}</Text>
                <Switch value={appLanguage === AppLanguage.HINDI} onValueChange={onToggleSwitchHandler} style={styles.Switch} />
              </View>
              <View style={styles.ButtonContainer}>
                <CustomAnimatedButtonWithLottie
                  ref={buttonAnimationRef}
                  onPress={startTutorial}
                  title={translate('tutorial.startTutorial').toUpperCase()}
                />
              </View>
            </View>
          </CustomImageBackground>
        </View>
      </SwipeModal>
    </>
  )
})
