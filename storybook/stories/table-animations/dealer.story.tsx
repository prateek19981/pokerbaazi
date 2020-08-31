import React, { FunctionComponent, useRef } from 'react'
import { AnimationDealer } from '../../../app/screens/table-main/components'
import { Text, TouchableOpacity, View } from 'react-native'
import { colors } from '@theme'
import { UseCase } from '../../views'

const positionsArray = [
  { x: 0, y: 0 },
  { x: 10, y: 40 },
  { x: 20, y: 20 },
  { x: 10, y: 0 },
  { x: 20, y: 40 },
  { x: 30, y: 30 },
  { x: 40, y: 20 },
  { x: 30, y: 0 }
]

export const DealerStory: FunctionComponent = props => {
  const dealerRef = useRef(null)
  const timestamp = 0

  const dealerShow = (time, dealPositionId) => {
    dealerRef.current && dealerRef.current.show(time, dealPositionId)
  }

  const dealerHide = (time) => {
    dealerRef.current && dealerRef.current.hide(time)
  }

  const dealerMove = (time, dealPositionId) => {
    dealerRef.current && dealerRef.current.move(time, dealPositionId)
  }

  return (
    <UseCase text="Dealer">
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <AnimationDealer
          ref={dealerRef}
          dealPositions={positionsArray}
        />
        <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'center' }}>
          <TouchableOpacity
            onPress={() => dealerShow(timestamp, 0)}
            style={{
              marginHorizontal: 5,
              paddingHorizontal: 5,
              paddingVertical: 5,
              backgroundColor: colors.palette.blue04,
              borderRadius: 8,
              marginTop: 50,
            }}
          >
            <Text style={{ color: colors.palette.white }}>Show dealer</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => dealerHide(timestamp)}
            style={{
              marginHorizontal: 5,
              paddingHorizontal: 5,
              paddingVertical: 5,
              backgroundColor: colors.palette.blue04,
              borderRadius: 8,
              marginTop: 50,
            }}
          >
            <Text style={{ color: colors.palette.white }}>Hide dealer</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => dealerMove(timestamp, 3)}
            style={{
              marginHorizontal: 5,
              paddingHorizontal: 5,
              paddingVertical: 5,
              backgroundColor: colors.palette.blue04,
              borderRadius: 8,
              marginTop: 50,
            }}
          >
            <Text style={{ color: colors.palette.white }}>Move dealer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </UseCase>
  )
}
