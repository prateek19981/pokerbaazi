import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'

import { Device, CustomSvg } from '@utils'
import { colors as appColors } from '@theme'

import { PlaceholderProps } from './placeholder.props'
import { styles } from './placeholder.styles'

const windowWidth = Device.screenWidth
const windowHeight = Device.screenHeight

const animateValue = new Animated.Value(0)
const fadeValue = new Animated.Value(1)
const AnimatedSvg = Animated.createAnimatedComponent(CustomSvg.Svg)

const PlaceholderView: React.FunctionComponent<PlaceholderProps> = (props) => {
  const {
    visible,
    placeholders,
    containerStyle,
    fadeDuration = 150,
    tileHeight,
    itemsOnOneTile,
    duration = 5000,
    fadeDelay = 0,
    angle = 70,
    onAnimationFinished,
    colors = [appColors.palette.greyC5, appColors.palette.greyEB, appColors.palette.greyC5],
    backgroundColor = appColors.palette.greyC5,
    location = [0.1, 0.5, 0.9],
  } = props

  const [animationData, setAnimationData] = useState([])
  const shimmerAnimation = useRef(
    Animated.loop(
      Animated.timing(animateValue, {
        toValue: 1,
        duration,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ),
  ).current

  const fadeOutAnimation = Animated.timing(fadeValue, {
    toValue: 0,
    duration: fadeDuration,
    delay: fadeDelay,
    useNativeDriver: true,
  })

  const setPlaceholderVisibility = useCallback(() => {
    fadeOutAnimation.start(({ finished }) => {
      if (finished) {
        !!onAnimationFinished && onAnimationFinished()
      }
    })
  }, [fadeOutAnimation, onAnimationFinished])

  const getShimmerHorizontalShift = useCallback(height => {
    const radius = height / Math.sin((angle * Math.PI) / 180)
    return radius * Math.cos((angle * Math.PI) / 180)
  }, [angle])

  const onTileMeasure = useCallback(() => {
    const tileItemsMeasures = []
    for (let index = 0; index < itemsOnOneTile; index++) {
      const { top: y, height, width } = placeholders[index]
      const x =
        placeholders[index].left +
        Number(containerStyle ? containerStyle.marginLeft || containerStyle.marginHorizontal : 0)

      const travelDistance = getShimmerHorizontalShift(windowHeight) + windowWidth
      const centerX = x + width / 2
      const factorX = 16 / width
      const factorY = 16 / height
      const angleX = Math.sin(angle * (Math.PI / 180)) * factorX
      const angleY = Math.cos(angle * (Math.PI / 180)) * factorY

      for (let tileIndex = 0; tileIndex < placeholders.length / itemsOnOneTile; tileIndex++) {
        const centerY = y + tileHeight * tileIndex + height / 2
        const animationShift = getShimmerHorizontalShift(centerY)
        tileItemsMeasures[tileIndex * itemsOnOneTile + index] = {
          x1: 0.5 - angleX,
          y1: 0.5 - angleY,
          x2: 0.5 + angleX,
          y2: 0.5 + angleY,
          startPosition: -centerX - animationShift,
          endPosition: -centerX - animationShift + travelDistance,
        }
      }
    }
    setAnimationData([...tileItemsMeasures])
    shimmerAnimation.start()
  }, [angle, containerStyle, getShimmerHorizontalShift, itemsOnOneTile, placeholders, shimmerAnimation, tileHeight])

  useEffect(() => {
    fadeValue.setValue(1)
    onTileMeasure()
    return () => {
      shimmerAnimation.stop()
      onAnimationFinished && onAnimationFinished()
    }
  }, [onAnimationFinished, onTileMeasure, shimmerAnimation])

  useEffect(() => {
    if (visible) {
      fadeValue.setValue(1)
    } else {
      setPlaceholderVisibility()
    }
  }, [setPlaceholderVisibility, visible])

  const renderPlaceholderItem = (item, index) => {
    const { width, height, top, left } = item || {}
    const { x1 = 0, y1 = 0, x2 = 1, y2 = 1, startPosition = 0, endPosition = 0 } = animationData[index] || {}
    const animateValueX = animateValue.interpolate({
      inputRange: [0, 1],
      outputRange: [startPosition, endPosition],
    })

    return (
      <View
        key={`Placeholder${index}`}
        style={[styles.PlaceholderWrapper, { width, height, backgroundColor, top, left }]}
      >
        <View style={[styles.ContentContainer, { width, height }]}>
          <AnimatedSvg
            style={[
              styles.Flex,
              {
                opacity: fadeValue.interpolate({
                  inputRange: [0, 0.99, 1],
                  outputRange: [0, 0.5, 1],
                }),
                transform: [{ translateX: animateValueX }],
              },
            ]}
            width="100%"
            height="100%"
          >
            <CustomSvg.Defs>
              <CustomSvg.LinearGradient id="grad" x1={x1} y1={y1} x2={x2} y2={y2}>
                {colors.map((color, index) => (
                  <CustomSvg.Stop key={index} offset={location[index]} stopColor={color} />
                ))}
              </CustomSvg.LinearGradient>
            </CustomSvg.Defs>
            <CustomSvg.Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
          </AnimatedSvg>
        </View>
      </View>
    )
  }
  return (
    <Animated.View pointerEvents={'none'} style={[styles.Container, { opacity: fadeValue }, containerStyle]}>
      {placeholders.map(renderPlaceholderItem)}
    </Animated.View>
  )
}

export const Placeholder = memo(PlaceholderView)
