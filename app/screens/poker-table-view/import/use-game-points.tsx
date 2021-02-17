import React, { MutableRefObject, useRef } from 'react'
import { Animated, Easing, Text, TextStyle, ViewStyle } from 'react-native'
import { Device, sin, cos } from '@utils'
import { colors } from '@theme'
import isNumber from 'lodash/isNumber'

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

  // IMPORTANT: These values were precisely picked according to https://moonshinetechnology.atlassian.net/browse/PB-1097
  // Do not change unless ageed with Avneet.
  return {
    points: points,
    layout: {
      2: [halfPoint, 0],
      3: [halfPoint, Math.ceil(l - 155 * pointsFactor), Math.floor(155 * pointsFactor)],
      4: [halfPoint, Math.ceil(l - 155 * pointsFactor), 0, Math.floor(155 * pointsFactor)],
      5: [halfPoint, Math.ceil(l - 300 * pointsFactor), Math.ceil(l - 115 * pointsFactor), Math.floor(115 * pointsFactor), Math.floor(300 * pointsFactor)],
      6: [halfPoint, Math.ceil(l - 300 * pointsFactor), Math.ceil(l - 155 * pointsFactor), 0, Math.floor(155 * pointsFactor), Math.floor(300 * pointsFactor)],
      7: [halfPoint, Math.ceil(l - 360 * pointsFactor), Math.ceil(l - 270 * pointsFactor), Math.ceil(l - 115 * pointsFactor), Math.floor(115 * pointsFactor), Math.floor(270 * pointsFactor), Math.floor(360 * pointsFactor)],
      8: [halfPoint, Math.ceil(l - 360 * pointsFactor), Math.ceil(l - 270 * pointsFactor), Math.ceil(l - 155 * pointsFactor), 0, Math.floor(155 * pointsFactor), Math.floor(270 * pointsFactor), Math.floor(360 * pointsFactor)],
    },
  }
}

export interface AnimatedPoint {
  x: Animated.Value | Animated.AnimatedInterpolation
  y: Animated.Value | Animated.AnimatedInterpolation
}

export interface PlayerPoints {
  initialize: (numberOfSeats: number, numberOfCards: number, numberOfPoints: number) => void,

  shiftSeats?: (seatId: number, animationDuration: number) => void,
  shiftPoint?: (seatId: number, point: AnimatedPoint) => void,

  renderTestPoints?: () => JSX.Element,

  bank?: AnimatedPoint,
  numberOfSeats?: number,
  numberOfCards?: number,

  seatOffset?: Animated.Value,
  seatOpacity?: Animated.Value,
  playerImages?: AnimatedPoint[],
  playerBadges?: AnimatedPoint[],
  playerSeats?: AnimatedPoint[],
  playerCards?: AnimatedPoint[],
  playerChips?: AnimatedPoint[],
  playerChatBubbles?: AnimatedPoint[],
  playerChatBubblesDownArrow?: AnimatedPoint[],

  timing?: AnimatedPoint[],
  winner?: AnimatedPoint[],
  dealer?: AnimatedPoint[],
  pots?: AnimatedPoint[],
}

