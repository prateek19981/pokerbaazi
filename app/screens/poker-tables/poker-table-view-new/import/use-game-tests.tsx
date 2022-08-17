import React, { forwardRef, memo, useCallback, useMemo, useRef, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Button } from '@components'
import { colors } from '@theme'
import { Device } from '@utils'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'

import { PlayerPoints, SeatShiftAnimationType, StaticPoint, AnimatedPoint, FloatingPoint } from './use-game-points'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import { getPointCoordinates } from './use-game-points-native'

const styles = StyleSheet.create({

  TestContainer: {
    position: 'absolute',
    bottom: 130 * Device.tableScale,
    // left: '50%',
    // width: 240 * Device.tableScale,
    // marginLeft: -100 * Device.tableScale,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1001
  },

  // TestRoomId: {
  //   color: colors.palette.grey5C5,
  //   textAlign: 'left',
  //   width: 200,
  //   lineHeight: 20,
  //   fontSize: 9 * Device.tableScale,
  // },

  TestButton: {
    alignItems: 'center',
    height: 17 * Device.tableScale,
    marginVertical: 5 * Device.tableScale,
    marginHorizontal: 5 * Device.tableScale,
    paddingHorizontal: 5 * Device.tableScale,
    paddingVertical: 0,
  },

  TestButtonTitle: {
    fontSize: 12,
    textAlign: 'center'
  },

  Point: {
    zIndex: 100,
    position: 'absolute',
    width: 16 * Device.tableScale,
    height: 16 * Device.tableScale,
    borderRadius: 16 * Device.tableScale,
    marginLeft: -8 * Device.tableScale + Device.tableWidth / 2,
    marginTop: -8 * Device.tableScale + Device.tableHeight / 2,
    backgroundColor: colors.palette.red,
    alignItems: 'center',
  },

  PointLabel: {
    lineHeight: 16,
    fontSize: 12,
    textAlign: 'center',
  },

})

export const TestStaticPoints = (props: { points: readonly StaticPoint[], color: string }) => {

  const result = props.points.map((point, label) => {

    const style = {
      backgroundColor: props.color,
      transform: [
        { translateX: point.x },
        { translateY: point.y },
      ],
    }

    return (
      <View style={[styles.Point, style]} key={`point-${label}`}>
        <Text style={styles.PointLabel}>{label}</Text>
      </View>
    )

  })

  return <>{result}</>

}

export const TestMovingPoints = (props: { points: readonly AnimatedPoint[] | readonly FloatingPoint[], color: string }) => {

  const result = []

  for (let i = 0; i < props.points.length; i++) {

    const point = props.points[i]
    const label = i

    const coords = getPointCoordinates(
      point.params.value,
      point.points.seatShiftActual,
      point.points.seatShiftTarget,
      point.points.seatShiftTimeline,
      point.points.spreadingTimeline,
    )

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const style = useAnimatedStyle(() => {
      return {
        backgroundColor: props.color,
        // opacity: point.opacity.value,
        transform: [
          { translateX: coords.translateX },
          { translateY: coords.translateY },
        ],
      }
    })

    result.push(
      <Animated.View style={[styles.Point, style]} key={`point-${props.color}-${label}`}>
        <Text style={styles.PointLabel}>{label}</Text>
      </Animated.View>
    )
  }

  return <>{result}</>

}

export const useGameTests = (points: PlayerPoints, blocks, table?: PokerTableView | PokerTableViewNew) => {

  const seatId = useRef(0)

  const getNextShiftedSeatId = useCallback(() => {
    const allIds = Array(points.numberOfSeats)
      .fill(0).map((v, i) => i)
      .filter(item => item !== seatId.current)
    const randomIndex = Math.round(Math.random() * (allIds.length - 1))
    seatId.current = allIds[randomIndex]
    return seatId.current
  }, [])

  const handleTestShiftSeatsNone = useCallback(async () => {
    try {
      table && table.setShiftSeats(1)

      await Promise.all([
        blocks.dealCards.current.resetPercentage(),
        ...blocks.emoji?.current?.getAll().map(emoji => emoji.hide()) as any [],
        ...blocks.chatBubble.current?.getAll().map(bubble => bubble.hide()) as any []
      ])

      await points.shiftSeats(getNextShiftedSeatId())

      table && table.setShiftSeats(2)

    } catch (err) {
      console.log(`Shift Seats: ${JSON.stringify({ err })}`)
    }

  }, [])

  const handleTestShiftSeatsStandard = useCallback(async () => {
    blocks.emoji?.current?.getAll().forEach(emoji => emoji.hide())
    blocks.chatBubble.current?.getAll().forEach(bubble => bubble.hide())
    await points.shiftSeats(getNextShiftedSeatId(), SeatShiftAnimationType.Standard)
  }, [])

  const handleTestShiftSeatsOrbiting = useCallback(async () => {
    blocks.emoji?.current?.getAll().forEach(emoji => emoji.hide())
    blocks.chatBubble.current?.getAll().forEach(bubble => bubble.hide())
    await points.shiftSeats(getNextShiftedSeatId(), SeatShiftAnimationType.Orbiting)
  }, [])

  const handleTestShiftSeatsCentered = useCallback(async () => {
    blocks.emoji?.current?.getAll().forEach(emoji => emoji.hide())
    blocks.chatBubble.current?.getAll().forEach(bubble => bubble.hide())
    await points.shiftSeats(getNextShiftedSeatId(), SeatShiftAnimationType.Centered)
  }, [])

  const handleTestShiftSeatsCombined = useCallback(async () => {
    blocks.emoji?.current?.getAll().forEach(emoji => emoji.hide())
    blocks.chatBubble.current?.getAll().forEach(bubble => bubble.hide())
    await points.shiftSeats(getNextShiftedSeatId(), SeatShiftAnimationType.Combined)
  }, [])

  const cachedButtons = useMemo(() => {
    return (
      <>
        <View style={styles.TestContainer}>
          <Button buttonStyle={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeatsNone} title="Shift #1" />
          <Button buttonStyle={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeatsStandard} title="Shift #2" />
          <Button buttonStyle={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeatsOrbiting} title="Shift #3" />
          <Button buttonStyle={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeatsCentered} title="Shift #4" />
          <Button buttonStyle={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeatsCombined} title="Shift #5" />
        </View>
        {/* <TestStaticPoints points={pointsNew.seatPoints} color={'red'} /> */}
        {/* <TestStaticPoints points={pointsNew.dealerPoints} color={'red'} /> */}
        {/* <TestMovingPoints points={points.seats} color={'#FFFFFF'} /> */}
        {/* <TestMovingPoints points={points.chips} color={'#FFFFFF'} /> */}
        {/* <TestMovingPoints points={points.dealers} color={'#FF0000'} /> */}
        {/* <TestStaticPoints points={points.tableConfig['card'].points} color={'#FFFFFF'} /> */}
      </>
    )
  }, [])

  return {
    renderButtons: () => cachedButtons,
  }
}
