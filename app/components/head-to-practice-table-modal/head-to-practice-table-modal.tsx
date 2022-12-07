import React, { forwardRef, useCallback, useRef } from 'react'
import { Text, View } from 'react-native'

import { CustomAnimatedButtonWithLottie, CustomFastImage, CustomImageBackground, SwipeModal, StatusBar } from '@components'
import { colors } from '@theme'

import { styles } from './head-to-practice-table-modal.styles'
import { observer } from 'mobx-react-lite'
import { images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { translate } from '@translate'
import { FREEROLL_PRACTICE_TABS } from '@constants'
import { useStores } from '@models'

interface HeadToPracticeTableProps {}

export const HeadToPracticeTableModal = observer(
  forwardRef((props: HeadToPracticeTableProps, ref) => {
    const navigation = useNavigation()
    const store = useStores()
    const buttonAnimationRef = useRef(null)

    const { headToPracticeGamesModalVisible, setHeadToPracticeGamesModalVisible } = store.UserStore

    useFocusEffect(
      useCallback(() => {
        if (headToPracticeGamesModalVisible) {
          buttonAnimationRef.current.animateButton()
        }
      }, [headToPracticeGamesModalVisible]),
    )

    const hide = useRef(() => {
      setHeadToPracticeGamesModalVisible(false)
    }).current

    const navigateToPracticeTable = useRef((userClicked?: boolean) => {
      const { tutorialScreenNo, headToPracticeGamesModalVisible } = store.UserStore

      if (!headToPracticeGamesModalVisible) {
        return
      }

      trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_SKIPPED_COMPLETED, store.AuthStore, {
        screenNumber: tutorialScreenNo,
        source: userClicked ? 'manual' : 'auto'
      })
      hide()
      navigation.navigate('HomePracticeGames', { tab: FREEROLL_PRACTICE_TABS.practice.name })
      buttonAnimationRef.current.resetAnimation()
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
            <CustomImageBackground source={images['image_background_tutorial_0']} style={styles.ImageBackground}>
              <CustomFastImage source={images['image_desk_tutorial_0']} style={styles.TableBackground} resizeMode="contain" />
              <View style={styles.ImagesContainer}>
                <CustomFastImage source={images['image_congratulations']} style={styles.CongratulationsImage} resizeMode={'contain'} />
                <CustomFastImage source={images['image_chips_bag']} style={styles.ChipsBagImage} resizeMode={'contain'} />
                <CustomFastImage source={images['image_5_lac_chips']} style={styles.FiveLacChipsImage} resizeMode={'contain'} />
                <View style={styles.AutoCreditedTextContainer}>
                  <Text style={styles.PracticeChipsText}>{translate('tutorial.chipsAutoCredited')}</Text>
                  <CustomFastImage source={images['image_tick']} style={styles.TickImage} resizeMode={'contain'} />
                </View>
                <CustomAnimatedButtonWithLottie
                  ref={buttonAnimationRef}
                  onPress={navigateToPracticeTable}
                  title={translate('tutorial.headToPracticeTable').toUpperCase()}
                />
                <Text style={styles.ChipsCreditedText}>{translate('tutorial.5LacChipsCredited')}</Text>
              </View>
            </CustomImageBackground>
          </View>
        </SwipeModal>
      </>
    )
  }),
)