const initialize = function(ref: MutableRefObject<PlayerPoints>, numberOfSeats: number, numberOfCards: number, numberOfPoints: number) {

  const PI = Math.PI

  const bank: AnimatedPoint = {
    x: new Animated.Value(0),
    y: new Animated.Value(-136 * Device.tableScale),
  }
  const { points, layout } = getEllipsePoints(145, 140, 150, 110, 210, Device.tableScale, numberOfPoints)
  const pointsFactor = numberOfPoints / 1000

  const playerPoints = layout[numberOfSeats]
  const midPoint = Math.floor(numberOfSeats / 2)
  const playerIndexInputRange = new Array(numberOfSeats * 2).fill(0).map((v, i) => i - midPoint)
  const playerValueInputRange = new Array(points.length * 2).fill(0).map((v, i) => i).filter((item, i) => i % 10 === 0)
  const playerPointOutputRangeX = playerValueInputRange.map(v => points[(points.length + v) % points.length].x)
  const playerPointOutputRangeY = playerValueInputRange.map(v => points[(points.length + v) % points.length].y)

  const badgeDistanceFromImage = 22 * Device.tableScale
  const cardsDistanceFromImage = 22 * Device.tableScale
  const chipsDistanceFromImage = 75 * Device.tableScale
  const dealerDistanceFromImage = 50 * Device.tableScale
  const chatBubbleDistanceFromImage = 100 * Device.tableScale
  const chatBubbleDownArrowDistanceFromImage = 38 * Device.tableScale

  const playerIndexOutputRange = []
  for (let i = 0; i < playerPoints.length * 2; i++) {
    playerIndexOutputRange.push(playerPoints[(playerPoints.length + i - midPoint) % playerPoints.length] + (numberOfPoints * (i >= (playerPoints.length) ? 1 : 0)))
  }

  let seatShift = 0

  // 0 => center
  // 1 => on perimeter
  const seatRadius = new Animated.Value(1)
  const seatOffset = new Animated.Value(0)

  const createSeatBoundPositions = () => {
    const seats = []
    const playerImages = []
    const playerChatBubbles = []

    const shiftSeats = function(seatId, animationDuration = 500, viaCenter = true) {
      if (seatShift !== (playerPoints.length - seatId)) {
        seatShift = playerPoints.length - seatId
        if (viaCenter && animationDuration) {
          Animated.timing(seatRadius, {
            toValue: 0,
            duration: animationDuration / 2,
            useNativeDriver: true,
            easing: Easing.in(Easing.sin)

          }).start(() => {
            seats.forEach((seat, index) => {
              const seatIndex = (seatShift + index) % playerPoints.length
              const seatValue = playerPoints[seatIndex]
              seat.x.setValue(points[seatValue].x)
              seat.y.setValue(points[seatValue].y)
            })
            seatOffset.setValue(seatShift)
            Animated.timing(seatRadius, {
              toValue: 1,
              duration: animationDuration / 2,
              useNativeDriver: true,
              easing: Easing.out(Easing.sin)
            }).start()
          })
        } else {
          const animations = []

          seats.forEach((seat, index) => {
            const seatIndex = (seatShift + index) % playerPoints.length
            const seatValue = playerPoints[seatIndex]
            animations.push(
              Animated.timing(seat.x, {
                toValue: points[seatValue].x,
                duration: animationDuration,
                useNativeDriver: true,
                easing: Easing.inOut(Easing.sin)
              }),
              Animated.timing(seat.y, {
                toValue: points[seatValue].y,
                duration: animationDuration,
                useNativeDriver: true,
                easing: Easing.inOut(Easing.sin)
              }))
          })
          Animated.parallel(animations).start()
        }
      }
    }

    // Loop through seat indices
    //
    for (let seatIndex = 0; seatIndex < playerPoints.length; seatIndex++) {

      // Generic base point values
      //
      const seatValue = playerPoints[seatIndex]

      const seatX = new Animated.Value(points[seatValue].x)
      const seatY = new Animated.Value(points[seatValue].y)

      // Player image
      //
      const playerImageX = Animated.multiply(seatX, seatRadius)
      const playerImageY = Animated.multiply(seatY, seatRadius)

      seats.push({ x: seatX, y: seatY })
      playerImages.push({ x: playerImageX, y: playerImageY })
    }

    return {
      shiftSeats,
      playerImages,
    }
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
          inputRange: [0, 115, 155, 270, 300, 360, 500, 640, 700, 730, 845, 885, 1000, 1115, 1155, 1270, 1300, 1360, 1500, 1640, 1700, 1730, 1845, 1885, 2000].map(v => v * pointsFactor),
          outputRange: [-225, -160, -145, -245, -235, -230, -170, 50, 55, 65, -40, -20, 135, 200, 215, 115, 125, 130, 190, 410, 415, 425, 320, 340, 495].map(v => v * PI / 180),
        })

        const playerDealerRadius = seatValue.interpolate({
          inputRange: [0, 115, 155, 270, 300, 360, 500, 640, 700, 730, 845, 885, 1000, 1115, 1155, 1270, 1300, 1360, 1500, 1640, 1700, 1730, 1845, 1885, 2000].map(v => v * pointsFactor),
          outputRange: [1.4, 1, 0.9, 1.4, 1.6, 1.5, 1, 1.5, 1.6, 1.4, 0.9, 1, 1.4, 1, 0.9, 1.4, 1.6, 1.5, 1, 1.5, 1.6, 1.4, 0.9, 1, 1.4],
        })

        seatX = Animated.add(seatX, Animated.multiply(cos(playerDealerAngle), Animated.multiply(playerDealerRadius, dealerDistanceFromImage)))
        seatY = Animated.add(seatY, Animated.multiply(sin(playerDealerAngle), Animated.multiply(playerDealerRadius, dealerDistanceFromImage)))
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
    ].concat(
      new Array(14)
        .fill(0)
        .map(() => createFloatingPosition(false))
    )

    const shiftPoint = function(seatId, point) {
      const item = points.find(el => el.point === point)
      item && item.index && item.index.setValue(seatId)
    }

    return {
      shiftPoint,
      timing: points.slice(0, 2).map(item => item.point),
      winner: points.slice(1, 4).map(item => item.point),
      dealer: points.slice(4, 6).map(item => item.point),
      pots: points.slice(6, 20).map(item => item.point),
    }

  }

  const renderTestPoints = function(this: PlayerPoints) {

    const baseStyle: ViewStyle = {
      zIndex: 100,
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

  const seatBoundPositions = createSeatBoundPositions()
  const floatingPositions = createFloatingPositions()

  ref.current.bank = bank
  ref.current.numberOfSeats = numberOfSeats
  ref.current.numberOfCards = numberOfCards
  ref.current.renderTestPoints = renderTestPoints
  ref.current.shiftSeats = seatBoundPositions.shiftSeats

  ref.current.playerImages = seatBoundPositions.playerImages
  ref.current.playerBadges = seatBoundPositions.playerImages
  ref.current.playerSeats = seatBoundPositions.playerImages
  ref.current.playerCards = seatBoundPositions.playerImages
  ref.current.playerChips = seatBoundPositions.playerImages
  ref.current.playerChatBubbles = seatBoundPositions.playerImages

  ref.current.shiftPoint = floatingPositions.shiftPoint
  ref.current.timing = floatingPositions.timing
  ref.current.winner = floatingPositions.winner
  ref.current.dealer = floatingPositions.dealer
  ref.current.pots = floatingPositions.pots

  ref.current.seatOpacity = seatRadius
  ref.current.seatOffset = seatOffset
}

export const useGamePoints = (table): PlayerPoints => {
  const points = useRef<PlayerPoints>({
    initialize: (numberOfSeats = 8, numberOfCards = 5, numberOfPoints = 500) => {
      initialize(points, numberOfSeats, numberOfCards, numberOfPoints)
    },

    renderTestPoints: () => <></>,
  })
  return points.current
}
