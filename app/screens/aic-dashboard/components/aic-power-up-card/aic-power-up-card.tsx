import { getImage, Lotties } from '@assets'
import { AicTimer, CustomImage, CustomImageBackground, CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import React, { useEffect, useRef, useState } from 'react'
import { makeStyles } from './aic-power-up-card.styles'
import { DATE_FORMAT, getFormattedDate } from '@services'
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

interface IAICPowerUpCard {
  powerUp: {
    totalPowerUpCount: number
    powerUpUsedCount: number
    isPowerActive: boolean
    powerUpEndTime?: string
    rakebackPowerupRatio: number
  }
  onInfoIconPress: FunctionType
  onActivate: FunctionType
  refreshPage: FunctionType
  monthlyRenewDate?: string
  runPowerUpAnimation: boolean
  setRunPowerUpAnimation: FunctionType
}

export const AICPowerUpCard: React.FC<IAICPowerUpCard> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()
  const isAppMinimized = store.isAppMinimized

  const { powerUp, onInfoIconPress, onActivate, refreshPage, monthlyRenewDate, runPowerUpAnimation, setRunPowerUpAnimation } = props || {}
  const { totalPowerUpCount, powerUpUsedCount, isPowerActive, powerUpEndTime, rakebackPowerupRatio } = powerUp || {}

  const powerUpRemainingCount = totalPowerUpCount - powerUpUsedCount

  const [isLottieVisible, setIsLottieVisible] = useState(isPowerActive)

  useEffect(() => {
    if (isPowerActive) {
      if (!isLottieVisible) {
        setTimeout(() => {
          setIsLottieVisible(true)
        }, 1000)
      }
    } else if (!isPowerActive) {
      setIsLottieVisible(false)
    }
  }, [isPowerActive])

  const activateButtonScale = useSharedValue(1)
  const translateY = useSharedValue(isPowerActive ? -50 : 0)

  const activateButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: activateButtonScale.value }]
  }))

  const activateTextStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    position: translateY.value < 0 ? 'absolute' : 'relative'
  }))

  const timerTextStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value + 50 }],
    position: translateY.value < 0 ? 'relative' : 'absolute'
  }))

  const startTextAnimation = (): void => {
    'worklet'
    translateY.value = withTiming(-50, { duration: 500 })
  }

  const startAnimation = (): void => {
    'worklet'
    activateButtonScale.value = withSequence(
      withTiming(1.2, { duration: 500, easing: Easing.inOut(Easing.cubic)}),
      withTiming(1, { duration: 500, easing: Easing.inOut(Easing.cubic)}, startTextAnimation)
    )
  }

  useEffect(() => {
    if (runPowerUpAnimation) {
      startAnimation()
      setRunPowerUpAnimation(false)
    }
  }, [runPowerUpAnimation])

  const onPressActivate = (): void => {
    if (!isPowerActive) {
      onActivate()
    }
  }

  const onTimerEnds = async(): Promise<void> => {
    await refreshPage()
    setIsLottieVisible(false)
    translateY.value = 0
  }

  return (
    <CustomView style={styles.PowerUpCardContainer}>
      <CustomImageBackground source={getImage('image_aic_card_bottom_star_bg')} style={styles.NoEarningsCard} resizeMode="stretch">
        <CustomView style={styles.Flex1}>
          <CustomView style={styles.RowCenter}>
            <CustomText style={styles.NoEarningsText}>{'Available Power-Ups'}</CustomText>
            <CustomTouchableOpacity onPress={onInfoIconPress}>
              <Icon name={'info-icon-cashier'} size={16} color={colors.palette.gre7A7} />
            </CustomTouchableOpacity>
          </CustomView>
          <CustomView style={styles.RowCenter}>
            <CustomText style={styles.NoEarningsText}>{`${powerUpRemainingCount}/${totalPowerUpCount}`}</CustomText>
            {Array.from({ length: totalPowerUpCount }, (_, index) =>
              <CustomView key={`PowerUpCount${index}`} style={[styles.PowerUpCount, index < powerUpRemainingCount && styles.PowerUpActiveCount]} />
            )}
          </CustomView>
        </CustomView>
        {(isPowerActive || powerUpRemainingCount > 0) && <Animated.View style={activateButtonStyle}>
          <CustomTouchableOpacity style={styles.ActivateButton} onPress={onPressActivate} disabled={isPowerActive}>
            <CustomView style={styles.RowCenter}>
              {isLottieVisible
                ? <CustomView style={styles.PowerUpIcon}/>
                : <CustomImage source={getImage('image_aic_power_up_icon')} style={styles.PowerUpIcon} />
              }
              <CustomView style={styles.AnimatedTextContainer}>
                <Animated.Text numberOfLines={1} style={[styles.ActivateText, activateTextStyle]}>{isPowerActive ? 'Activated' : 'Activate'}</Animated.Text>
                <Animated.View style={[styles.TimerContainer, timerTextStyle]}>
                  <CustomText style={styles.EndsInText}>{'Ends in'}</CustomText>
                  <AicTimer screenId={'AicTimer'} cooldownDate={powerUpEndTime || ''} timerEndHandler={onTimerEnds} timerTextStyle={styles.TimerText}  />
                  {/* <CustomView style={styles.RowCenter}>
                    <CustomImage source={getImage('image_aic_clock_icon')} style={styles.ClockIcon} resizeMode='stretch' />
                  </CustomView> */}
                </Animated.View>
              </CustomView>
            </CustomView>
            {isLottieVisible && <CustomLottieView
              source={Lotties.ButtonRocket}
              style={styles.ButtonRocketLottie}
              loop={true}
              autoPlay={true}
            />}
          </CustomTouchableOpacity>
        </Animated.View>}
      </CustomImageBackground>
      <CustomView style={styles.PowerUpInfoRow}>
        {(isPowerActive || powerUpRemainingCount > 0) && <CustomImage source={getImage('image_aic_power_up_rakeback_icon')} style={styles.RakebackIcon} />}
        <CustomText style={styles.InfoText}>{isPowerActive ? `Play Cash Games now to earn ${rakebackPowerupRatio}X cashback` : powerUpRemainingCount > 0 ? `Activate Power-Up: Earn ${rakebackPowerupRatio}X cashback` : monthlyRenewDate ? `Power-Up Exhausted: Renews on ${getFormattedDate(monthlyRenewDate, DATE_FORMAT.DD_MM_yyyy)}` : 'You have made use of all 3 Power-Ups'}</CustomText>
      </CustomView>
    </CustomView>
  )
})
