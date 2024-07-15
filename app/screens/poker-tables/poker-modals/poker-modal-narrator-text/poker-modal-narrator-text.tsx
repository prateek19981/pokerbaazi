import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Animated, { useSharedValue, useAnimatedStyle, interpolate } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'

import { CustomImage, SwipeModal, CustomAudioPlayerComponent, CustomLinearGradient, CustomFastText } from '@components'
import { colors } from '@theme'
import { Device, images, animateTiming } from '@utils'
import { useStores } from '@models'

import { AppLanguage } from '../../../../models/app-state'

import { NarratorTextProps } from './poker-modal-narrator-text.props'
import { styles } from './poker-modal-narrator-text.styles'

export const PokerModalNarratorText = observer(forwardRef((props: NarratorTextProps, ref) => {
  const store = useStores()

  const narratorModalRef = useRef(null)
  const audioPlayerRef = useRef(null)
  const [narratorText, setNarratorText] = useState('')

  const animatedTextOpacity = useSharedValue(1, true)
  const animatedTextTranslate = useSharedValue(0, true)
  const { appLanguage } = store.AppStateStore

  const TextContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: animatedTextOpacity.value,
      transform: [{ translateY: interpolate(animatedTextTranslate.value, [-1, 0, 1], [50, 0, -50]) }],
    }
  })

  const show = useRef(() => {
    narratorModalRef.current?.show()
  }).current

  const hide = useRef(() => {
    narratorModalRef.current?.hide()
  }).current

  /**
     * Updating the text according to sound of the narrator
     * @param params: { text: string, sound: string }
     */
  const updateText = async (params) => {
    const { text, sound } = params
    const { muteTutorialAudio } = store.AppStateStore
    const languagePreferred = appLanguage === AppLanguage.HINDI ? 'hindi' : 'english'
    const audio = sound?.[languagePreferred]
    if (audio) {
      audioPlayerRef.current?.resetAudio()
    }

    /** animating previous text from bottom to top */
    await Promise.all([
      animateTiming(animatedTextTranslate, 1, { duration: 200 }),
      animateTiming(animatedTextOpacity, 0, { duration: 200 }),
    ])

    /** resetting animation so that new animation can be animated again */
    await Promise.all([animateTiming(animatedTextOpacity, 0, { duration: 0 }), animateTiming(animatedTextTranslate, -1, { duration: 0 })])

    if (text?.[languagePreferred]) {
      setNarratorText(text[languagePreferred])
    }

    /** animating new text from bottom to top */
    await Promise.all([
      animateTiming(animatedTextTranslate, 0, { duration: 200 }),
      animateTiming(animatedTextOpacity, 1, { duration: 200 }),
    ])

    /** playing audio at the end when animation and state of new sound has been set. */
    if (audio && audioPlayerRef.current) {
      const isLoaded = await audioPlayerRef.current.load(audio + '.mp3')
      if (isLoaded) {
        if (store.PokerTables.activeTable?.playingTutorial) {
          audioPlayerRef.current.play()
        }
        audioPlayerRef.current.setAudioVolume(muteTutorialAudio ? 0 : 1)
      }
    }
  }

  const resetHandler = () => {
    audioPlayerRef.current?.resetAudio()
  }

  const toggleAudio = (state) => {
    if (state?.pause) {
      audioPlayerRef.current?.pause()
    } else {
      audioPlayerRef.current?.play()
    }
  }

  const handleNarratorText = () => {
    const textArr = narratorText.split(/<color>|<icon>/)
    const updatedText = []

    for (const text of textArr) {
      if (text.includes('<yellow>')) {
        updatedText.push(
            <CustomFastText key={text} style={styles.ColoredText}>
              {text.replace('<yellow>', '')}
            </CustomFastText>,
        )
      } else if (text === 'dealer-icon') {
        updatedText.push(<CustomImage key={text} source={images['image_dealer_button_icon']} style={styles.ChipsIcon} contentFit={'contain'}/>)
      } else if (text === 'chip-icon') {
        updatedText.push(<CustomImage key={text} source={images['image_narrator_text_chip']} style={styles.ChipsIcon} contentFit={'contain'}/>)
      } else {
        updatedText.push(text)
      }
    }
    return updatedText
  }

  /**
     * mute or unmute volume
     * @param volume : { volume lies between 0(min) to 1(max) }
     */
  const handleMuteUnmuteAudio = (volume?: number) => {
    audioPlayerRef.current?.setAudioVolume?.(volume)
  }

  useEffect(() => {
    if (store.AppStateStore.tutorialCompleted) {
      resetHandler()
    }
  }, [store.AppStateStore.tutorialCompleted])

  useImperativeHandle(ref, () => ({ show, hide, updateText, resetHandler, handleMuteUnmuteAudio, toggleAudio }))

  return (
      <SwipeModal
        tag={'PokerModalNarrator'}
        ref={narratorModalRef}
        animationOffset={-500}
        modalStyle={styles.Modal}
        showHeader={false}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={false}
        backdropColor={colors.transparent}
        containerStyle={styles.Container}
        slideDirection={'right'}
      >
        <CustomLinearGradient
          colors={[colors.palette.blueBA9, colors.palette.blue25A]}
          start={{ x: 0.7, y: 1 }}
          end={{ x: 1, y: 0.1 }}
          style={styles.TextContainer}
        >
          <CustomAudioPlayerComponent ref={audioPlayerRef} childStyle={styles.ProgressStyle} childProgressSize={Device.screenWidth / 15}>
            <CustomImage style={styles.NarratorImage} source={images['image_narrator']} />
          </CustomAudioPlayerComponent>
          <Animated.View style={[styles.Flex, TextContainerStyle]}>
            <CustomFastText style={styles.NarrationText}>{handleNarratorText()}</CustomFastText>
          </Animated.View>
        </CustomLinearGradient>
      </SwipeModal>
  )
}),
)
