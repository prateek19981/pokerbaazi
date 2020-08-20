import React, { useRef, memo, forwardRef, useImperativeHandle, useState, useEffect, Ref } from 'react'
import { Animated, Easing, Text, TouchableOpacity, View } from 'react-native'
import { Winner } from './components/winner-animation/winner-animation'
import { Spinner } from './components/spinner/spinner'
import { colors } from '@theme'

import { storiesOf } from '@storybook/react-native'
declare const module

export const AnimationsDemonstration: React.FunctionComponent = props => {
  const winnerRef = useRef(null)
  const spinnerRef = useRef(null)

  const winner = (amount, index, onAnimationEnd, translateY) => {
    winnerRef.current.startAnimation(amount, index, onAnimationEnd, translateY)
  }

  const spinner = time => {
    spinnerRef.current && spinnerRef.current.startAnimation(time)
  }

  const spinnerAbort = () => {
    spinnerRef.current && spinnerRef.current.abort()
  }

  const getRandomInit = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min

  const animationCallback = () => {
    console.warn('finished')
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Winner ref={winnerRef} />
      <Spinner ref={spinnerRef} />
      <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'center' }}>
        <TouchableOpacity
          onPress={() => winner(getRandomInit(0, 300), 1, animationCallback, 1)}
          style={{
            marginHorizontal: 5,
            paddingHorizontal: 5,
            paddingVertical: 5,
            backgroundColor: colors.palette.blue04,
            borderRadius: 8,
            marginTop: 300,
          }}
        >
          <Text style={{ color: colors.palette.white }}>Start Winner</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => spinner(12)}
          style={{
            marginHorizontal: 5,
            paddingHorizontal: 5,
            paddingVertical: 5,
            backgroundColor: colors.palette.blue04,
            borderRadius: 8,
            marginTop: 300,
          }}
        >
          <Text style={{ color: colors.palette.white }}>Start Spinner</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => spinnerAbort()}
          style={{
            marginHorizontal: 5,
            paddingHorizontal: 5,
            paddingVertical: 5,
            backgroundColor: colors.palette.blue04,
            borderRadius: 8,
            marginTop: 300,
          }}
        >
          <Text style={{ color: colors.palette.white }}>Stop Spinner</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

storiesOf('Poker Story', module).add('Animations demonstration screen', () => <AnimationsDemonstration />)
