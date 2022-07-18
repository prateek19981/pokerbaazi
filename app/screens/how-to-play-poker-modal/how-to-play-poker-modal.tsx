import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { Device, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'

import { CustomButton } from '../../components/custom-button'
import { CustomImage } from '../../components/custom-image'
import { ProgressBar } from '../../components/progress-bar'
import { CustomTouchableOpacity } from '../../components/custom-touchable-opacity'

import { makeStyles } from './how-to-play-poker-modal.styles'
import { ResizeMode } from 'react-native-fast-image'
import { FREEROLL_PRACTICE_TABS } from '@constants'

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

const HowToPlayPoker: React.FunctionComponent<HowToPlayPokerModalProps> = observer((props:any) => {

  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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

  const closeTutorial = useRef((isSkipping) => {
    if (isSkipping) {
      const eventData = { screenNumber: currentImageIndexRef.current }
      trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_SKIPPED, store.AuthStore, eventData)
      trackCustomEventFirebase(TRACK_EVENTS.HOW_TO_PLAY_SKIPPED, store.AuthStore, eventData)
    } else {
      trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_COMPLETED, store.AuthStore)
      trackCustomEventFirebase(TRACK_EVENTS.HOW_TO_PLAY_COMPLETED, store.AuthStore)
    }
    navigation.goBack()
  }).current

  const onSkipPress = () => {
    closeTutorial(!isLastItem)
  }

  const onOpenTablesPress = useRef(() => {
    closeTutorial(false)
    navigation.navigate('HomePracticeGames', { tab: FREEROLL_PRACTICE_TABS.practice.name })
  }).current

  const onStartLearnPress = useRef(() => {
    setCurrentImageIndex(1)
  }).current

  useEffect(() => {
    tutorialRefs.forEach((item, index) => item.setNativeProps({ opacity: currentImageIndex === index ? 1 : 0 }))
  }, [currentImageIndex])

  useEffect(() => {
    const source = props?.route?.params?.source || 'DEFAULT_NAVIGATION'

    trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_STARTED, store.AuthStore, { source })
    trackCustomEventFirebase(TRACK_EVENTS.HOW_TO_PLAY_STARTED, store.AuthStore, { source })
    return () => {
      if (!isLastItem) {
        const eventData = { screenNumber: currentImageIndexRef.current }
        trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_SKIPPED, store.AuthStore, eventData)
        trackCustomEventFirebase(TRACK_EVENTS.HOW_TO_PLAY_SKIPPED, store.AuthStore, eventData)
      }
    }
  }, [])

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
              <CustomTouchableOpacity style={styles.StartLearnButton} onPress={onStartLearnPress}>
                <CustomImage source={images['start_tutorial']} width={333} height={52} />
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

                <CustomTouchableOpacity onPress={onPreviousPress} style={styles.SlideButtonInnerContainer} debounceDelay={0}>
                  <Icon name={'play-circle'} size={30} color={colors.palette.whiteE1} style={styles.PreviousButton} />
                </CustomTouchableOpacity>

                <CustomTouchableOpacity onPress={onNextPress} style={styles.SlideButtonInnerContainer} debounceDelay={0}>
                  <Icon name={'play-circle'} size={30} color={colors.palette.green30} />
                </CustomTouchableOpacity>

            </View>
              <View style={styles.SlideButtonTextContainer}>
                {
                  isSecondImage ? (
                    <>
                      <CustomTouchableOpacity onPress={onPreviousPress} debounceDelay={0}>
                      <CustomImage source={images['image_poker_learning_previous']} height={43.15} width={76} />
                      </CustomTouchableOpacity>
                      <CustomTouchableOpacity onPress={onNextPress} debounceDelay={0}>
                      <CustomImage source={images['image_poker_learning_next']} height={43.15} width={75} />
                      </CustomTouchableOpacity>
                    </>
                  ) : null
                }
              </View>
            </>
          )
        }
      </>
    </View>
  )
})

export const HowToPlayPokerModal = React.memo(HowToPlayPoker)
