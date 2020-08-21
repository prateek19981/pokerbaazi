import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing } from 'react-native'
import images from '../../../assets'
import { styles } from './winner-animation.styles'

declare const module

interface Props {
  ref?: Ref<{ startWinnerAnimation: any }>
}

export const Winner: React.FunctionComponent<Props> = memo(
  forwardRef((props: Props, ref) => {
    const { current: winner } = useRef<Animated.Value>(new Animated.Value(0.5))
    const { current: amountTransform } = useRef<Animated.Value>(new Animated.Value(0))
    const position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current
    const [winnerOptions, setWinnerOptions] = useState({
      amount: 0,
      onAnimationStart: null,
      onAnimationEnd: null,
      index: 0,
      translateY: 0,
      particlesArr: [],
      animations: [],
      loop: [],
      animatedValuesArray: []
    })
    const loaded = useRef(false)

    const getRandomArbitrary = (min, max) => {
      return Math.random() * (max - min) + min
    }

    const bottomLayerGlow = images.winnerBottomGlow
    const midLayerGlow = images.winnerMidGlow
    const topLayerGlow = images.winnerTopGlow
    const bottomLayerStreaks = images.streaksBottom
    const topLayerStreaks = images.streaksTop

    const { current: streaksAnimation } = useRef<Animated.Value>(new Animated.Value(0))

    const glow = winner.interpolate({
      inputRange: [0, 1],
      outputRange: [0.5, 1]
    })

    const topStreaksRotate = streaksAnimation.interpolate({
      inputRange: [0, 4],
      outputRange: ['0deg', '80deg'],
    })
    const bottomStreaksRotate = streaksAnimation.interpolate({
      inputRange: [0, 4],
      outputRange: ['0deg', '-50deg'],
    })

    const topStreaksScale = streaksAnimation.interpolate({
      inputRange: [0, 1, 2, 3, 4, 5, 6],
      outputRange: [0, 0.9, 1, 0.9, 1.15, 1, 0],
    })
    const bottomStreaksScale = streaksAnimation.interpolate({
      inputRange: [0, 1, 2, 3, 4, 5, 6],
      outputRange: [0, 0.9, 1.15, 1.1, 1, 0.9, 0],
    })

    const amountTranslateY = amountTransform.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -25],
    })

    const topAmountTranslateY = amountTransform.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 85],
    })

    const getRandomParticle = index => {
      switch (index) {
        case 1:
          return images.cloudBlob1
        case 2:
          return images.cloudBlob2
        case 3:
          return images.cloudBlob3
        case 4:
          return images.star1
        case 5:
          return images.star2
        case 6:
          return images.star3
        case 7:
          return images.star4
        case 8:
          return images.star5
        case 9:
          return images.star6
      }
    }

    const winnerAnimation = () => {
      winnerOptions.onAnimationStart && winnerOptions.onAnimationStart()
      Animated.parallel([
        Animated.timing(amountTransform, {
          toValue: 1,
          delay: 300,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(winner, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(winner, {
            delay: 2000,
            toValue: 0.5,
            duration: 1000,
            useNativeDriver: true,
          }),
        ]),
        Animated.timing(streaksAnimation, {
          toValue: 6,
          duration: 4000,
          useNativeDriver: true,
        }),
        ...winnerOptions.animations,
      ]).start(() => {
        const updatedAnimatedValuesArray = winnerOptions.animatedValuesArray
        const updateLoopAnimation = winnerOptions.loop
        amountTransform.setValue(0)
        streaksAnimation.setValue(0)
        updatedAnimatedValuesArray.forEach(el => el.setValue({ x: 0, y: 0 }))
        updateLoopAnimation.forEach(el => el.setValue(0))
        winnerOptions.onAnimationEnd && winnerOptions.onAnimationEnd()
        setWinnerOptions({
          ...winnerOptions,
          loop: updateLoopAnimation,
          animatedValuesArray: updatedAnimatedValuesArray
        })
      })
    }

    useImperativeHandle(ref, () => ({
      startWinnerAnimation(amount, index, onAnimationStart, onAnimationEnd, translateY, generetedAnimation, winnerPosition) {
        position.setValue(winnerPosition)
        setWinnerOptions({
          amount,
          index,
          onAnimationStart,
          onAnimationEnd,
          translateY,
          particlesArr: generetedAnimation.animationOptions.particlesArr,
          animations: generetedAnimation.animationOptions.animations,
          loop: generetedAnimation.loop,
          animatedValuesArray: generetedAnimation.animatedValuesArray
        })
      },
    }))

    useEffect(() => {
      if (loaded.current) {
        winnerAnimation()
      } else {
        loaded.current = true
      }
    }, [winnerOptions.particlesArr, winnerOptions.amount, winnerOptions.index, winnerOptions.onAnimationEnd, winnerOptions.translateY])

    const amountTextStyle = () => {
      if (winnerOptions.index === 1) {
        return topAmountTranslateY
      } else {
        return amountTranslateY
      }
    }

    const imageStyle = [
      styles.winnerImage,
      { opacity: winner },
      { transform: [{ scale: winner }] },
    ]

    return (
      <>
        <Animated.View style={[styles.winner, {
          transform: [
            { translateX: position.x },
            { translateY: position.y }
          ],
        }]}>
          {winnerOptions.particlesArr}
          {console.log('render')}
          <Animated.Image source={bottomLayerGlow} style={imageStyle} resizeMode={'contain'}
          />
          <Animated.Image source={midLayerGlow} style={imageStyle} resizeMode={'contain'}
          />
          <Animated.Image source={topLayerGlow} style={imageStyle} resizeMode={'contain'}
          />
          <Animated.Image source={bottomLayerStreaks}
            style={[
              styles.winnerImage,
              { opacity: winner },
              {
                transform: [
                  { rotate: bottomStreaksRotate },
                  { scale: winner },
                ],
              },
            ]}
            resizeMode={'contain'}
          />
          <Animated.Image
            source={topLayerStreaks}
            style={[
              styles.winnerImage,
              { opacity: winner },
              {
                transform: [{ rotate: topStreaksRotate }, { scale: winner }],
              },
            ]}
            resizeMode={'contain'}
          />
        </Animated.View>
        <Animated.Text
          style={[
            styles.amountText,
            { opacity: winner },
            {
              transform: [{ scale: amountTransform }],
            },
          ]}
        >{`+${winnerOptions.amount}`}</Animated.Text>
      </>
    )
  })
)
