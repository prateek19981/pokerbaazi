import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'

import { CustomImage, SwipeModal, Text, CustomAudioPlayerComponent } from '@components'
import { colors } from '@theme'
import Animated, { useSharedValue, useAnimatedStyle, interpolate } from 'react-native-reanimated'
import { NarratorTextProps } from './poker-modal-narrator-text.props'
import { styles } from './poker-modal-narrator-text.styles'
import { Device, images } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import LinearGradient from 'react-native-linear-gradient'
import { animateTiming } from '../../poker-table-view-new/blocks'

export const PokerModalNarratorText = observer(
  forwardRef((props: NarratorTextProps, ref) => {
    const narratorModalRef = useRef(null)
    const audioPlayerRef = useRef(null)
    const [narratorText, setNarratorText] = useState('')
    const [sound, setSound] = useState('')
    const store = useStores()
    const animatedTextOpacity = useSharedValue(1)
    const animatedTextTranslate = useSharedValue(0)
    const { tutorialInHindi } = store.AppStateStore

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

    const updateText = async (params) => {
      const { text, sound } = params
      const languagePreferred = tutorialInHindi ? 'hindi' : 'english'
      audioPlayerRef.current.resetAudio()

      await Promise.all([
        animateTiming(animatedTextTranslate, 1, { duration: 200 }),
        animateTiming(animatedTextOpacity, 0, { duration: 200 }),
      ])
      await Promise.all([animateTiming(animatedTextOpacity, 0, { duration: 0 }), animateTiming(animatedTextTranslate, -1, { duration: 0 })])

      if (text?.[languagePreferred]) {
        setNarratorText(text[languagePreferred])
      }
      await Promise.all([
        animateTiming(animatedTextTranslate, 0, { duration: 200 }),
        animateTiming(animatedTextOpacity, 1, { duration: 200 }),
      ])

      if (sound?.[languagePreferred]) {
        setSound(sound[languagePreferred])
        audioPlayerRef.current.play()
      }

    }

    const resetHandler = () => {
      audioPlayerRef.current.resetAudio()
    }

    const handleNarratorText = () => {
      const textArr = narratorText.split(/<color>|<icon>/)
      const updatedText = []

      for (const text of textArr) {
        if (text.includes('<yellow>')) {
          updatedText.push(
            <Text key={text} style={styles.ColoredText}>
              {text.replace('<yellow>', '')}
            </Text>,
          )
        } else if (text === 'chip-icon') {
          updatedText.push(<CustomImage key={text} source={images['image_narrator_text_chip']} style={styles.ChipsIcon} />)
        } else {
          updatedText.push(text)
        }
      }
      return updatedText
    }

    useImperativeHandle(ref, () => ({ show, hide, updateText, resetHandler }))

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
        <LinearGradient
          colors={[colors.palette.blueBA9, colors.palette.blue25A]}
          start={{ x: 0.7, y: 1 }}
          end={{ x: 1, y: 0.1 }}
          style={styles.TextContainer}
        >
          <CustomAudioPlayerComponent
            ref={audioPlayerRef}
            audio={sound}
            isMainPlayer={true}
            childStyling={styles.ProgressStyle}
            childProgressSize={Device.screenWidth / 15}
          >
            <CustomImage style={styles.NarratorImage} source={images['image_narrator']} />
          </CustomAudioPlayerComponent>
          <Animated.View style={[styles.Flex, TextContainerStyle]}>
            <Text style={styles.NarrationText}>{handleNarratorText()}</Text>
          </Animated.View>
        </LinearGradient>
      </SwipeModal>
    )
  }),
)
