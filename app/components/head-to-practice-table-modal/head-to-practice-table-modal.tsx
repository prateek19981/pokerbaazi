import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomAnimatedButtonWithLottie, CustomImage, CustomImageBackground, SwipeModal, StatusBar } from '@components'
import { colors } from '@theme'

import { styles } from './head-to-practice-table-modal.styles'
import { observer } from 'mobx-react-lite'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useFocusEffect } from '@react-navigation/native'
import { translate } from '@translate'
import { GAME_TYPE } from '@constants'
import { useStores } from '@models'

export const HeadToPracticeTableModal = observer(() => {
  const store = useStores()
  const buttonAnimationRef = useRef(null)
  const [loading, setLoading] = useState(false)

  const { headToPracticeGamesModalVisible } = store.UserStore
  const { appLanguage } = store.AppStateStore

  useFocusEffect(
    useCallback(() => {
      if (headToPracticeGamesModalVisible) {
        buttonAnimationRef.current?.animateButton()
      }
    }, [headToPracticeGamesModalVisible]),
  )

  useEffect(() => {
    if (headToPracticeGamesModalVisible) {
      trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_COMPLETED, store.AuthStore, {
        hands_completed: 2,
        language: appLanguage
      })
    }
  }, [headToPracticeGamesModalVisible])

  const hide = useRef(() => {
    store.UserStore.setHeadToPracticeGamesModalVisible(false)
  }).current

  const joinPracticeTable = async() => {
    const { configId, buyInAmount, gameType, bigblind, miniGameType, coinType } = store.AppStaticConfigStore.cashGameConfig.practiceTableConfig

    setLoading(true)
    await store.PokerTables.joinGameRequest(configId, buyInAmount, gameType, bigblind, miniGameType, coinType)
    setLoading(false)
  }

  const navigateToPracticeTable = useRef(async(userClicked?: boolean) => {
    const { tutorialScreenNo, headToPracticeGamesModalVisible } = store.UserStore
    const { appLanguage } = store.AppStateStore

    if (!headToPracticeGamesModalVisible) {
      return
    }

    trackEventCleverTap(TRACK_EVENTS.INTERACTIVE_TUTORIAL_PRACTICE_CLICKED, store.AuthStore, {
      screen_number: tutorialScreenNo,
      hands_completed: 2,
      source: userClicked ? 'manual' : 'auto',
      language: appLanguage
    })

    await joinPracticeTable()
    hide()
    buttonAnimationRef.current?.resetAnimation()
  }).current

  if (!headToPracticeGamesModalVisible) {
    return null
  }

  return (
      <>
        <StatusBar hidden />

        <SwipeModal
          tag={'HeadToPracticeTableModal'}
          isVisible={true}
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
              <CustomImage source={images['image_desk_tutorial_1']} style={styles.TableBackground} resizeMode="contain" />
              <CustomImage source={images['image_practice_poker']} style={styles.PracticePokerImage} resizeMode={'contain'} />
              <View style={styles.ButtonContainer}>
                <CustomAnimatedButtonWithLottie
                  ref={buttonAnimationRef}
                  loading={loading}
                  onPress={navigateToPracticeTable}
                  title={translate('tutorial.headToPracticeTable').toUpperCase()}
                />
              </View>
            </CustomImageBackground>
          </View>
        </SwipeModal>
      </>
  )
})
