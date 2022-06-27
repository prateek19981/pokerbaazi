import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { Device, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'

import { CustomButton } from '../custom-button'
import { CustomImage } from '../custom-image'
import { SwipeModal } from '../swipe-modal'
import { ProgressBar } from '../progress-bar'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { makeStyles } from './how-to-play-poker-modal.styles'

interface HowToPlayPokerModalProps {}

const data = [
  { imageSource: images['image_poker_learning_1'], showProgress: true },
  { imageSource: images['image_poker_learning_2'], showProgress: true },
  { imageSource: images['image_poker_learning_3'], showProgress: true },
  { imageSource: images['image_poker_learning_4'], showProgress: true },
  { imageSource: images['image_poker_learning_5'], showProgress: true },
  { imageSource: images['image_poker_learning_6'], showProgress: true },
  { imageSource: images['image_poker_learning_7'], showProgress: true },
  { imageSource: images['image_poker_learning_8'], showProgress: true },
  { imageSource: images['image_poker_learning_9'], showProgress: false },
]

const HowToPlayPoker: React.FunctionComponent<HowToPlayPokerModalProps> = observer(() => {

  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { showHowToPlayPokerModal } = store.AppStateStore

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const imageRefs = useRef([]).current

  const progress = Math.round(100 / data.length) * (currentImageIndex)

  const currentItem = data[currentImageIndex]
  const isFirstItem = currentImageIndex === 0
  const isSecondImage = currentImageIndex === 1
  const isLastItem = currentImageIndex === data.length - 1

  const onPreviousPress = useCallback(() => {
    if (currentImageIndex) {
      setCurrentImageIndex(currentImageIndex - 1)
    }
  }, [currentImageIndex])

  const onNextPress = useCallback(() => {
    if (currentImageIndex < data.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1)
    }
  }, [currentImageIndex])

  const closeTutorial = useRef(() => {
    store.AppStateStore.setShowHowToPlayPokerModal(false)
    setCurrentImageIndex(0)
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
      trackEventCleverTap(TRACK_EVENTS.HOW_TO_PLAY_POKER_CLICKED, store.AuthStore)
    }
  }, [showHowToPlayPokerModal])

  useEffect(() => {
    imageRefs.forEach((item, index) => item.setNativeProps({ opacity: currentImageIndex === index ? 1 : 0 }))
  }, [currentImageIndex])

  const BackgroundImages = useMemo(() => {
    return data.map((item, index) => (
      <CustomImage key={`image-${index}`}
        ref={ref => { imageRefs[index] = ref }}
        source={item.imageSource}
        style={styles.ImageBackground}
        resizeMode={'contain'}
      />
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

        {BackgroundImages}

        <View style={styles.InnerContainer}>
          {
            currentItem.showProgress ? (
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
            onPress={closeTutorial}
          />
        </View>
        <>
          {
            isFirstItem ? (
              <View style={styles.FirstScreenButtonContainer}>
                <Text style={styles.SkipTutorial} onPress={closeTutorial}>Skip Tutorial</Text>
                <CustomTouchableOpacity style={styles.StartLearnButton} onPress={onStartLearnPress}>
                  <CustomImage source={images['learn_and_earn_button']} width={151} height={40} />
                </CustomTouchableOpacity>
              </View>
            ) : isLastItem ? (
              <CustomButton
                containerStyle={styles.LastScreenButton}
                onPress={onOpenTablesPress}
                title={'HEAD OVER TO THE TABLES'}
                titleStyle={styles.LastScreenButtonText}
              />
            ) : (
              <><View style={styles.SlideButtonContainer}>
                <Icon
                  onPress={onPreviousPress}
                  name={'play-circle'}
                  size={30}
                  color={colors.palette.whiteE1}
                  style={styles.PreviousButton}
                />
                <Icon onPress={onNextPress} name={'play-circle'} size={30} color={colors.palette.green30} />
              </View>
                <View style={styles.SlideButtonTextContainer}>
                  {isSecondImage ? (
                    <>
                      <CustomImage
                        source={images['image_poker_learning_previous']}
                        height={43.15}
                        width={76}
                      />
                      <CustomImage source={images['image_poker_learning_next']} height={43.15} width={75} />
                    </>
                  ) : null}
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
