import { Lotties } from '@assets'
import { CustomLottieView, CustomText, CustomView, GradientText } from '@components'
import { animateTiming, AudioPlayer } from '@utils'
import React, { forwardRef, Ref, JSX, useImperativeHandle, useState, useEffect, useCallback, useRef } from 'react'
import Reanimated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import { ISplashSharedAmountProps, SplashAnimationProps, SplashConfig, ISplashSharedAmountRef } from './splash-shared-amount.props'
import { styles } from './splash-shared-amount.styles'
import { colors } from '@theme'
import { PokerGameUtils } from '../../../../../poker-table-main/utils'

const InitialConfig = {
  amount: 0,
  visible: false,
  isCurrentUser: false
}

const TIMELINE = {
  START: 0,
  TRANSLATE: 50,
  STAY: 2500,
  FADE: 2600
}

const InputRange = [TIMELINE.START, TIMELINE.TRANSLATE, TIMELINE.STAY, TIMELINE.FADE]
const TranslateRange = [0, -30, -30, -30]
const OpacityRange = [0, 1, 1, 0]
const textGradientColors = [colors.palette.yellow533, colors.palette.yellowCB, colors.palette.yellowFEE, colors.palette.yellowB7]
const CustomReAnimatedView = Reanimated.createAnimatedComponent(CustomView)

const SplashAnimation = (props: SplashAnimationProps): JSX.Element => {
  const { amount, isCurrentUser, onHide, onLottieFinish, table } = props
  const [showCoins, setShowCoins] = useState<boolean>(false)
  const [showText, setShowText] = useState<boolean>(false)
  const animationValue = useSharedValue(0)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: withSpring(
          interpolate(animationValue.value, InputRange, TranslateRange, Extrapolation.CLAMP),
          { damping: 16, stiffness: 150 }
        )
      }
    ],
    opacity: interpolate(animationValue.value, InputRange, OpacityRange, Extrapolation.CLAMP)
  }))

  const playSharedAmountAnimation = useCallback((): void => {
    animateTiming(animationValue, TIMELINE.FADE, { duration: TIMELINE.FADE }, (finished: boolean) => {
      if (finished) {
        onHide()
      }
    })
  }, [animationValue])

  const removeLottie = useCallback((): void => {
    table?.c?.fireAnimationEvent('table-ripple-offload-animation', { showRipple: false })
    setShowCoins(false)
    onLottieFinish(amount)
  }, [amount])

  const playRippleAnimation = useCallback((): void => {
    table?.c?.fireAnimationEvent('table-ripple-offload-animation', { showRipple: true })
  }, [])

  useEffect(() => {
    if (isCurrentUser) {
      setShowCoins(true)
      AudioPlayer.playSound('delightWinning', true)
    } else {
      setShowText(true)
      playSharedAmountAnimation()
    }
  }, [isCurrentUser])

  return (
    <>
      {showCoins && (
        <CustomLottieView
          source={Lotties.ChipsOffload}
          loop={false}
          autoPlay={true}
          onAnimationFinish={removeLottie}
          onAnimationLoaded={playRippleAnimation}
          style={styles.SplashOffload}
        />
      )}
      {showText && (
        <CustomReAnimatedView style={[styles.Container, animatedStyle]}>
          <GradientText
            style={styles.AmountText}
            gradientColors={textGradientColors}
            angle={90}
            location={[0.8, 1]}
          >
            <CustomText style={styles.InnerText}>
              {`+${PokerGameUtils.getFormattedGameBalance(+amount, 1, false)}`}
            </CustomText>
          </GradientText>
        </CustomReAnimatedView>
      )}
    </>
  )
}

const SplashSharedAmount = forwardRef((props: ISplashSharedAmountProps, ref: Ref<ISplashSharedAmountRef>) => {
  const { onLottieFinish, table } = props
  const [config, setConfig] = useState<SplashConfig>(InitialConfig)

  const show = useRef((amount: number, isCurrentUser: boolean): void => {
    setConfig({
      visible: true,
      amount,
      isCurrentUser
    })
  }).current

  const hide = useCallback((): void => {
    if (config.visible) {
      setConfig(InitialConfig)
    }
  }, [config.visible])

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!config.visible) return null

  return (
    <SplashAnimation amount={config.amount} isCurrentUser={config.isCurrentUser} onHide={hide} onLottieFinish={onLottieFinish} table={table} />
  )
})

export { SplashSharedAmount }

SplashSharedAmount.displayName = 'SplashSharedAmount'
