const getDistanceBetweenPoints = (x1: number, y1: number, x2: number, y2: number) => {
  return Math.sqrt(Math.pow((x2 - x1), 2) + Math.pow((y2 - y1), 2))
}

const getEllipseDimensionsCoordinates = (a: number, b: number, centerX = 0, centerY = 0, anglePrecision = 0.50) => {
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

export const getEllipsePoints = (
  a1: number,
  b1: number,
  a2: number,
  b2: number,
  distance: number,
  factor = 1,
  numberOfPoints = 1000,
) => {
  a1 = a1 * factor
  b1 = b1 * factor
  a2 = a2 * factor
  b2 = b2 * factor
  distance = distance * factor

  const verticalOffset = distance / 2
  const topEllipse = getEllipseDimensionsCoordinates(a1, b1, 0, verticalOffset - b1)
  const bottomEllipse = getEllipseDimensionsCoordinates(a2, b2, 0, verticalOffset - b2)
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
