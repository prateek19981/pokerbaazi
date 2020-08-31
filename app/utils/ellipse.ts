const getDistance = (x1: number, y1: number, x2: number, y2: number) => {
  return Math.sqrt(Math.pow((x2 - x1), 2) + Math.pow((y2 - y1), 2))
}

const getEllipseDimensionsCoordinates = (a: number, b: number, centerX = 0, centerY = 0, anglePrecision = 0.50) => {
  let x0 = 0
  let y0 = b

  const coordinates = [{
    stepLength: 0,
    coordinatePoint: { x: centerX + x0, y: centerY + y0 },
  }]
  let totalLength = 0
  for (let angle = 90 - anglePrecision; angle >= 0; angle -= anglePrecision) {
    const x = a * Math.cos(angle * Math.PI / 180)
    const y = b * Math.sin(angle * Math.PI / 180)
    const stepLength = getDistance(x0, y0, x, y)
    totalLength += stepLength
    x0 = x
    y0 = y
    coordinates.push({
      stepLength,
      coordinatePoint: { x: Math.round(centerX + x0), y: Math.round(centerY + y0) },
    })
  }
  return {
    totalLength: Math.round(totalLength),
    coordinates,
  }
}

const getEllipseCoordinates = (ellipseInfo: any, step: number, centerX = 0, centerY = 0, mirrorX: boolean, mirrorY: boolean, offset = 0) => {
  const coordinates = []
  let length = 0
  let i = 0
  let currentStep = 0
  while (length <= ellipseInfo.totalLength - offset && i < ellipseInfo.coordinates.length) {
    const currentPoint = ellipseInfo.coordinates[i]
    currentStep += currentPoint.stepLength
    if (currentStep >= step) {
      const x = Math.round(centerX + currentPoint.coordinatePoint.x) * (mirrorX ? -1 : 1)
      const y = Math.round(centerY + currentPoint.coordinatePoint.y) * (mirrorY ? -1 : 1)
      coordinates.push({ x, y })
      currentStep -= step
    }
    length += currentPoint.stepLength
    i++
  }
  return coordinates
}

const getLineCoordinates = (xs: number, ys: number, xl: number, yl: number, step: number, distance: number, offset = 0, isReverse: boolean) => {
  const coordinates = []

  if (xl === xs) {
    while (Math.round(offset) < distance) {
      const x = xs
      const y = ys + (isReverse ? -offset : offset)
      coordinates.push({ x: Math.round(x), y: Math.round(y) })
      offset += step
    }
  } else {
    while (Math.round(offset) < distance) {
      const t = (offset) / distance
      const tx = ((1 - t) * xs + t * xl)
      const ty = ((1 - t) * ys + t * yl)
      coordinates.push({ x: Math.round(tx), y: Math.round(ty) })
      offset += step
    }
  }
  return coordinates
}

export const getEllipsePoints = (a1: number, b1: number, a2: number, b2: number, distance: number, factor = 1) => {
  a1 = Math.round(a1 * factor)
  b1 = Math.round(b1 * factor)
  a2 = Math.round(a2 * factor)
  b2 = Math.round(b2 * factor)
  distance = Math.round(distance * factor)

  const MAX_POSITIONS = 1000
  const verticalOffset = distance / 2
  const topEllipse = getEllipseDimensionsCoordinates(a1, b1, 0, verticalOffset - b1)
  const bottomEllipse = getEllipseDimensionsCoordinates(a2, b2, 0, verticalOffset - b2)
  const lineLength = Math.round(getDistance(a1, 0, a2, distance))
  const perimeter = (topEllipse.totalLength * 2) + (bottomEllipse.totalLength * 2) + (lineLength * 2)
  const step = perimeter / MAX_POSITIONS
  const coordinates = []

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

  coordinates.push(
    { x: 0, y: -(b1 + verticalOffset) },
    ...topRightCorner,
    ...rightSide,
    ...bottomRightCorner,
    { x: 0, y: (b2 + verticalOffset) },
    ...bottomLeftCorner,
    ...leftSide,
    ...topLeftCorner,
  )

  return ({
    coordinates: coordinates,
    getPlayersLayoutIndexes: (numberOfSeats) => {
      const length = coordinates.length

      if (numberOfSeats === 2) {
        return [length / 2, 0]
      } else if (numberOfSeats === 3) {
        return [length / 2, length - 150, 150]
      } else if (numberOfSeats === 4) {
        return [length / 2, length - 150, 0, 150]
      } else if (numberOfSeats === 5) {
        return [length / 2, length - 300, length - 150, 150, 300]
      } else if (numberOfSeats === 6) {
        return [length / 2, length - 300, length - 150, 0, 150, 300]
      } else if (numberOfSeats === 7) {
        return [length / 2, length - 350, length - 270, length - 150, 150, 270, 350]
      } else {
        return [length / 2, length - 350, length - 270, length - 150, 0, 150, 270, 350]
      }
    },
  })
}
