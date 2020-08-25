import React, { useRef, FunctionComponent } from 'react'
import { Spinner } from '../../../app/screens/table-main/components'
import { Text, TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { UseCase } from '../../views'

export const SpinnerStory: FunctionComponent = props => {
  const spinnerRef = useRef(null)
  const spinnerPosition = { x: 0, y: 0 }

  const spinner = (time, position, onAnimationStart, onAnimationEnd) => {
    spinnerRef.current && spinnerRef.current.startTimerAnimation(time, position, onAnimationStart, onAnimationEnd)
  }

  const spinnerAbort = () => {
    spinnerRef.current && spinnerRef.current.abort()
  }

  const spinnerAnimationStartCallBack = () => console.log('spinner start')
  const spinnerAnimationEndCallback = () => console.log('spinner end')

  return (
    <UseCase text="Spinner">
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Spinner ref={spinnerRef}/>
        <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'center' }}>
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
    </UseCase>
  )
}
