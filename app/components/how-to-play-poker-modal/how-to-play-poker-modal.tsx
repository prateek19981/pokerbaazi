import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { Device, images, TRACK_EVENTS, trackCustomEvent, trackEventCleverTap } from '@utils'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'

import { CustomButton } from '../custom-button'
import { CustomImage } from '../custom-image'
import { SwipeModal } from '../swipe-modal'
import { ProgressBar } from '../progress-bar'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { makeStyles } from './how-to-play-poker-modal.styles'
import { ResizeMode } from 'react-native-fast-image'

interface HowToPlayPokerModalProps {}

const data = [
  {
    imageSource: images['tutorial_page_hand_ranking'],
    headerSource: images['tutorial_page_hand_ranking_header'],
    backgroundSource: images['tutorial_page_hand_ranking_bg'],
    resizeMode: 'contain'
  },
  {
    imageSource: images['tutorial_page_1'],
    backgroundSource: images['tutorial_page_table_bg'],
    resizeMode: 'contain'
  },
  {
    imageSource: images['tutorial_page_2'],
    backgroundSource: images['tutorial_page_table_bg'],
    resizeMode: 'contain'
  },
  {
    imageSource: images['tutorial_page_3'],
    backgroundSource: images['tutorial_page_table_bg'],
    resizeMode: 'contain'
  },
  {
    imageSource: images['tutorial_page_4'],
    backgroundSource: images['tutorial_page_table_bg'],
    resizeMode: 'contain'
  },
  {
    imageSource: images['tutorial_page_5'],
    backgroundSource: images['tutorial_page_table_bg'],
    resizeMode: 'contain'
  },
  {
    imageSource: images['tutorial_page_6'],
    backgroundSource: images['tutorial_page_table_bg'],
    resizeMode: 'contain'
  },
  {
    imageSource: images['tutorial_page_7'],
    backgroundSource: images['tutorial_page_table_bg'],
    resizeMode: 'contain'
  },
  {
    imageSource: images['tutorial_page_8'],
    resizeMode: 'cover'
  },
]

