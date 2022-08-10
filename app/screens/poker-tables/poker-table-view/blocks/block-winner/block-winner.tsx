import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, TextInput } from 'react-native'

import { CustomImage, CustomLottieView } from '@components'
import { images, sin } from '@utils'

import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

import { BlockWinnerProps, BlockWinnerRef } from './block-winner.props'
import { styles } from './block-winner.styles'

import winTheButtonLottie from './assets/win-the-button-lottie.json'
import winnerLottie from './assets/winner-lottie.json'

const uniq = (a, key) => {
  const seen = {}
  return a.filter((item) => {
    const target = item[key]
    return Object.prototype.hasOwnProperty.call(seen, target) ? false : (seen[target] = true)
  })
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

const Winner: React.FunctionComponent<any> = memo(props => {
  const { duration, meta, abort, progress, blockOpacity } = props

  const { point, visible, amount, isWinTheButton } = meta

  const isNotWinTheButton = Animated.subtract(1, isWinTheButton)

  const opacity = Animated.multiply(Animated.subtract(1, abort), blockOpacity)
  const animatedPoint = { x: Animated.multiply(point.x, blockOpacity), y: Animated.multiply(point.y, blockOpacity) }

  const timeline = useMemo(
    () =>
      Animated.multiply(
        duration.WINNER_END,
        Animated.multiply(progress, visible),
      ),
    [progress, visible],
  )

  const { fadeIn } = useMemo(() => ({
    fadeIn: Animated.multiply(opacity, timeline.interpolate({
      inputRange: [duration.WINNER_START, duration.WINNER_SHOW, duration.WINNER_HIDE, duration.WINNER_END],
      outputRange: [0, 1, 1, 0],
    })),
  }), [timeline])

  const textAnimatedStyles = useMemo(() => {

    const animatedValue = sin(
      timeline.interpolate({
        inputRange: [duration.WINNER_START, duration.WINNER_SHOW],
        outputRange: [0, Math.PI / 2],
        extrapolate: 'clamp',
      }),
    )

    const translateY = Animated.multiply(animatedValue, -30)

    return [{ scale: animatedValue }, { translateY }]
  }, [timeline])

  return (
    <>
      <Animated.View
        style={[
          styles.GlowContainer,
          {
            opacity: fadeIn,
            transform: [{ translateX: animatedPoint.x }, { translateY: animatedPoint.y }],
          },
        ]}
      >
        <CustomImage source={images['image_winner_top_glow']} style={styles.WinnerImage} resizeMode={'contain'} />
      </Animated.View>

      <Animated.View
        ref={meta.winTheButtonLottieContainer}
        style={[styles.WinTheButtonLottieContainer, {
          opacity: Animated.multiply(isWinTheButton, fadeIn),
          transform: [{ translateX: animatedPoint.x }, { translateY: animatedPoint.y }],
        }]}>
        <CustomLottieView
          ref={meta.winTheButtonLottie}
          source={winTheButtonLottie}
        />
      </Animated.View>

      <Animated.View
        ref={meta.winnerLottieContainer}
        style={[styles.WinnerLottieContainer, {
          opacity: Animated.multiply(isNotWinTheButton, fadeIn),
          transform: [{ translateX: animatedPoint.x }, { translateY: animatedPoint.y }],
        }]}>
        <CustomLottieView
          loop={true}
          ref={meta.winnerLottie}
          source={winnerLottie}
        />
      </Animated.View>

      <AnimatedTextInput
        ref={amount}
        editable={false}
        underlineColorAndroid={null}
        style={[
          styles.Container,
          styles.AmountText,
          {
            opacity: fadeIn,
            transform: [
              { translateX: animatedPoint.x },
              { translateY: animatedPoint.y },
              ...textAnimatedStyles,
            ],
          },
        ]}
      />
    </>
  )
})

export const BlockWinner: React.FunctionComponent<BlockWinnerProps> = memo(
  forwardRef((props: BlockWinnerProps, ref: Ref<BlockWinnerRef>) => {
    const { points, duration, onStartAnimationStart, onStartAnimationEnd } = props

    const animations = useRef({
      start: null,
    }).current

    const abort = useRef(new Animated.Value(0)).current
    const progress = useRef(new Animated.Value(0)).current

    const metadata = useMemo(
      () =>
        points.winner.map((point, id) => ({
          id,
          point,
          visible: new Animated.Value(0),
          isWinTheButton: new Animated.Value(0),

          amount: { current: null },
          winTheButtonLottie: { current: null },
          winTheButtonLottieContainer: { current: null },
          winnerLottie: { current: null },
          winnerLottieContainer: { current: null },
        })),
      [points],
    )

    const reset = () => {
      progress.setValue(0)
      abort.setValue(0)
      metadata.forEach(meta => {
        if (meta.visible) {
          meta.visible.stopAnimation()
          meta.visible.setValue(0)
          meta.isWinTheButton.setValue(0)
          meta.amount.current && meta.amount.current.setNativeProps({ text: `0` })
          if (meta.winTheButtonLottie.current) {
            meta.winTheButtonLottie.current.pause()
            meta.winTheButtonLottie.current.reset()
          }
          if (meta.winnerLottie.current) {
            meta.winnerLottie.current.pause()
            meta.winnerLottie.current.reset()
          }
          meta.winTheButtonLottieContainer.current && meta.winTheButtonLottieContainer.current.setNativeProps({ style: { zIndex: 0 } })
        }
      })
      if (animations.start) {
        animations.start.stop()
        animations.start = null
      }
    }

    const show = (time, winners) => {
      if (!winners.length) {
        return null
      }

      onStartAnimationStart && onStartAnimationStart()
      animations.start && reset()

      uniq(winners, 'seatId').forEach((winner, index) => {
        const meta = metadata[index]
        if (meta) {
          if (winner.isWinTheButton) {
            meta.winTheButtonLottieContainer.current && meta.winTheButtonLottieContainer.current.setNativeProps({ style: { zIndex: Z_INDEX_BLOCKS.WINNER_LOTTIE_BUTTON } })
            meta.isWinTheButton.setValue(1)
            meta.winTheButtonLottie.current && meta.winTheButtonLottie.current.play()
          }

          meta.winnerLottie.current && meta.winnerLottie.current.play()

          points.shiftPoint(winner.seatId, meta.point)
          if (meta.amount.current && winner.winnerProfit) {
            meta.amount.current.setNativeProps({
              text: [0, '0', '0BB'].includes(winner.winnerProfit) ? '' : `+${winner.winnerProfit}`
            })
          }
          meta.visible.setValue(1)
        }
      })

      if (time < duration.WINNER_END) {
        time > 0 && progress.setValue(time / duration.WINNER_END)
        animations.start = Animated.timing(progress, {
          toValue: 1,
          duration: duration.WINNER_END - time,
          useNativeDriver: true,
        })
        animations.start.start(({ finished }) => {
          animations.start = null
          onStartAnimationEnd && onStartAnimationEnd()
          finished && reset()
        })
      }
    }

    // Only used in storybook
    const hide = (time: number) => {
      const WINNING_HIDE_DURATION = duration.WINNER_END - duration.WINNER_HIDE
      if (animations.start && time < WINNING_HIDE_DURATION) {
        time > 0 && abort.setValue(time / duration.WINNER_END)
        Animated.timing(abort, {
          toValue: 1,
          duration: WINNING_HIDE_DURATION - time,
          useNativeDriver: true,
        }).start(({ finished }) => {
          finished && reset()
        })
      }
    }

    useImperativeHandle(ref, () => ({ show, hide, reset }))

    const components = metadata.map(meta => (
      <Winner
        duration={duration}
        key={meta.id}
        meta={meta}
        abort={abort}
        progress={progress}
        blockOpacity={points.seatOpacity}
      />
    ))

    return <>{components}</>
  })
)
