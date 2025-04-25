import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { CustomLottieView, CustomLottieViewRef, ReanimatedCustomImage } from '@components'
import { getImage, Lotties } from '@assets'
import { styles } from './aic-power-up.styles'
import { FadeIn, FadeOut } from 'react-native-reanimated'

export interface AicPowerUpRef {
  setAicInfo: (showPowerUp: boolean, powerUpEnded: boolean) => void
}

export const AicPowerUp = forwardRef((_, ref: Ref<AicPowerUpRef>) => {

  const powerUpLottieRef = useRef<CustomLottieViewRef | null>(null)

  const [shouldShowPowerUp, setShouldShowPowerUp] = useState<boolean>(false)
  const [isPowerUpGlowEffect, setIsPowerUpGlowEffect] = useState<boolean>(false)

  const onAnimationLoaded = useRef(() => {
    powerUpLottieRef.current?.play()
  }).current

  const onAnimationFinish = useRef(() => {
    setIsPowerUpGlowEffect(false)
    setShouldShowPowerUp(false)
  }).current

  const setAicInfo = useRef((showPowerUp: boolean, powerUpEnded: boolean) => {
    setIsPowerUpGlowEffect(powerUpEnded)
    setShouldShowPowerUp(showPowerUp)
  }).current

  useImperativeHandle(ref, () => ({ setAicInfo }))

  if (!shouldShowPowerUp) {
    return null
  }

  return (
    <>
      {
        isPowerUpGlowEffect
          ? (<CustomLottieView
            ref={powerUpLottieRef}
            onAnimationLoaded={onAnimationLoaded}
            source={Lotties.AicSelfPowerUpDrop}
            style={styles.PowerUpLottieDrop}
            loop={false}
            autoPlay={false}
            onAnimationFinish={onAnimationFinish}
          />)
          : null
      }
      <ReanimatedCustomImage entering={FadeIn} exiting={FadeOut} contentFit={'contain'} source={getImage('aic_power_up_glow')} style={styles.PowerUpGlow} />
    </>
  )
})
