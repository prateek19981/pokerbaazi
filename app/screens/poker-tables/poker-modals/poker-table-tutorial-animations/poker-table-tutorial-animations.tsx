import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomLottieView, CustomTouchableOpacity } from '@components'
import { HAND_POINTER_STYLE, styles } from './poker-table-tutorial-animations.styles'
import { images } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

import Arrow2 from './assets/Arrow2.json'
import Arrow3 from './assets/Arrow3.json'
import Arrow4 from './assets/Arrow4.json'
import Arrow5 from './assets/Arrow5.json'
import CardPreview from './assets/cards-preview.json'
import pointerLottie from './assets/finger-gesture.json'
import pulseLottie from './assets/pulse.json'

interface PokerTableTutorialAnimationsProps {
  pointerLottieStyle?: any
}

const DISPLAY_NONE = {
  display: 'none'
}

const DISPLAY_FLEX = {
  display: 'flex'
}

export const PokerTableTutorialAnimations = observer(
  forwardRef((props: PokerTableTutorialAnimationsProps, ref) => {
    const store = useStores()
    const soundButtonRef = useRef(null)
    const cardPreviewContainerRef = useRef(null)
    const cardPreviewLottieRef = useRef(null)
    const arrowOneLottieRef = useRef(null)
    const arrowTwoLottieRef = useRef(null)
    const arrowThreeLottieRef = useRef(null)
    const arrowFourLottieRef = useRef(null)
    const arrowFiveLottieRef = useRef(null)
    const flopPlaceholderRef = useRef(null)
    const turnPlaceholderRef = useRef(null)
    const riverPlaceholderRef = useRef(null)
    const timerOneRef = useRef(null)
    const timerTwoRef = useRef(null)
    const timerThreeRef = useRef(null)
    const timerFourRef = useRef(null)
    const [pointerLottieStyle, setPointerLottieStyle] = useState(styles.PointerLottieContainer)
    const { currentlyActiveListenerTutorial } = store.AppStateStore
    const { muteTutorialAudio, setMuteTutorialAudio } = store.AppStateStore

    const ARROWS = {
      arrowOneLottieRef,
      arrowTwoLottieRef,
      arrowThreeLottieRef,
      arrowFourLottieRef,
      arrowFiveLottieRef,
    }

    const handlePress = () => {
      setMuteTutorialAudio(!muteTutorialAudio)
      store.PokerTables.activeTable.c.fireAnimationEvent('table-mute-unmute-audio', { volume: !muteTutorialAudio ? 0 : 1 })
    }

    const playArrowLottie = (arrowNum) => {
      const arrow = ARROWS[`arrow${arrowNum}LottieRef`]
      arrow.current?.setNativeProps(DISPLAY_FLEX)
      arrow.current?.play()
    }

    const showArrowLottie = useRef((arrowNum?: string) => {
      if (arrowNum) {
        return playArrowLottie(arrowNum)
      }
      playArrowLottie('One')
      playArrowLottie('Two')
      playArrowLottie('Three')
      playArrowLottie('Four')
      playArrowLottie('Five')
    }).current

    const hideArrowLottie = useRef(() => {
      arrowOneLottieRef.current?.setNativeProps()
      arrowOneLottieRef.current?.reset()
      arrowTwoLottieRef.current?.setNativeProps(DISPLAY_NONE)
      arrowTwoLottieRef.current?.reset()
      arrowThreeLottieRef.current?.setNativeProps(DISPLAY_NONE)
      arrowThreeLottieRef.current?.reset()
      arrowFourLottieRef.current?.setNativeProps(DISPLAY_NONE)
      arrowFourLottieRef.current?.reset()
      arrowFiveLottieRef.current?.setNativeProps(DISPLAY_NONE)
      arrowFiveLottieRef.current?.reset()
      clearTimeout(timerOneRef?.current)
      clearTimeout(timerTwoRef?.current)
      clearTimeout(timerThreeRef?.current)
      clearTimeout(timerFourRef?.current)
    }).current

    const showFlopPlaceholder = useRef(() => {
      flopPlaceholderRef.current?.setNativeProps({ style: { ...styles.FlopPlaceholderImg }, ...DISPLAY_FLEX })
    }).current

    const showTurnPlaceholder = useRef(() => {
      turnPlaceholderRef.current?.setNativeProps({ style: { ...styles.TurnPlaceholderImg }, ...DISPLAY_FLEX })
    }).current

    const showRiverPlaceholder = useRef(() => {
      riverPlaceholderRef.current?.setNativeProps({ style: { ...styles.RiverPlaceholderImg }, ...DISPLAY_FLEX })
    }).current

    const hideFlopPlaceholder = useRef(() => {
      flopPlaceholderRef.current?.setNativeProps({ style: DISPLAY_NONE })
    }).current

    const hideTurnPlaceholder = useRef(() => {
      turnPlaceholderRef.current?.setNativeProps({ style: DISPLAY_NONE })
    }).current

    const hideRiverPlaceholder = useRef(() => {
      riverPlaceholderRef.current?.setNativeProps({ style: DISPLAY_NONE })
    }).current

    const showSoundButton = useRef(() => {
      soundButtonRef.current?.setNativeProps(DISPLAY_FLEX)
    }).current

    const hideSoundButton = useRef(() => {
      soundButtonRef.current?.setNativeProps(DISPLAY_NONE)
    }).current

    const showCardsPreview = (play: boolean) => {
      cardPreviewContainerRef?.current?.setNativeProps({ ...DISPLAY_FLEX, style: { position: 'absolute' } })

      if (play) {
        cardPreviewLottieRef?.current?.play()
      }
    }

    const hideCardsPreview = () => {
      cardPreviewContainerRef?.current?.setNativeProps({ ...DISPLAY_NONE, style: { position: 'relative' } })
      cardPreviewLottieRef.current?.reset()
    }

    const fadeOutPlaceholders = useRef((opacity?: number) => {
      flopPlaceholderRef.current?.setNativeProps({ style: { opacity } })
      turnPlaceholderRef.current?.setNativeProps({ style: { opacity } })
      riverPlaceholderRef.current?.setNativeProps({ style: { opacity } })
    }).current

    const hidePlaceholders = useRef(() => {
      fadeOutPlaceholders(1)
      flopPlaceholderRef.current?.setNativeProps({ style: DISPLAY_NONE })
      turnPlaceholderRef.current?.setNativeProps({ style: DISPLAY_NONE })
      riverPlaceholderRef.current?.setNativeProps({ style: DISPLAY_NONE })
    }).current

    const hideAllAnimations = useRef(() => {
      hideArrowLottie()
    }).current

    const showHandPointer = (data) => {
      if (!data.key) return
      const { style } = HAND_POINTER_STYLE[data.key]
      setPointerLottieStyle(style)
      store.AppStateStore.setCurrentlyActiveListenerTutorial(data.key)
    }

    const handleOnPressHandPointer = useRef((key: string) => {
      if (!key) return
      const { event, params, cb, cbParams } = HAND_POINTER_STYLE[key]
      event && store.PokerTables.activeTable.c.fireAnimationEvent(event, params)
      cb && store.PokerTables.activeTable.c.fireAnimationEvent(cb, cbParams)
    }).current

    const hideHandPointer = (params) => {
      const { userActionPerformed = true } = params || {}
      setPointerLottieStyle(styles.PointerLottieContainer)
      store.PokerTables.activeTable.c.userActionPerformed(currentlyActiveListenerTutorial)
      if (userActionPerformed) {
        handleOnPressHandPointer(currentlyActiveListenerTutorial)
      }
      store.AppStateStore.setCurrentlyActiveListenerTutorial('')
    }

    useImperativeHandle(ref, () => ({
      showArrowLottie,
      hideArrowLottie,
      showFlopPlaceholder,
      showTurnPlaceholder,
      showRiverPlaceholder,
      hidePlaceholders,
      fadeOutPlaceholders,
      showHandPointer,
      hideHandPointer,
      handleOnPressHandPointer,
      showSoundButton,
      hideSoundButton,
      showCardsPreview,
      hideCardsPreview,
      hideAllAnimations,
      hideFlopPlaceholder,
      hideTurnPlaceholder,
      hideRiverPlaceholder,
    }))

    return (
      <>
        <CustomTouchableOpacity ref={soundButtonRef} style={styles.TableSoundButton} onPress={handlePress}>
          <CustomImage source={images[muteTutorialAudio ? 'image_mute_button' : 'image_unmute_button']} style={styles.SoundButton} />
        </CustomTouchableOpacity>
        <View ref={cardPreviewContainerRef} style={styles.CardPreviewContainer}>
          <CustomLottieView
            ref={cardPreviewLottieRef}
            style={styles.CardPreview}
            source={CardPreview}
            resizeMode={'contain'}
            loop={false}
            autoPlay={false}
            />
        </View>
        <View style={styles.ArrowLottiesContainer}>
          <CustomLottieView
            ref={arrowOneLottieRef}
            style={styles.Arrow1}
            source={Arrow3}
            resizeMode={'contain'}
            loop={false}
            autoPlay={false}
          />
          <CustomLottieView
            ref={arrowTwoLottieRef}
            style={styles.Arrow2}
            source={Arrow2}
            resizeMode={'contain'}
            loop={false}
            autoPlay={false}
          />
          <CustomLottieView
            ref={arrowThreeLottieRef}
            style={styles.Arrow3}
            source={Arrow3}
            resizeMode={'contain'}
            loop={false}
            autoPlay={false}
          />
          <CustomLottieView
            ref={arrowFourLottieRef}
            style={styles.Arrow4}
            source={Arrow4}
            resizeMode={'contain'}
            loop={false}
            autoPlay={false}
          />
          <CustomLottieView
            ref={arrowFiveLottieRef}
            style={styles.Arrow5}
            source={Arrow5}
            resizeMode={'contain'}
            loop={false}
            autoPlay={false}
          />
        </View>
        <View style={[styles.LottieContainer, pointerLottieStyle]}>
          <CustomTouchableOpacity activeOpacity={1} style={styles.Wrapper} onPress={hideHandPointer} />
          <CustomLottieView style={styles.PulseLottie} source={pulseLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
          <CustomLottieView style={styles.PointerLottie} source={pointerLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
        </View>
        <View style={styles.PlaceholderContainer}>
            <CustomImage ref={flopPlaceholderRef} style={styles.FlopPlaceholderImg} source={images['image_flop_placeholder']} resizeMode={'contain'} />
            <CustomImage ref={turnPlaceholderRef} style={styles.TurnPlaceholderImg} source={images['image_turn_placeholder']} resizeMode={'contain'} />
            <CustomImage ref={riverPlaceholderRef} style={styles.RiverPlaceholderImg} source={images['image_river_placeholder']} resizeMode={'contain'} />
        </View>
      </>
    )
  }),
)
