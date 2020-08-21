import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import { Animated, Text, TouchableOpacity, View } from 'react-native'
import { Winner } from './components/winner-animation/winner-animation'
import { Spinner } from './components/spinner/spinner'
import { colors } from '@theme'
import { useAnimationsGenerator } from './components/winner-animation/animation-generator'

import { storiesOf } from '@storybook/react-native'

declare const module

export const AnimationsDemonstration: React.FunctionComponent = props => {
  // const winnerRef = useRef(null)
  const spinnerRef = useRef(null)
  const spinnerPosition = { x: 0, y: 0 }
  // const winnerPosition = { x: 0, y: 0 }
  // const generetedAnimation = useAnimationsGenerator()

  // const winner = (amount, index, onAnimationStart, onAnimationEnd, translateY, generetedAnimation, winnerPosition) => {
  //   winnerRef.current.startWinnerAnimation(amount, index, onAnimationStart, onAnimationEnd, translateY, generetedAnimation, winnerPosition)
  // }

  const spinner = (time, position, onAnimationStart, onAnimationEnd) => {
    spinnerRef.current && spinnerRef.current.startTimerAnimation(time, position, onAnimationStart, onAnimationEnd)
  }

  const spinnerAbort = () => {
    spinnerRef.current && spinnerRef.current.abort()
  }

  const getRandomInit = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min

  // const winnerAnimationStartCallBack = () => console.log('winner start')
  // const winnerAnimationEndCallback = () => console.log('winner end')
  const spinnerAnimationStartCallBack = () => console.log('spinner start')
  const spinnerAnimationEndCallback = () => console.log('spinner end')

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {/* {[1, 2, 3].map((el, index) => <Winner key={`index${index}`} ref={winnerRef}/>)} */}
      <Spinner ref={spinnerRef}/>
      <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'center' }}>
        {/* <TouchableOpacity */}
        {/*  onPress={() => winner(getRandomInit(0, 300), 1, winnerAnimationStartCallBack, winnerAnimationEndCallback, 1, generetedAnimation, winnerPosition)} */}
        {/*  style={{ */}
        {/*    marginHorizontal: 5, */}
        {/*    paddingHorizontal: 5, */}
        {/*    paddingVertical: 5, */}
        {/*    backgroundColor: colors.palette.blue04, */}
        {/*    borderRadius: 8, */}
        {/*    marginTop: 300, */}
        {/*  }} */}
        {/* > */}
        {/*  <Text style={{ color: colors.palette.white }}>Start Winner</Text> */}
        {/* </TouchableOpacity> */}
        <TouchableOpacity
          onPress={() => spinner(12, spinnerPosition, spinnerAnimationStartCallBack, spinnerAnimationEndCallback)}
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

storiesOf('Poker Story', module).add('Avatar animations', () => <AnimationsDemonstration/>)
