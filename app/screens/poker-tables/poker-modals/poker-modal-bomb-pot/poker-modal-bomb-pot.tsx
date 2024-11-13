import React, { forwardRef, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { AnimationDuration, AnimationRange, IBombPot, InitialBombPotData, PokerModalBombPotRef } from './poker-modal-bomb-pot.props'
import { CustomLottieView, CustomLottieViewRef, CustomView, CustomImage } from '@components'
import { styles } from './poker-modal-bomb-pot.styles'
import { getImage, ImageType, Lotties } from '@assets'
import Reanimated, { interpolate, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated'
import { useStores } from '@models'
import { AudioPlayer, SoundType } from '@utils'
import { config } from '@config'
import { ErrorHandler } from '@services'
import { useIsFocused } from '@react-navigation/native'

export const PokerModalBombPot = forwardRef((_, ref: Ref<PokerModalBombPotRef>) => {

  const store = useStores()
  const isFocused = useIsFocused()

  const bombPotLottieRef = useRef<CustomLottieViewRef>(null)
  const bombPotSmokeLottieRef = useRef<CustomLottieViewRef>(null)
  const animation = useSharedValue<number>(0)

  const [showBombPot, setShowBombPot] = useState<boolean>(false)
  const [bombPotData, setBombPotData] = useState<IBombPot>(InitialBombPotData)
  const resetTimeoutRef = useRef<Timeout>(null)

  const clearResetTimeout = useRef(() => {
    if (resetTimeoutRef.current) { clearTimeout(resetTimeoutRef.current) }
  }).current

  const play = useRef((sound: SoundType, force = false) => {
    try {
      if (store.PokerTables.isSoundSelected && !store.isAppMinimized && config.ENABLE_AUDIO) {
        AudioPlayer.playSound(sound, force)
      }
    } catch (err) {
      ErrorHandler.addBreadcrumb(`Cannot play sound: ${err}`)
    }
  }).current

  const onBombPotLottieLoaded = useRef((): void => {
    play('bombPot', true)
    bombPotLottieRef.current?.play()
  }).current

  const show = useCallback((bombPotParams: IBombPot): void => {
    if (!parseInt(bombPotParams.amount) || !isFocused) return

    if (showBombPot) {
      onBombPotLottieLoaded()
    } else {
      setShowBombPot(true)
      setBombPotData(bombPotParams)
    }
  }, [showBombPot, onBombPotLottieLoaded, isFocused])

  const reset = useRef((): void => {
    clearResetTimeout()
    setShowBombPot(false)
    animation.value = withTiming(0, { duration: AnimationDuration.Default })
    setBombPotData(InitialBombPotData)
  }).current

  const onBombPotLottieFinished = useRef((): void => {
    animation.value = withTiming(1, { duration: AnimationDuration.Default }, finished => {
      if (finished) animation.value = withSpring(2, { duration: AnimationDuration.Smoke })
    })
    bombPotSmokeLottieRef.current?.play()
  }).current

  const onBombPotSmokeLottieFinished = useRef((): void => {
    clearResetTimeout()
    resetTimeoutRef.current = setTimeout(reset, 300)
  }).current

  const bombPotAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(animation.value, AnimationRange.All, AnimationRange.Bomb)
    return { opacity }
  })

  const bombPotSmokeAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(animation.value, AnimationRange.All, AnimationRange.Smoke)
    return { opacity }
  })

  const bombPotAmountAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(animation.value, AnimationRange.All, AnimationRange.Amount)
    return {
      transform: [{ scale }]
    }
  })

  useEffect(() => {
    if (!isFocused) {
      onBombPotSmokeLottieFinished()
    }
  }, [isFocused])

  useImperativeHandle(ref, () => ({ show, reset }))

  if (!showBombPot) {
    return null
  }

  return (
    <CustomView style={styles.BombPotContainer} pointerEvents={'none'}>
      <CustomView style={styles.BombPotAnimatedView} />
      {bombPotData.isBombPot
        ? <>
          <Reanimated.View style={[styles.BombPotAnimatedView, bombPotAnimatedStyle]}>
            <CustomLottieView
              ref={bombPotLottieRef}
              source={Lotties.BombPot}
              style={styles.BombPotLottie}
              loop={false}
              onAnimationLoaded={onBombPotLottieLoaded}
              onAnimationFinish={onBombPotLottieFinished}
            />
          </Reanimated.View>
          <Reanimated.View style={[styles.BombPotAnimatedView, bombPotSmokeAnimatedStyle]}>
            <CustomLottieView
              ref={bombPotSmokeLottieRef}
              source={Lotties.BombPotSmoke}
              style={styles.BombPotLottie}
              loop={false}
              onAnimationFinish={onBombPotSmokeLottieFinished}
            />
          </Reanimated.View>
          {bombPotData.amount
            ? (
              <Reanimated.View style={[styles.BombPotAnimatedView, bombPotAmountAnimatedStyle]}>
                <CustomView style={styles.BombPotAmountContainer}>
                  {bombPotData.amount.split('').map((value: string, index: number) => <CustomImage
                    key={`${value}-${index}`}
                    source={getImage(`bomb_pot_${value}` as ImageType)}
                    style={styles.BombPotAmountImage}
                    contentFit={'contain'}
                  />)}
                  <CustomImage
                    source={getImage('bomb_pot_bb')}
                    style={styles.BombPotBBImage}
                    contentFit={'contain'}
                  />
                </CustomView>
                <CustomImage source={getImage('bomb_pot_text')} style={styles.BombPotTextImage} contentFit={'contain'} />
              </Reanimated.View>
            )
            : null}
        </>
        : null}
    </CustomView>
  )
})

PokerModalBombPot.displayName = 'PokerModalBombPot'
