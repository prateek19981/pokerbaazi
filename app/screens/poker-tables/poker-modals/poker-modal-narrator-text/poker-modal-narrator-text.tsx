import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'

import { CustomImage, SwipeModal, Text } from '@components'
import { colors } from '@theme'

import { NarratorTextProps } from './poker-modal-narrator-text.props'
import { styles } from './poker-modal-narrator-text.styles'
import { AudioPlayer, images } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import LinearGradient from 'react-native-linear-gradient'

export const PokerModalNarratorText = observer(
  forwardRef((props: NarratorTextProps, ref) => {
    const narratorModalRef = useRef(null)
    const prevSoundRef = useRef(null)
    const [narratorText, setNarratorText] = useState('')
    const store = useStores()

    const show = useRef(() => {
      narratorModalRef.current?.show()
    }).current

    const hide = useRef(() => {
      narratorModalRef.current?.hide()
    }).current

    const updateText = (params) => {
      const { tutorialInEnglish } = store.AppStaticConfigStore.tutorialConfig
      const { text, sound } = params
      const languagePreferred = tutorialInEnglish ? 'english' : 'hindi'
      if (prevSoundRef.current) {
        AudioPlayer.stopAudio(prevSoundRef.current)
      }

      if (text?.[languagePreferred]) {
        setNarratorText(text[languagePreferred])
      }
      if (sound?.[languagePreferred]) {
        AudioPlayer.playSoundNew(sound[languagePreferred], false)
        prevSoundRef.current = sound[languagePreferred]
      }
    }

    const handleNarratorText = () => {
      const textArr = narratorText.split(/<color>|<icon>/)
      const updatedText = []

      for (const text of textArr) {
        if (text.includes('<blue>')) {
          updatedText.push(
            <Text key={text} style={styles.ColoredText}>
              {text.replace('<blue>', '')}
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

    useImperativeHandle(ref, () => ({ show, hide, updateText }))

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
        <LinearGradient colors={[colors.palette.blueBA9, colors.palette.blue25A]} start={{ x: 0.7, y: 1 }} end={{ x: 1, y: 0.1 }} style={styles.TextContainer}>
          <CustomImage style={styles.NarratorImage} source={images['image_narrator']} />
          <Text style={styles.NarrationText}>{handleNarratorText()}</Text>
        </LinearGradient>
      </SwipeModal>
    )
  }),
)
