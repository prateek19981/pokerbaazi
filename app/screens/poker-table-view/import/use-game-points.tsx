import React, { useRef } from 'react'
import { Animated, Text, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'
import isNumber from 'lodash/isNumber'
import AnimatedMath from 'react-native-animated-math'

const getDistanceBetweenPoints = (x1: number, y1: number, x2: number, y2: number) => {
  return Math.sqrt(Math.pow((x2 - x1), 2) + Math.pow((y2 - y1), 2))
}

const getEllipseDimensions = (a: number, b: number, centerX = 0, centerY = 0, anglePrecision = 0.50) => {
  let x0 = 0
  let y0 = b

  const points = [{
    stepLength: 0,
    coordinatePoint: { x: centerX + x0, y: centerY + y0 },
  }]
  let totalLength = 0
  for (let angle = 90 - anglePrecision; angle >= 0; angle -= anglePrecision) {
    const x = a * Math.cos(angle * Math.PI / 180)
    const y = b * Math.sin(angle * Math.PI / 180)
    const stepLength = getDistanceBetweenPoints(x0, y0, x, y)
    totalLength += stepLength
    x0 = x
    y0 = y
    points.push({
      stepLength,
      coordinatePoint: { x: centerX + x0, y: centerY + y0 },
    })
  }
  return {
    totalLength: Math.round(totalLength),
    points: points,
  }
}

const getEllipseCoordinates = (ellipseInfo: any, step: number, centerX = 0, centerY = 0, mirrorX: boolean, mirrorY: boolean, offset = 0) => {
  const points = []
  let length = 0
  let i = 0
  let currentStep = 0
  while (length <= ellipseInfo.totalLength - offset && i < ellipseInfo.points.length) {
    const currentPoint = ellipseInfo.points[i]
    currentStep += currentPoint.stepLength
    if (currentStep >= step) {
      const x = (centerX + currentPoint.coordinatePoint.x) * (mirrorX ? -1 : 1)
      const y = (centerY + currentPoint.coordinatePoint.y) * (mirrorY ? -1 : 1)
      points.push({ x, y })
      currentStep -= step
    }
    length += currentPoint.stepLength
    i++
  }
  return points
}

const getLineCoordinates = (xs: number, ys: number, xl: number, yl: number, step: number, distance: number, offset = 0, isReverse: boolean) => {
  const points = []

  if (xl === xs) {
    while (Math.round(offset) < distance) {
      const x = xs
      const y = ys + (isReverse ? -offset : offset)
      points.push({ x: x, y: y })
      offset += step
    }
  } else {
    while (Math.round(offset) < distance) {
      const t = (offset) / distance
      const tx = ((1 - t) * xs + t * xl)
      const ty = ((1 - t) * ys + t * yl)
      points.push({ x: tx, y: ty })
      offset += step
    }
  }
  return points
}

const getEllipsePoints = (a1: number, b1: number, a2: number, b2: number, distance: number, factor = 1, numberOfPoints = 1000) => {
  a1 = a1 * factor
  b1 = b1 * factor
  a2 = a2 * factor
  b2 = b2 * factor
  distance = distance * factor

  const verticalOffset = distance / 2
  const topEllipse = getEllipseDimensions(a1, b1, 0, verticalOffset - b1)
  const bottomEllipse = getEllipseDimensions(a2, b2, 0, verticalOffset - b2)
  const lineLength = Math.round(getDistanceBetweenPoints(a1, 0, a2, distance))
  const perimeter = (topEllipse.totalLength * 2) + (bottomEllipse.totalLength * 2) + (lineLength * 2)
  const step = perimeter / numberOfPoints
  const points = []

  let offset = 0
  const topRightCorner = getEllipseCoordinates(topEllipse, step, 0, b1, false, true)

  offset = (step - (topEllipse.totalLength - offset) % step) % step
  const rightSide = getLineCoordinates(a1, -verticalOffset, a2, verticalOffset, step, distance, offset, false)

  offset = (step - (lineLength - offset) % step) % step
  const bottomRightCorner = getEllipseCoordinates(bottomEllipse, step, 0, b2, false, false, offset).reverse()

  offset = 0
  const bottomLeftCorner = getEllipseCoordinates(bottomEllipse, step, 0, b2, true, false, offset)

  offset = (step - (bottomEllipse.totalLength - offset) % step) % step
  const leftSide = getLineCoordinates(-a2, verticalOffset, -a1, -verticalOffset, step, distance, offset, true)

  offset = (step - (lineLength - offset) % step) % step
  const topLeftCorner = getEllipseCoordinates(topEllipse, step, 0, b1, true, true, offset).reverse()

  points.push(
    { x: 0, y: -(b1 + verticalOffset) },
    ...topRightCorner,
    ...rightSide,
    ...bottomRightCorner,
    { x: 0, y: (b2 + verticalOffset) },
    ...bottomLeftCorner,
    ...leftSide,
    ...topLeftCorner,
  )

  const l = points.length
  const halfPoint = Math.round(l / 2)
  const pointsFactor = numberOfPoints / 1000

  return {
    points: points,
    layout: {
      2: [halfPoint, 0],
      3: [halfPoint, Math.round(l - 150 * pointsFactor), Math.round(150 * pointsFactor)],
      4: [halfPoint, Math.round(l - 150 * pointsFactor), 0, Math.round(150 * pointsFactor)],
      5: [halfPoint, Math.round(l - 300 * pointsFactor), Math.round(l - 150 * pointsFactor), Math.round(150 * pointsFactor), Math.round(300 * pointsFactor)],
      6: [halfPoint, Math.round(l - 300 * pointsFactor), Math.round(l - 150 * pointsFactor), 0, Math.round(150 * pointsFactor), Math.round(300 * pointsFactor)],
      7: [halfPoint, Math.round(l - 350 * pointsFactor), Math.round(l - 270 * pointsFactor), Math.round(l - 150 * pointsFactor), Math.round(150 * pointsFactor), Math.round(270 * pointsFactor), Math.round(350 * pointsFactor)],
      8: [halfPoint, Math.round(l - 350 * pointsFactor), Math.round(l - 270 * pointsFactor), Math.round(l - 150 * pointsFactor), 0, Math.round(150 * pointsFactor), Math.round(270 * pointsFactor), Math.round(350 * pointsFactor)],
    },
  }
}

export interface AnimatedPoint {
  x: Animated.Value | Animated.AnimatedInterpolation
  y: Animated.Value | Animated.AnimatedInterpolation
}

export interface PlayerPoints {
  initialize: (numberOfSeats: number, numberOfPoints: number) => void,
  shiftSeats: (seatId: number, startTimeOffset: number, animationDuration: number) => void,
  shiftPoint: (seatId: number, point: AnimatedPoint) => void,

  renderTestPoints: () => JSX.Element,

  bank: AnimatedPoint,

  playerImages: AnimatedPoint[],
  playerBadges: AnimatedPoint[],
  playerCards: AnimatedPoint[],
  playerChips: AnimatedPoint[],

  timing: AnimatedPoint[],
  winner: AnimatedPoint[],
  dealer: AnimatedPoint[],
}

export const useGamePoints = (ready, index): PlayerPoints => {

  const PI = Math.PI

  const seatShift = new Animated.Value(0)

  const bank: AnimatedPoint = {
    x: new Animated.Value(0),
    y: new Animated.Value(30),
  }

  const result = useRef([]).current

  result[index] = {

    initialize: (numberOfSeats, numberOfPoints) => {},
    shiftSeats: (seatId, startTimeOffset, animationDuration) => {},
    shiftPoint: (seatId, point) => {},

    renderTestPoints: () => <></>,

    bank: bank,

    playerImages: [],
    playerBadges: [],
    playerCards: [],
    playerChips: [],

    timing: [],
    winner: [],
    dealer: [],

  }

  // const playerImages = []
  // const playerBadges = []
  // const playerCards = []
  // const playerChips = []
  //
  // const timing = []
  // const winner = []
  // const dealer = []

  const initialize = (numberOfSeats = 8, numberOfPoints = 500) => {

    // console.log('Initializing use-game-points: ', numberOfSeats, numberOfPoints)

    const { points, layout } = getEllipsePoints(145, 140, 150, 140, 200, Device.tableHeight / 600, numberOfPoints)
    const pointsFactor = numberOfPoints / 1000

    const playerPoints = layout[numberOfSeats]
    const midPoint = Math.floor((numberOfSeats) / 2) - 1
    const playerIndexInputRange = new Array(numberOfSeats * 2).fill(0).map((v, i) => i - midPoint)
    const playerValueInputRange = new Array(points.length * 2).fill(0).map((v, i) => i).filter((item, i) => i % 10 === 0)
    const playerPointOutputRangeX = playerValueInputRange.map(v => points[(points.length + v) % points.length].x)
    const playerPointOutputRangeY = playerValueInputRange.map(v => points[(points.length + v) % points.length].y)

    const badgeDistanceFromImage = 20 * Device.tableScale
    const cardsDistanceFromImage = 35 * Device.tableScale
    const chipsDistanceFromImage = 75 * Device.tableScale
    const dealerDistanceFromImage = 50 * Device.tableScale

    const playerIndexOutputRange = []
    for (let i = 0; i < playerPoints.length * 2; i++) {
      playerIndexOutputRange.push(playerPoints[(playerPoints.length + i - midPoint) % playerPoints.length] + (numberOfPoints * (i >= (playerPoints.length - 1) ? 1 : 0)))
    }

    const createSeatBoundPositions = () => {

      const shiftSeats = (seatId, startTimeOffset, animationDuration = 500) => {
        const shift = seatId < numberOfSeats / 2 ? -seatId : numberOfSeats - seatId
        animationDuration = Math.abs(shift) * animationDuration
        if (isNumber(startTimeOffset) && startTimeOffset <= animationDuration) {

          if (startTimeOffset > 0) {
            seatShift.setValue(shift * startTimeOffset / animationDuration)
          }

          // This animation is also interesting
          //
          // Animated.timing(seatShift, {
          //   toValue: shift,
          //   duration: animationDuration - startTimeOffset,
          //   easing: Easing.bounce,
          //   useNativeDriver: true,
          // }).start()

          // console.log('Animating to: ', seatId, shift)

          Animated.spring(seatShift, {
            toValue: shift,
            tension: 0,
            useNativeDriver: true,
          }).start()

        } else {
          // console.log('Jumping to: ', seatId, shift)
          seatShift.setValue(shift)
        }
      }

      // Loop through seat indices
      //
      for (let i = 0; i < playerPoints.length; i++) {

        // Generic base point values
        //
        const seatIndex = Animated.add(seatShift, i)
        const seatValue = seatIndex.interpolate({
          inputRange: playerIndexInputRange,
          outputRange: playerIndexOutputRange,
        })

        // Player image
        //
        const playerImageX = seatValue.interpolate({
          inputRange: playerValueInputRange,
          outputRange: playerPointOutputRangeX,
        })
        const playerImageY = seatValue.interpolate({
          inputRange: playerValueInputRange,
          outputRange: playerPointOutputRangeY,
        })

        // Player badge
        //
        const playerBadgeX = Animated.add(playerImageX, 0)
        const playerBadgeY = Animated.add(playerImageY, badgeDistanceFromImage)

        // Player cards
        //
        const playerCardsAngle = seatValue.interpolate({
          inputRange: [0, 500, 650, 850, 999, 1500, 1650, 1850].map(v => v * pointsFactor),
          outputRange: [-180, -180, 0, 0, 180, 180, 360, 360],
        })
        const playerCardsX = Animated.add(playerImageX, Animated.multiply(AnimatedMath.cos(Animated.multiply(playerCardsAngle, PI / 180)), cardsDistanceFromImage))
        const playerCardsY = Animated.add(playerImageY, Animated.multiply(AnimatedMath.sin(Animated.multiply(playerCardsAngle, PI / 180)), cardsDistanceFromImage))

        // Player chips
        //
        const playerChipsAngle = seatValue.interpolate({
          inputRange: [0, 150, 350, 500, 650, 850, 999, 1150, 1350, 1500, 1650, 1850, 2000].map(v => v * pointsFactor),
          outputRange: [270, 180, 180, 90, 0, 0, -90, -180, -180, -270, -360, -360, 270],
        })
        const playerChipsX = Animated.add(playerImageX, Animated.multiply(AnimatedMath.cos(Animated.multiply(playerChipsAngle, PI / 180)), chipsDistanceFromImage))
        const playerChipsY = Animated.add(playerImageY, Animated.multiply(AnimatedMath.sin(Animated.multiply(playerChipsAngle, PI / 180)), -chipsDistanceFromImage))

        result[index].playerImages.push({ x: playerImageX, y: playerImageY })
        result[index].playerBadges.push({ x: playerBadgeX, y: playerBadgeY })
        result[index].playerCards.push({ x: playerCardsX, y: playerCardsY })
        result[index].playerChips.push({ x: playerChipsX, y: playerChipsY })
      }

      result[index].shiftSeats = shiftSeats
    }

    const createFloatingPositions = () => {

      const createFloatingPosition = (dealer = false) => {
        const seatIndex = new Animated.Value(0)

        const seatValue = Animated.add(seatShift, seatIndex).interpolate({
          inputRange: playerIndexInputRange,
          outputRange: playerIndexOutputRange,
        })

        let seatX = seatValue.interpolate({
          inputRange: playerValueInputRange,
          outputRange: playerPointOutputRangeX,
        })

        let seatY = seatValue.interpolate({
          inputRange: playerValueInputRange,
          outputRange: playerPointOutputRangeY,
        })

        if (dealer) {
          const playerDealerAngle = seatValue.interpolate({
            inputRange: [0, 150, 270, 350, 500, 650, 730, 850, 999, 1150, 1270, 1350, 1500, 1650, 1730, 1850, 2000].map(v => v * pointsFactor),
            outputRange: [160, 240, 260, 130, 200, 420, 280, 300, 520, 600, 620, 490, 560, 780, 640, 660, 160],
          })

          const dealerRadiusScaleFromImage = seatValue.interpolate({
            inputRange: [0, 150, 270, 350, 500, 650, 730, 850, 999, 1150, 1270, 1350, 1500, 1650, 1730, 1850, 2000].map(v => v * pointsFactor),
            outputRange: [1, 0.8, 0.8, 1, 1, 1, 0.8, 0.8, 1, 0.8, 0.8, 1, 1, 1, 0.8, 0.8, 1],
          })

          seatX = Animated.add(seatX, Animated.multiply(AnimatedMath.cos(Animated.multiply(playerDealerAngle, PI / 180)), Animated.multiply(dealerRadiusScaleFromImage, dealerDistanceFromImage)))
          seatY = Animated.add(seatY, Animated.multiply(AnimatedMath.sin(Animated.multiply(playerDealerAngle, PI / 180)), Animated.multiply(dealerRadiusScaleFromImage, dealerDistanceFromImage)))
        }

        return {
          index: seatIndex,
          value: seatValue,
          point: { x: seatX, y: seatY },
        }
      }

      const points = [
        createFloatingPosition(false), // timing1
        createFloatingPosition(false), // winner1
        createFloatingPosition(false), // winner2
        createFloatingPosition(false), // winner3
        createFloatingPosition(true), // dealer1
        createFloatingPosition(true), // dealer2
      ]

      const shiftPoint = (seatId, point) => {
        const position = points.find(el => el.point === point)
        if (position && position.index) {
          position.index.setValue(seatId)
        }
      }

      result[index].timing.push(points[0].point) // timing1
      result[index].winner.push(points[1].point) // winner1
      result[index].winner.push(points[2].point) // winner2
      result[index].winner.push(points[3].point) // winner3
      result[index].dealer.push(points[4].point) // dealer1
      result[index].dealer.push(points[5].point) // dealer2

      result[index].shiftPoint = shiftPoint
    }

    createSeatBoundPositions()

    createFloatingPositions()

  }

  const renderTestPoints = function(this: PlayerPoints) {

    // console.log('renderTestPoints')

    const baseStyle: ViewStyle = {
      position: 'absolute',
      width: 16 * Device.tableScale,
      height: 16 * Device.tableScale,
      borderRadius: 16 * Device.tableScale,
      marginLeft: -8 * Device.tableScale + Device.tableWidth / 2,
      marginTop: -8 * Device.tableScale + Device.tableHeight / 2,
      backgroundColor: colors.palette.whiteFF,
      alignItems: 'center',
    }

    const textStyle: TextStyle = {
      lineHeight: 16,
      fontSize: 12,
      textAlign: 'center',
    }

    const colorMap = [
      { color: '#cacfd2', points: this.playerImages },
      { color: '#58d68d', points: this.playerBadges },
      { color: '#dc7633', points: this.playerCards },
      { color: '#5dade2', points: this.playerChips },
      {
        color: '#d4ac0d',
        points: [
          ...this.timing,
          ...this.winner,
          ...this.dealer,
        ],
      },
    ]

    const points = []

    colorMap.map((group, i) =>
      group.points.map((point, j) => points.push(
        <Animated.View
          key={`test-point-${i}-${j}`}
          style={[baseStyle, {
            backgroundColor: group.color,
            transform: [
              { translateX: point.x },
              { translateY: point.y },
            ],
          }]}
        >
          <Text style={textStyle}>{j}</Text>
        </Animated.View>),
      ),
    )

    return <>{points}</>

  }

  result[index].initialize = initialize

  result[index].renderTestPoints = renderTestPoints

  return result[index]
}
