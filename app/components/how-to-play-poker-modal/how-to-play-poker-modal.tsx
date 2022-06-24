import React, { useEffect, useState } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { Device, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'

import { CustomButton } from '../custom-button'
import { CustomImage } from '../custom-image'
import { SwipeModal } from '../swipe-modal'

import { makeStyles } from './how-to-play-poker-modal.styles'
import { CustomImageBackground } from '../custom-image-background'
import { ProgressBar } from '../progress-bar'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

interface HowToPlayPokerModalProps {}

const HowToPlayPoker: React.FunctionComponent<HowToPlayPokerModalProps> = observer(() => {
  const store = useStores()
  const { showInitialHowToPlayPoker, isHowToPlayVisible } = store.AppStateStore
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [show, setShow] = useState(showInitialHowToPlayPoker || false)

  const data = [
    images['image_poker_learning_1'],
    images['image_poker_learning_2'],
    images['image_poker_learning_3'],
    images['image_poker_learning_4'],
    images['image_poker_learning_5'],
    images['image_poker_learning_6'],
    images['image_poker_learning_7'],
    images['image_poker_learning_8'],
    images['image_poker_learning_9'],
  ]

  useEffect(() => {
    if ((show || isHowToPlayVisible) === true) {
      trackEventCleverTap(TRACK_EVENTS.HOW_PLAY_POKER_CLICKED, store.AuthStore)
    }
  }, [!isHowToPlayVisible, !showInitialHowToPlayPoker])

  const handleCurrentImageIndex = () => {
    const newPointer = currentImageIndex === data.length - 1 ? 0 : currentImageIndex + 1
    setCurrentImageIndex(newPointer)
  }

  const previousSlide = () => {
    if (currentImageIndex === 0 || currentImageIndex === 1) return
    const newPointer = currentImageIndex - 1
    setCurrentImageIndex(newPointer)
  }

  const nextSlide = () => {
    handleCurrentImageIndex()
  }

  const startLearn = () => {
    store.AppStateStore.setShowInitialHowToPlayPoker(false)
    setShow(true)
    handleCurrentImageIndex()
  }

  const onCross = () => {
    store.AppStateStore.setShowInitialHowToPlayPoker(false)
    store.AppStateStore.setHowToPlayVisible(false)
    setShow(false)
    setCurrentImageIndex(0)
  }

  const progress =
    currentImageIndex === 0 ? Math.round(100 / data.length) : Math.round(100 / data.length) * (currentImageIndex + 1)

  return (
    <SwipeModal
      showHeader={false}
      enableSwipe={false}
      isVisible={show || isHowToPlayVisible}
      modalStyle={styles.Modal}
      animationOffset={-450}
    >
      <View style={styles.Container}>
        <CustomImageBackground
          source={data[currentImageIndex]}
          style={styles.ImageBackground}
        >
          <View style={styles.InnerContainer}>
            {!(currentImageIndex + 1 === data.length) && (
              <ProgressBar
                progress={progress}
                width={Device.screenWidth}
                style={styles.ProgressBar}
                progressStyle={styles.ProgressDone}
              />
            )}
            {
              <Icon
                name={'header-cross'}
                size={24}
                color={colors.palette.greyBDB}
                style={styles.CrossIcon}
                onPress={onCross}
              />
            }
          </View>
          <>{currentImageIndex + 1 === data.length ? (
            <CustomButton
              containerStyle={styles.LastScreenButton}
              onPress={onCross}
              title={'Head over to the tables'}
              titleStyle={styles.LastScreenButtonText}
            />
          ) : currentImageIndex === 0 ? (
            <View
              style={styles.FirstScreenButtonContainer}
            >
              <Text style={styles.SkipTutorial} onPress={onCross}>
                Skip Tutorial
              </Text>
              <CustomTouchableOpacity style={styles.StartLearnButton} onPress={startLearn}>
                <CustomImage source={images['learn_and_earn_button']} width={151} height={40} />
              </CustomTouchableOpacity>
            </View>
          ) : (
            <View
              style={styles.SlideButtonContainer}
            >
              <Icon
                onPress={previousSlide}
                name={'play-circle'}
                size={30}
                color={colors.palette.whiteE1}
                style={styles.PreviousButton}
              />
              <Icon onPress={nextSlide} name={'play-circle'} size={30} color={colors.palette.green30} />
            </View>
          )}</>
        </CustomImageBackground>
      </View>
    </SwipeModal>
  )
})

export const HowToPlayPokerModal = React.memo(HowToPlayPoker)
