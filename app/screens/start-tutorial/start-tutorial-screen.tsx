import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef } from 'react'
import { Alert, BackHandler, Keyboard, View } from 'react-native'

import {
  CustomAnimatedButtonWithLottie,
  CustomImage,
  CustomImageBackground,
  CustomImagePreload,
  CustomLottieView,
  CustomText,
  CustomTouchableOpacity,
  Switch
} from '@components'
import { LOBBY_ID } from '@constants'
import { useStores } from '@models'
import { translate } from '@translate'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'

import { AppLanguage } from '../../models/app-state'
import arrowLottie from './assets/arrowRight.json'
import { styles } from './start-tutorial-screen.styles'

export const TUTORIAL_START_SCREEN = 'TutorialStartScreen'

export const TutorialStartScreen = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const buttonAnimationRef = useRef(null)

  const { appLanguage } = store.AppStateStore

  const pauseThemeAudio = (pause: boolean) => {
    store.AudioPlayerStore.setForcePause(pause)
  }

  const hide = () => {
    store.setShowPendingAppModals()
    buttonAnimationRef.current?.resetAnimation()
    navigation.navigate('LobbyNavigator')
    // play audio player if start tutorial screen closes
    pauseThemeAudio(false)
    return true
  }

  useEffect(() => {
    // Preloading tutorial table theme beforehand
    CustomImagePreload([images.image_background_tutorial_1.uri, images.image_desk_tutorial_1.uri])
    // keyboard dismiss added in a particular case of signup -> auto read otp -> redirected to new user flow journey
    Keyboard.dismiss()
    buttonAnimationRef.current?.animateButton()
    const backHandler = BackHandler.addEventListener('hardwareBackPress', hide)
    // pause audio player if already playing
    pauseThemeAudio(true)
    return () => {
      backHandler.remove()
    }
  }, [])

  const startTutorial = (userClicked?: boolean) => {
    const { tutorialCompleted, appLanguage } = store.AppStateStore
    const { tutorialScreenNo } = store.UserStore

    if (tutorialCompleted || !store.AppStaticConfigStore?.tutorialEnableConfig?.enableTutorial) {
      return
    }

    if (store.PokerTables.openTables.length) {
      Alert.alert(translate(`tutorial.alreadyJoined`), translate(`tutorial.alreadyActiveTable`), [
        { text: translate(`commonMessages.continue`), onPress: () => {} },
      ])
      return
    }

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
          numberOfSeats: 5,
          isSitOutDummyTable: false,
          isDummy: true,
          showTutorial: true,
        },
      ],
      disableAnimation: true,
    })

    // Commented by Bhupendra to fix navigation transitions issue
    // Is this code required. To be removed after testing

    // if (store.NavigationState.currentRouteName !== 'Home') {
    //   navigation.dispatch(StackActions.popToTop())
    // }
    buttonAnimationRef.current?.resetAnimation()
    store.AppStateStore.setTutorialCompleted(true)

    trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_STARTED, store.AuthStore, {
      source: userClicked ? 'manual' : 'auto',
      screen_number: tutorialScreenNo,
      language: appLanguage,
    })
  }

  const onToggleSwitchHandler = useRef((isHindi: boolean) => {
    const newLanguage = isHindi ? AppLanguage.HINDI : AppLanguage.ENGLISH
    store.AppStateStore.setAppLanguage(newLanguage)
    const eventParams = { currentLanguage: store.AppStateStore.appLanguage, newLanguage }
    trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_LANGUAGE_CHANGED, store.AuthStore, eventParams)
  }).current

  const onClosePress = useRef(() => {
    const { appLanguage } = store.AppStateStore
    trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_CLOSED, store.AuthStore, { language: appLanguage })
    hide()
  }).current

  return (
    <CustomImageBackground source={images['image_start_tutorial_background']} style={styles.ImageBackground}>
      <CustomTouchableOpacity onPress={onClosePress} style={styles.CloseImageContainer}>
        <CustomImage source={images['image_close']} style={styles.CloseImage} />
      </CustomTouchableOpacity>

      <View style={styles.Container}>
        <View style={styles.LearnPokerContainer}>
          <CustomImage source={images['image_learn_poker']} style={styles.LearnPoker} contentFit={'contain'} />
          <CustomText style={styles.whilePlayingText}>WHILE PLAYING</CustomText>
        </View>
        <View style={styles.LearnInHindi}>
          <CustomLottieView style={styles.ArrowLottie} source={arrowLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
          <CustomText style={styles.HindiText}>{translate('tutorial.learnInHindi')}</CustomText>
          <Switch value={appLanguage === AppLanguage.HINDI} onValueChange={onToggleSwitchHandler} style={styles.Switch} />
        </View>
        <CustomAnimatedButtonWithLottie
          containerStyle={styles.ContainerStyle}
          ref={buttonAnimationRef}
          onPress={startTutorial}
          title={translate('tutorial.startTutorial').toUpperCase()}
          customDownArrowStyle={styles.customDownArrowStyle}
        />
      </View>
    </CustomImageBackground>
  )
})
