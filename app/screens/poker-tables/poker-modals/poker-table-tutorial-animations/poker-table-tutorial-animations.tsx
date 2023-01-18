import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomImageBackground, CustomLottieView, CustomText } from '@components'

import { styles } from './poker-table-tutorial-animations.styles'
import { observer } from 'mobx-react-lite'
import Arrow1 from './assets/Arrow1.json'
import Arrow2 from './assets/Arrow2.json'
import Arrow3 from './assets/Arrow3.json'
import { images } from '@utils'
import { translate } from '@translate'

interface PokerTableTutorialAnimationsProps {}

export const PokerTableTutorialAnimations = observer(
  forwardRef((props: PokerTableTutorialAnimationsProps, ref) => {
    const arrowOneLottieRef = useRef(null)
    const arrowTwoLottieRef = useRef(null)
    const arrowThreeLottieRef = useRef(null)
    const flopPlaceholderRef = useRef(null)
    const turnPlaceholderRef = useRef(null)
    const riverPlaceholderRef = useRef(null)
    const timerOneRef = useRef(null)
    const timerTwoRef = useRef(null)

    const showArrowLottie = useRef(() => {
      arrowOneLottieRef.current?.setNativeProps({ display: 'flex' })
      arrowOneLottieRef.current?.play()
      timerOneRef.current = setTimeout(() => {
        arrowTwoLottieRef.current?.setNativeProps({ display: 'flex' })
        arrowTwoLottieRef.current?.play()
      }, 2000)
      timerTwoRef.current = setTimeout(() => {
        arrowThreeLottieRef.current?.setNativeProps({ display: 'flex' })
        arrowThreeLottieRef.current?.play()
      }, 4000)
    }).current

    const hideArrowLottie = useRef(() => {
      clearTimeout(timerOneRef.current)
      clearTimeout(timerTwoRef.current)
      arrowOneLottieRef.current?.setNativeProps({ display: 'none' })
      arrowTwoLottieRef.current?.setNativeProps({ display: 'none' })
      arrowThreeLottieRef.current?.setNativeProps({ display: 'none' })
    }).current

    const showFlopPlaceholder = useRef(() => {
      flopPlaceholderRef.current?.setNativeProps({ style: { display: 'flex' } })
    }).current

    const showTurnPlaceholder = useRef(() => {
      turnPlaceholderRef.current?.setNativeProps({ style: { display: 'flex' } })
    }).current

    const showRiverPlaceholder = useRef(() => {
      riverPlaceholderRef.current?.setNativeProps({ style: { display: 'flex' } })
    }).current

    const hidePlaceholders = useRef(() => {
      flopPlaceholderRef.current?.setNativeProps({ style: { display: 'none' } })
      turnPlaceholderRef.current?.setNativeProps({ style: { display: 'none' } })
      riverPlaceholderRef.current?.setNativeProps({ style: { display: 'none' } })
    }).current

    useImperativeHandle(ref, () => ({
      showArrowLottie,
      hideArrowLottie,
      showFlopPlaceholder,
      showTurnPlaceholder,
      showRiverPlaceholder,
      hidePlaceholders,
    }))

    return (
      <>
        <View style={styles.ArrowLottiesContainer}>
          <CustomLottieView
            ref={arrowOneLottieRef}
            style={styles.Arrow1}
            source={Arrow1}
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
        </View>
        <View style={styles.PlaceholderContainer}>
          <View ref={flopPlaceholderRef}>
            <CustomImageBackground style={styles.FlopPlaceholderImg} source={images['image_flop_placeholder']} resizeMode={'contain'}>
              <CustomText style={styles.FlopText}>{translate('tutorial.flop')}</CustomText>
            </CustomImageBackground>
          </View>
          <CustomText ref={turnPlaceholderRef} style={styles.TurnText}>
            {translate('tutorial.turn')}
          </CustomText>
          <CustomText ref={riverPlaceholderRef} style={styles.RiverText}>
            {translate('tutorial.river')}
          </CustomText>
        </View>
      </>
    )
  }),
)
