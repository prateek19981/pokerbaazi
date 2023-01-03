import React, { useCallback, useRef } from 'react'
import { Text, View } from 'react-native'
import { StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomAnimatedButtonWithLottie, CustomFastImage, CustomImageBackground, CustomTouchableOpacity, SwipeModal, StatusBar, Switch } from '@components'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'
import { LOBBY_ID } from '@constants'

import { styles } from './start-tutorial-modal.styles'

export const StartTutorialModal = observer(() => {

  const navigation = useNavigation()
  const store = useStores()
  const buttonAnimationRef = useRef(null)

  const { isStartTutorialVisible } = store.AppStateStore
  const { tutorialInHindi, setTutorialInHindi, setTutorialClosed } = store.AppStateStore

  useFocusEffect(
    useCallback(() => {
      if (isStartTutorialVisible) {
        buttonAnimationRef.current?.animateButton()
      }
    }, [isStartTutorialVisible]),
  )

  const hide = useRef(() => {
    setTutorialClosed(true)
    buttonAnimationRef.current?.resetAnimation()
  }).current

  const startTutorial = useRef((userClicked?: boolean) => {
    const { tutorialScreenNo, isStartTutorialVisible } = store.AppStateStore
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

  const onToggleSwitchHandler = () => {
    setTutorialInHindi(!tutorialInHindi)
  }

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
                <CustomFastImage source={images['image_narrator_bit_emoji']} style={styles.NarratorImage} resizeMode={'contain'} />
                <CustomFastImage source={images['image_learn_poker']} style={styles.LearnPokerImage} resizeMode={'contain'} />
                <View style={styles.NumberOfPlayersContainer}>
                  <CustomFastImage source={images['image_light_bulb']} style={styles.LightBulbImage} resizeMode={'contain'} />
                  <View>
                    <Text style={styles.NumberOfPlayersText}>{translate('tutorial.benefitedMoreThan')}</Text>
                    <Text style={styles.NumberOfPlayersText}>{translate('tutorial.totalPlayers')}</Text>
                  </View>
                </View>
                <View style={styles.LearnInHindi}>
                  <Text style={styles.HindiText}>{translate('tutorial.learnInHindi')}</Text>
                  <Switch value={tutorialInHindi} onValueChange={onToggleSwitchHandler}/>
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
})
