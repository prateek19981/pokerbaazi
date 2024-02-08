import React, { memo, useCallback, useEffect, useState } from 'react'
import { Animated, TextStyle, View, ViewStyle } from 'react-native'

import { styles } from './animated-numbers-with-images.styles'
import { images } from '@utils'
import { CustomImage } from '@components'

interface AnimatedNumberProps {
  value: number
  height?: number
  prevValue: number
  numberStyle?: TextStyle
  containerStyle?: ViewStyle
  numberImages: any
  newValueUpdated?: boolean
  setNewValueUpdated?: () => void
  onAnimationFinished?: () => void
}

const NumberElement = memo((props: any) => {

  const {
    value,
    height,
    numberStyle,
    duration,
    onAnimationFinished,
    numberImages = [],
    newValueUpdated,
    setNewValueUpdated,
    prevValue,
  } = props

  const animatedValue = new Animated.Value(newValueUpdated ? +prevValue : 0)
  const animatedStyle = {
    height,
    transform: [{ translateY: Animated.multiply(animatedValue, -height) }],
  }

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: +value,
      duration,
      useNativeDriver: true,
    }).start(({ finished }) => {
      setNewValueUpdated(true)
      !newValueUpdated && finished && onAnimationFinished?.()
    })
  }, [value])

  return (
    <Animated.View style={animatedStyle}>
      {numberImages.map((number) => (
        <CustomImage
          source={images[number.name]}
          key={`${number.id}`}
          style={[styles.NumberText, numberStyle, { height }]}
          resizeMode={'contain'}
        ></CustomImage>
      ))}
    </Animated.View>
  )
})

/**
 * Initial duration is 0 - For animating number to its previous value
 * Duration is set to 1200 - if difference of previous and next number is greater than 10
 * Duration is set to 900 - if difference is previous and next number greater than 10
 */
const getAnimationDuration = (value, prevValue) => {
  let duration: number
  if (value - prevValue > 10) {
    duration = 1200
  } else {
    duration = 900
  }
  return duration
}

const AnimatedNumberWithImagesComponent = (props: AnimatedNumberProps) => {
  const { value, prevValue, height, containerStyle, numberStyle, numberImages } = props

  const [newValueUpdated, setNewValueUpdated] = useState(false)

  const newValueArray = String(value).split('')
  const prevValueArray = String(prevValue).split('')

  const [valuesArray, setValuesArray] = useState(prevValueArray)

  const finalHeight = height || containerStyle?.height || 50

  // After previous number is shown to the user, we are updating it to new number to show the change in number animation
  const onNumberUpdated = useCallback(() => {
    setTimeout(() => { setValuesArray(newValueArray) }, 1500)
  }, [newValueArray])

  return (
    <View style={[styles.Container, containerStyle, { height: finalHeight }]}>
      {valuesArray?.map((item, index) => {
        return (
          <NumberElement
            key={`${index}`}
            value={item}
            height={finalHeight}
            numberStyle={numberStyle}
            duration={getAnimationDuration(value, prevValue)}
            numberImages={numberImages}
            newValueUpdated={newValueUpdated}
            setNewValueUpdated={setNewValueUpdated}
            onAnimationFinished={onNumberUpdated}
            prevValue={prevValueArray[index] || 0}
          />
        )
      })}
    </View>
  )
}

export const AnimatedNumberWithImages = memo(AnimatedNumberWithImagesComponent)
