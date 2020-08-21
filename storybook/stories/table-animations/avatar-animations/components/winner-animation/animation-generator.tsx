import React, { useEffect, useRef, useMemo } from 'react'
import { Animated, Easing } from 'react-native'
import images from '../../../assets'
import { styles } from './winner-animation.styles'

export const useAnimationsGenerator = () => {
  const newArr = []
  const newAnimations = []
  const particles = 20
  const { current: loop } = useRef([])
  const { current: animatedValuesArray } = useRef([])
  const animationOptions = useRef({
    particlesArr: [],
    animations: [],
  }).current

  useEffect(() => {
    console.log('useAnimationsGenerator')
    const getRandomArbitrary = (min, max) => {
      return Math.random() * (max - min) + min
    }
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

    for (let i = 0; i < particles; i++) {
      const delay = getRandomArbitrary(0, 3000)
      animatedValuesArray.push(new Animated.ValueXY({ x: 0, y: 0 }))
      loop.push(new Animated.Value(0))
      newAnimations.push(
        Animated.parallel([
          Animated.timing(animatedValuesArray[i], {
            toValue: { x: 5, y: 5 },
            duration: 4000,
            useNativeDriver: true,
            easing: Easing.linear,
          }),
          Animated.timing(loop[i], {
            toValue: 10,
            duration: 4000 - delay,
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
                { scale: loopAnimation },
                { rotate: rotate },
              ],
            },
          ]}
        />,
      )
    }
    animationOptions.animations = newAnimations
    animationOptions.particlesArr = newArr
  }, [])

  return { animationOptions, loop, animatedValuesArray }
}
