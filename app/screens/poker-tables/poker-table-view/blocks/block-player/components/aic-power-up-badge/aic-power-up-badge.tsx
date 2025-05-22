import { getImage, Lotties } from '@assets'
import { CustomImage, CustomLottieView, CustomLottieViewRef, CustomReanimatedFastText, CustomView } from '@components'
import { IAICMemberData } from '@models'
import React, { forwardRef, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, { FadeIn, FadeOut } from 'react-native-reanimated'
import { styles } from './aic-power-up-badge.styles'
import { ImageStyle } from 'react-native'

export interface AicPowerUpBadgeRef {
  setAicMemberData: (data: IAICMemberData) => void
}

export const POWER_UP_DURATION = 2000

export const AicPowerUpBadge = forwardRef((_, ref: Ref<AicPowerUpBadgeRef>) => {
  const powerUpLottieRef = useRef<CustomLottieViewRef | null>(null)
  const powerUpParticlesLottieRef = useRef<CustomLottieViewRef | null>(null)
  const timeout = useRef<Timeout | null>(null)

  const [aicMemberData, setAicMemberData] = useState<IAICMemberData>({
    isOpponent: false,
    aicActiveMember: false,
    membershipExpiryDate: '',
    isPowerActive: false,
    powerUpEndTime: '',
    borderColor: '',
    backgroundColor: '',
    showPowerUpAnimation: false,
    powerUpAnimationEnded: false
  })
  const [showPowerUpActive, setShowPowerUpActive] = useState<boolean>(false)
  const [showPowerText, setShowPowerText] = useState<boolean>(false)
  const [showParticles, setShowParticles] = useState<boolean>(false)
  const [showParticlesImage, setShowParticlesImage] = useState<boolean>(false)

  const particleAnimatedViewRef = useRef(null)
  const particleImageRef = useRef(null)

  useEffect(() => {
    const showPowerUpActiveAnimation = aicMemberData.isPowerActive && !aicMemberData.isTourney
    if (aicMemberData.isOpponent && aicMemberData.showPowerUpAnimation) {
      setShowPowerUpActive(showPowerUpActiveAnimation)
    } else {
      setShowParticles(showPowerUpActiveAnimation)
    }
    return (): void => {
      powerUpLottieRef.current = null
      timeout.current = null
      setShowPowerText(false)
    }
  }, [aicMemberData.isOpponent, aicMemberData.isPowerActive, aicMemberData.isTourney, aicMemberData.showPowerUpAnimation])

  const onPowerUpAnimationLoaded = useRef(() => {
    powerUpLottieRef.current?.play()
    if (!showPowerText) {
      timeout.current = null
      timeout.current = setTimeout(() => {
        setShowPowerText(true)
      }, POWER_UP_DURATION)
    }
  }).current

  const onPowerUpAnimationFinish = useRef(() => {
    powerUpLottieRef.current = null
    setShowPowerUpActive(false)
    setShowPowerText(false)
    setShowParticles(true)
  }).current

  const onPowerUpParticlesAnimationLoaded = useCallback(() => {
    if (showParticles) {
      powerUpParticlesLottieRef.current?.play()
    }
  }, [showParticles])

  const onPowerUpParticlesAnimationFinish = useRef(() => {
    setShowParticles(false)
    setShowParticlesImage(true)
    // There is some issue related to zIndex in Android, Using setNative props to update zIndex. Similar issue was found in ReanimatedSwipeModal
    particleAnimatedViewRef.current?.setNativeProps?.({ zIndex: -1 })
    particleImageRef.current?.setNativeProps?.({ display: 'flex', zIndex: -1 })
  }).current

  useImperativeHandle(ref, () => ({ setAicMemberData }))

  return (
    <>
      {showPowerUpActive && (
        <Reanimated.View
          entering={FadeIn}
          exiting={FadeOut}
          style={[
            styles.PowerUpActiveContainer,
            { borderColor: aicMemberData.borderColor, backgroundColor: aicMemberData.backgroundColor }
          ]}
        >
          {showPowerText && (
            <>
              <CustomReanimatedFastText entering={FadeIn} exiting={FadeOut} style={styles.PowerUpText}>
                POWERUP
              </CustomReanimatedFastText>
              <CustomReanimatedFastText entering={FadeIn} exiting={FadeOut} style={[styles.PowerUpText, styles.PowerUpActiveText]}>
                ACTIVE
              </CustomReanimatedFastText>
            </>
          )}
        </Reanimated.View>
      )}
      {showPowerUpActive && (
        <CustomView style={styles.PowerUpActiveRocketContainer}>
          <CustomLottieView
            ref={powerUpLottieRef}
            source={Lotties.AicOpponentPowerUp}
            style={styles.PowerUpActiveRocket}
            onAnimationLoaded={onPowerUpAnimationLoaded}
            loop={false}
            onAnimationFinish={onPowerUpAnimationFinish}
          />
        </CustomView>
      )}
      {aicMemberData.isPowerActive && (
        <Reanimated.View ref={particleAnimatedViewRef} style={styles.PowerUpActiveParticles} entering={FadeIn} exiting={FadeOut}>
          {showParticles
            ? (
              <CustomLottieView
                ref={powerUpParticlesLottieRef}
                source={Lotties.AicPowerUpParticles}
                style={styles.PowerUpActiveParticles}
                loop={false}
                onAnimationLoaded={onPowerUpParticlesAnimationLoaded}
                onAnimationFinish={onPowerUpParticlesAnimationFinish}
              />
            )
            : null}
          <CustomImage
            ref={particleImageRef}
            style={styles.PowerUpActiveParticlesImage as ImageStyle}
            contentFit={'contain'}
            source={getImage('aic_power_up_particles')}
          />
        </Reanimated.View>
      )}
      {aicMemberData.aicActiveMember && (
        <CustomImage
          pointerEvents={'none'}
          style={styles.PowerStatus}
          contentFit={'contain'}
          source={getImage(
            aicMemberData.isPowerActive && (showParticles || showParticlesImage) ? 'aic_player_power_up' : 'aic_player_power_down'
          )}
        />
      )}
    </>
  )
})
