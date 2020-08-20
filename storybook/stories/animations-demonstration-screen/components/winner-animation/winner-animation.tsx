import React, { useRef, memo, forwardRef, useImperativeHandle, useState, useEffect, useMemo, Ref } from 'react'
import { Animated, Easing, Text, TouchableOpacity, View } from 'react-native'
import images from '../../assets'
import { styles } from './winner-animation.styles'

import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../../../views'
import { Button } from 'react-native-elements'
import { useNavigation } from '@react-navigation/native'

import { Value, Clock, useCode, startClock, cond, eq, add, interpolate } from 'react-native-reanimated'

declare const module

interface Props {
  ref?: Ref<{ startAnimation: any }>
}

export const Winner: React.FunctionComponent<Props> = memo(
  forwardRef((props: Props, ref) => {
    const { current: winner } = useRef<Animated.Value>(new Animated.Value(0))
    const { current: amountOpacity } = useRef<Animated.Value>(new Animated.Value(0))
    const { current: amountTransform } = useRef<Animated.Value>(new Animated.Value(0))
    const [winnerOptions, setWinnerOptions] = useState({
      amount: 0,
      onAnimationEnd: null,
      index: 0,
      translateY: 0,
    })
    // const [amount, setAmount] = useState(0)

    const getRandomArbitrary = (min, max) => {
      return Math.random() * (max - min) + min
    }

    const bottomLayerGlow = images.winner_bottom_glow
    const midLayerGlow = images.winner_mid_glow
    const topLayerGlow = images.winner_top_glow
    const bottomLayerStreaks = images.streaks_bottom
    const topLayerStreaks = images.streaks_top
    const particles = 40
    const { current: animatedValuesArray } = useRef([])
    const { current: loop } = useRef([])
    const { current: streaksAnimation } = useRef<Animated.Value>(new Animated.Value(0))
    const [animationOptions, setParticlesArr] = useState({
      particlesArr: [],
      animations: [],
    })

    const { current: topGlowOpacity } = useRef<Animated.Value>(new Animated.Value(0))
    const { current: midGlowOpacity } = useRef<Animated.Value>(new Animated.Value(0))
    const { current: bottomGlowOpacity } = useRef<Animated.Value>(new Animated.Value(0))
    const { current: topStreaksOpacity } = useRef<Animated.Value>(new Animated.Value(0))
    const { current: bottomStreaksOpacity } = useRef<Animated.Value>(new Animated.Value(0))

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
          return images.cloud_blob1
        case 2:
          return images.cloud_blob2
        case 3:
          return images.cloud_blob3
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

    const animationsGenerator = () => {
      if (animationOptions.animations.length === particles && animationOptions.particlesArr.length === particles) { return null }
      const newArr = []
      const newAnimations = []
      for (let i = 0; i < particles; i++) {
        const delay = getRandomArbitrary(0, 3000)

        animatedValuesArray.push(new Animated.ValueXY({ x: 0, y: 0 }))
        loop.push(new Animated.Value(0))
        newAnimations.push(
          Animated.parallel([
            Animated.timing(animatedValuesArray[i], {
              toValue: { x: 5, y: 5 },
              duration: 4000,
              // delay: getRandomArbitrary(0, 300),
              useNativeDriver: true,
              easing: Easing.linear,
            }),
            Animated.timing(loop[i], {
              toValue: 10,
              duration: 4000 - delay,
              // delay,
              useNativeDriver: true,
              easing: Easing.linear,
            }),
          ]),
        )

        const randomParticle = getRandomParticle(Math.floor(getRandomArbitrary(1, 9)))
        const radius = 34
        const randomAngle = Math.random() * Math.PI * 2
        const center = 25
        const xRandom = Math.cos(randomAngle) * (getRandomArbitrary(1, 1.8) * radius) + radius
        const yRandom = Math.sin(randomAngle) * (getRandomArbitrary(1, 1.8) * radius) + radius
        const animatedX = animatedValuesArray[i].x.interpolate({
          inputRange: [0, 2, 2, 4, 4, 5],
          outputRange: [center, xRandom, center, xRandom, center, xRandom],
        })
        const animatedY = animatedValuesArray[i].y.interpolate({
          inputRange: [0, 2, 2, 4, 4, 5],
          outputRange: [center, yRandom, center, yRandom, center, yRandom],
        })
        const loopAnimation = loop[i].interpolate({
          inputRange: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
          outputRange: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
        })
        const rotate = loop[i].interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', `${randomAngle}deg`],
        })
        newArr.push(
          <Animated.Image
            key={`index${i}`}
            source={randomParticle}
            style={[
              styles.particle,
              {
                position: 'absolute',
                opacity: loopAnimation,
                transform: [
                  { translateX: animatedX },
                  { translateY: animatedY },
                  { scaleX: loopAnimation },
                  { scaleY: loopAnimation },
                  { rotate: rotate },
                ],
              },
            ]}
          />,
        )
        setParticlesArr({
          particlesArr: newArr,
          animations: newAnimations,
        })
      }
    }

    useEffect(() => {
      animationsGenerator()
    }, [])

    const winnerAnimation = () => {
      // setTimeout(() => playSound('winner'), 500)
      Animated.parallel([
        Animated.timing(amountTransform, {
          toValue: 1,
          delay: 300,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(amountOpacity, {
            toValue: 1,
            delay: 700,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(amountOpacity, {
            delay: 1700,
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(winner, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(winner, {
            delay: 2000,
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(topGlowOpacity, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(topGlowOpacity, {
            delay: 1500,
            toValue: 0,
            duration: 1500,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(midGlowOpacity, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(midGlowOpacity, {
            delay: 1800,
            toValue: 0,
            duration: 1200,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(bottomGlowOpacity, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(bottomGlowOpacity, {
            delay: 1700,
            toValue: 0,
            duration: 1300,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(topStreaksOpacity, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(topStreaksOpacity, {
            delay: 2100,
            toValue: 0,
            duration: 900,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(bottomStreaksOpacity, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(bottomStreaksOpacity, {
            delay: 2050,
            toValue: 0,
            duration: 950,
            useNativeDriver: true,
          }),
        ]),
        Animated.timing(streaksAnimation, {
          toValue: 6,
          duration: 4000,
          useNativeDriver: true,
        }),
        ...animationOptions.animations,
      ]).start(() => {
        amountTransform.setValue(0)
        streaksAnimation.setValue(0)
        loop.forEach(el => el.setValue(0))
        animatedValuesArray.forEach(el => el.setValue({ x: 0, y: 0 }))
        winnerOptions.onAnimationEnd && winnerOptions.onAnimationEnd()
      })
    }

    useImperativeHandle(ref, () => ({
      startAnimation(amount, index, onAnimationEnd, translateY) {
        console.log('params', amount, index, onAnimationEnd, translateY)
        setWinnerOptions({
          amount,
          index,
          onAnimationEnd,
          translateY,
        })
        winnerAnimation()
      },
    }))

    const amountTextStyle = () => {
      if (winnerOptions.index === 1) {
        return topAmountTranslateY
      } else {
        return amountTranslateY
      }
    }

    // const imagesComponent = useMemo(() => (
    //   <Animated.View
    //     style={styles.winner}
    //   >
    //     {console.log('render')}
    //     {animationOptions.particlesArr}
    //     <Animated.Image source={bottomLayerGlow} style={[styles.winnerImage, { opacity: bottomGlowOpacity }, { transform: [{ scaleX: bottomGlowOpacity }, { scaleY: bottomGlowOpacity }] }]} resizeMode={"contain"} />
    //     <Animated.Image source={midLayerGlow} style={[styles.winnerImage, { opacity: midGlowOpacity }, { transform: [{ scaleX: midGlowOpacity }, { scaleY: midGlowOpacity }] }]} resizeMode={"contain"} />
    //     <Animated.Image source={topLayerGlow} style={[styles.winnerImage, { opacity: topGlowOpacity }, { transform: [{ scaleX: topGlowOpacity }, { scaleY: topGlowOpacity }] }]} resizeMode={"contain"} />
    //     <Animated.Image source={bottomLayerStreaks} style={[styles.winnerImage, { opacity: bottomStreaksOpacity }, { transform: [{ rotate: bottomStreaksRotate }, { scaleX: bottomStreaksOpacity }, { scaleY: bottomStreaksOpacity }] }]} resizeMode={"contain"} />
    //     <Animated.Image source={topLayerStreaks} style={[styles.winnerImage, { opacity: topStreaksOpacity }, { transform: [{ rotate: topStreaksRotate }, { scaleX: topStreaksOpacity }, { scaleY: topStreaksOpacity }] }]} resizeMode={"contain"} />
    //   </Animated.View>
    // ), [])

    return (
      <>
        <Animated.View style={styles.winner}>
          {console.log('render')}
          {animationOptions.particlesArr}
          <Animated.Image
            source={bottomLayerGlow}
            style={[
              styles.winnerImage,
              { opacity: bottomGlowOpacity },
              { transform: [{ scaleX: bottomGlowOpacity }, { scaleY: bottomGlowOpacity }] },
            ]}
            resizeMode={'contain'}
          />
          <Animated.Image
            source={midLayerGlow}
            style={[
              styles.winnerImage,
              { opacity: midGlowOpacity },
              { transform: [{ scaleX: midGlowOpacity }, { scaleY: midGlowOpacity }] },
            ]}
            resizeMode={'contain'}
          />
          <Animated.Image
            source={topLayerGlow}
            style={[
              styles.winnerImage,
              { opacity: topGlowOpacity },
              { transform: [{ scaleX: topGlowOpacity }, { scaleY: topGlowOpacity }] },
            ]}
            resizeMode={'contain'}
          />
          <Animated.Image
            source={bottomLayerStreaks}
            style={[
              styles.winnerImage,
              { opacity: bottomStreaksOpacity },
              {
                transform: [
                  { rotate: bottomStreaksRotate },
                  { scaleX: bottomStreaksOpacity },
                  { scaleY: bottomStreaksOpacity },
                ],
              },
            ]}
            resizeMode={'contain'}
          />
          <Animated.Image
            source={topLayerStreaks}
            style={[
              styles.winnerImage,
              { opacity: topStreaksOpacity },
              {
                transform: [{ rotate: topStreaksRotate }, { scaleX: topStreaksOpacity }, { scaleY: topStreaksOpacity }],
              },
            ]}
            resizeMode={'contain'}
          />
        </Animated.View>
        <Animated.Text
          style={[
            styles.amountText,
            { opacity: amountOpacity },
            {
              transform: [{ scaleX: amountTransform }, { scaleY: amountTransform }],
            },
          ]}
        >{`+${winnerOptions.amount}`}</Animated.Text>
      </>
    )
  }),
)