const HowToPlayPoker: React.FunctionComponent<HowToPlayPokerModalProps> = observer(() => {

  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { showHowToPlayPokerModal } = store.AppStateStore

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const tutorialRefs = useRef([]).current
  const currentImageIndexRef = useRef(0)

  const progress = Math.round(100 / data.length) * (currentImageIndex)

  const isFirstItem = currentImageIndex === 0
  const isSecondImage = currentImageIndex === 1
  const isLastItem = currentImageIndex === data.length - 1

  const onPreviousPress = useCallback(() => {
    if (currentImageIndex) {
      setCurrentImageIndex(currentImageIndex - 1)
      currentImageIndexRef.current = currentImageIndexRef.current - 1
    }
  }, [currentImageIndex])

  const onNextPress = useCallback(() => {
    if (currentImageIndex < data.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1)
      currentImageIndexRef.current = currentImageIndexRef.current + 1
    }
  }, [currentImageIndex])

  const closeTutorial = useRef(() => {
    store.AppStateStore.setShowHowToPlayPokerModal(false)
  }).current

  const onSkipPress = useRef(() => {
    closeTutorial()
    const eventData = { screenNumber: currentImageIndexRef.current }
    trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_POKER_SKIPPED, store.AuthStore, eventData)
    trackCustomEvent(TRACK_EVENTS.HOW_TO_PLAY_POKER_SKIPPED, store.AuthStore, eventData)
  }).current

  const onOpenTablesPress = useRef(() => {
    closeTutorial()
    navigation.navigate('HomePracticeGames', { tab: 'TAB2' })
  }).current

  const onStartLearnPress = useRef(() => {
    setCurrentImageIndex(1)
  }).current

  useEffect(() => {
    if (store.AppStateStore.showInitialHowToPlayPoker) {
      store.AppStateStore.setShowHowToPlayPokerModal(true)
      store.AppStateStore.setShowInitialHowToPlayPoker(false)
    }
  }, [])

  useEffect(() => {
    if (showHowToPlayPokerModal) {
      setCurrentImageIndex(0)
    }
  }, [showHowToPlayPokerModal])

  useEffect(() => {
    tutorialRefs.forEach((item, index) => item.setNativeProps({ opacity: currentImageIndex === index ? 1 : 0 }))
  }, [currentImageIndex])

  const TutorialComponent = useMemo(() => {
    return data.map((item, index) => (
      <View style={styles.ImageContainer} key={`tutorial-${index}`} ref={ref => { tutorialRefs[index] = ref }}>
        {
          item.backgroundSource ? (
            <CustomImage
              source={item.backgroundSource}
              style={styles.ImageBackground}
              resizeMode={'cover'}
            />
          ) : null
        }
        {
          item.headerSource ? (
            <CustomImage
              source={item.headerSource}
              style={styles.ImageHeader}
              resizeMode={'cover'}
            />
          ) : null
        }
        {
          item.imageSource ? (
            <CustomImage key={`background-${index}`}
              source={item.imageSource}
              style={styles.ImageBackground}
              resizeMode={item.resizeMode as ResizeMode}
            />
          ) : null
        }
      </View>
    ))
  }, [])

  return (
    <SwipeModal
      showHeader={false}
      enableSwipe={false}
      isVisible={showHowToPlayPokerModal}
      modalStyle={styles.Modal}
      animationOffset={-450}
    >
      <View style={styles.Container}>

        {TutorialComponent}

        <View style={styles.InnerContainer}>
          {
            (!isLastItem && !isFirstItem) ? (
              <ProgressBar
                progress={progress}
                width={Device.screenWidth}
                style={styles.ProgressBar}
                progressStyle={styles.ProgressDone}
              />
            ) : null
          }

          <Icon
            name={'header-cross'}
            size={24}
            color={colors.palette.greyBDB}
            style={styles.CrossIcon}
            onPress={onSkipPress}
          />
        </View>
        <>
          {
            isFirstItem ? (
              <View style={styles.FirstScreenButtonContainer}>
                <Text style={styles.SkipTutorial} onPress={onSkipPress}>Skip Tutorial</Text>
                <CustomTouchableOpacity style={styles.StartLearnButton} onPress={onStartLearnPress}>
                  <CustomImage source={images['learn_and_earn_button']} width={151} height={40} />
                </CustomTouchableOpacity>
              </View>
            ) : isLastItem ? (
              <CustomButton
                containerStyle={styles.LastScreenButton}
                onPress={onOpenTablesPress}
                title={'HEAD OVER TO THE PRACTICE TABLES'}
                titleStyle={styles.LastScreenButtonText}
              />
            ) : (
              <>
                <View style={styles.SlideButtonContainer}>
                  <CustomTouchableOpacity onPress={onPreviousPress} style={styles.SlideButtonInnerContainer}>
                    <Icon
                      name={'play-circle'}
                      size={30}
                      color={colors.palette.whiteE1}
                      style={styles.PreviousButton}
                    />
                  </CustomTouchableOpacity>
                  <CustomTouchableOpacity onPress={onNextPress} style={styles.SlideButtonInnerContainer}>
                    <Icon name={'play-circle'} size={30} color={colors.palette.green30} />
                  </CustomTouchableOpacity>
              </View>
                <View style={styles.SlideButtonTextContainer}>
                  {
                    isSecondImage ? (
                      <>
                        <CustomImage source={images['image_poker_learning_previous']} height={43.15} width={76} />
                        <CustomImage source={images['image_poker_learning_next']} height={43.15} width={75} />
                      </>
                    ) : null
                  }
                </View>
              </>
            )
          }
        </>
      </View>
    </SwipeModal>
  )
})

export const HowToPlayPokerModal = React.memo(HowToPlayPoker)
