import React, { memo, useEffect, useRef, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { PlaceholderContainerProps } from './placeholder-container.props'
// import { Placeholder } from '..'
import { Placeholder } from '../placeholder/placeholder'
import { placeholderContainerStyles } from './placeholder-container.styles'
import { Device } from '../../utils'

const windowWidth = Device.screenWidth
const windowHeight = Device.screenHeight

const animateValue = new Animated.Value(0)
const fadeValue = new Animated.Value(1)

const Container: React.FunctionComponent<PlaceholderContainerProps> = (props) => {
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
  } = props

  const [animationData, setAnimationData] = useState(null)
  const shimmerAnimation = useRef(Animated.loop(
    Animated.timing(animateValue, {
      toValue: 1,
      duration,
      easing: Easing.linear,
      useNativeDriver: true,
    }))).current

  const fadeOutAnimation = Animated.timing(fadeValue, {
    toValue: 0,
    duration: fadeDuration,
    delay: fadeDelay,
    useNativeDriver: true,
  })

  const setPlaceholderVisibility = () => {
    fadeOutAnimation.start(({ finished }) => {
      if (finished) {
        !!onAnimationFinished && onAnimationFinished()
      }
    })
  }

  const getShimmerHorizontalShift = (height) => {
    const radius = height / Math.sin((angle * Math.PI) / 180)
    return (radius * Math.cos((angle * Math.PI) / 180))
  }

  const onTileMeasure = () => {
    const tileItemsMeasures = []
    for (let index = 0; index < itemsOnOneTile; index++) {
      const { top: y, height, width } = placeholders[index]
      const x = placeholders[index].left + Number(containerStyle ? (containerStyle.marginLeft || containerStyle.marginHorizontal) : 0)

      const travelDistance = getShimmerHorizontalShift(windowHeight) + windowWidth
      const centerX = x + width / 2
      const factorX = 16 / width
      const factorY = 16 / height
      const angleX = Math.sin(angle * (Math.PI / 180)) * factorX
      const angleY = Math.cos(angle * (Math.PI / 180)) * factorY

      for (let tileIndex = 0; tileIndex < placeholders.length / itemsOnOneTile; tileIndex++) {
        const centerY = y + (tileHeight * tileIndex) + (height / 2)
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
  }

  useEffect(() => {
    fadeValue.setValue(1)
    onTileMeasure()
    return () => {
      shimmerAnimation.stop()
      onAnimationFinished && onAnimationFinished()
    }
  }, [])

  useEffect(() => {
    if (visible) {
      fadeValue.setValue(1)
    } else {
      setPlaceholderVisibility()
    }
  }, [visible])

  return (
    <Animated.View
      pointerEvents={'none'}
      style={[placeholderContainerStyles.Wrapper, {
        opacity: fadeValue,
      }, containerStyle]}>
      {
        placeholders.map((item, i) => (
          <Placeholder
            key={`Placeholder-${i}`}
            height={item.height}
            width={item.width}
            top={item.top}
            left={item.left}
            visible={true}
            animateValue={animateValue}
            animationProps={animationData && animationData[i]}
            opacity={fadeValue}
          />
        ))
      }
    </Animated.View>
  )
}

export const PlaceholderContainer = memo(Container)
