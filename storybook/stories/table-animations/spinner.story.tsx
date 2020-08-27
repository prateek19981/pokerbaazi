import React, { useRef, FunctionComponent } from 'react'
import { Spinner } from '../../../app/screens/table-main/components'
import { Text, TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { UseCase } from '../../views'

const positionsArray = [
  { x: 0, y: 0 },
  { x: 10, y: 40 },
  { x: 20, y: 20 },
  { x: 10, y: 25 },
  { x: 20, y: 40 },
  { x: 30, y: 30 },
  { x: 40, y: 20 },
  { x: 30, y: 0 }
]

export const SpinnerStory: FunctionComponent = props => {
  const spinnerRef = useRef(null)
  const timestamp = 3000

  const spinner = (time, userPositionId, seconds) => {
    spinnerRef.current && spinnerRef.current.showTiming(time, userPositionId, seconds)
  }

  const spinnerAbort = () => {
    spinnerRef.current && spinnerRef.current.abort()
  }

  const spinnerAnimationStartCallBack = () => console.log('spinner start')
  const spinnerAnimationEndCallback = () => console.log('spinner end')

  return (
    <UseCase text="Spinner">
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Spinner
          ref={spinnerRef}
          userPositions={positionsArray}
          onAnimationStart={spinnerAnimationStartCallBack}
          onAnimationEnd={spinnerAnimationEndCallback}
        />
        <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'center' }}>
          <TouchableOpacity
            onPress={() => spinner(timestamp, 0, 12)}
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
