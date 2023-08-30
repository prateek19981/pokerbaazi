import { Device } from '../../../../utils'

export enum LayoutType {
  Seat = 'seat',
  Chip = 'chip',
  Card = 'card',
  Dealer = 'dealer',
  Status = 'status',
}

export class Layout {
  protected static readonly TABLE_PERIMETER = {
    seat: {
      P: [145, 140, 150, 110, 210],
      '2': [0, 500],
      '3': [0, 346, 654],
      '4': [0, 350, 500, 650],
      '5': [0, 200, 386, 614, 800],
      '6': [0, 200, 350, 500, 650, 800],
      '7': [0, 140, 230, 386, 614, 770, 860],
      '8': [0, 140, 230, 346, 500, 654, 770, 860],
    },
    chip: {
      P: [85, 80, 75, 70, 170],
      '2': [0, 500],
      '3': [0, 410, 590],
      '4': [0, 410, 500, 590],
      '5': [0, 130, 436, 564, 870],
      '6': [0, 130, 410, 500, 590, 870],
      '7': [0, 100, 170, 436, 564, 830, 900],
      '8': [0, 100, 170, 410, 500, 590, 830, 900],
    },
    card: {
      // UNUSED, WIP
      P: [90, 140, 100, 110, 210],
      '2': [0, 500],
      '3': [0, 346, 654],
      '4': [0, 346, 500, 654],
      '5': [0, 200, 386, 614, 800],
      '6': [0, 200, 346, 500, 654, 800],
      '7': [0, 140, 230, 386, 614, 770, 860],
      '8': [0, 140, 230, 346, 500, 654, 770, 860],
    },
    dealer: {
      P: [135, 110, 110, 120, 220],
      '2': [50, 448],
      '3': [50, 394, 604],
      '4': [50, 396, 448, 604],
      '5': [50, 138, 438, 560, 860],
      '6': [50, 138, 396, 448, 604, 864],
      '7': [50, 98, 174, 438, 560, 824, 900],
      '8': [50, 98, 174, 394, 448, 604, 824, 900],
    },
    status: {
      P: [110, 120, 105, 140, 230],
      '2': [50, 455],
      '3': [50, 395, 595],
      '4': [50, 395, 455, 595],
      '5': [50, 235, 450, 550, 755],
      '6': [50, 235, 395, 455, 595, 755],
      '7': [50, 180, 270, 450, 550, 730, 815],
      '8': [50, 180, 270, 395, 455, 595, 730, 815],
    },
  }

  protected static getSegmentLength(x1: number, y1: number, x2: number, y2: number) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2))
  }

  protected static getEllipseDimensions(a: number, b: number, centerX = 0, centerY = 0, anglePrecision = 0.5) {
    let x0 = 0
    let y0 = b

    const points = [
      {
        stepLength: 0,
        coordinatePoint: { x: centerX + x0, y: centerY + y0 },
      },
    ]
    let totalLength = 0
    for (let angle = 90 - anglePrecision; angle >= 0; angle -= anglePrecision) {
      const x = a * Math.cos((angle * Math.PI) / 180)
      const y = b * Math.sin((angle * Math.PI) / 180)
      const stepLength = Layout.getSegmentLength(x0, y0, x, y)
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
      points,
    }
  }

  protected static getEllipsePoints(
    ellipseInfo: any,
    step: number,
    centerX = 0,
    centerY = 0,
    mirrorX: boolean,
    mirrorY: boolean,
    offset = 0,
  ) {
    const points: any[] = []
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

  protected static getLinePoints(
    xs: number,
    ys: number,
    xl: number,
    yl: number,
    step: number,
    distance: number,
    offset = 0,
    isReverse: boolean,
  ) {
    const points: any[] = []

    if (xl === xs) {
      while (Math.round(offset) < distance) {
        const x = xs
        const y = ys + (isReverse ? -offset : offset)
        points.push({ x, y })
        offset += step
      }
    } else {
      while (Math.round(offset) < distance) {
        const t = offset / distance
        const tx = (1 - t) * xs + t * xl
        const ty = (1 - t) * ys + t * yl
        points.push({ x: tx, y: ty })
        offset += step
      }
    }
    return points
  }

  public static getPerimeterPoints(type: LayoutType, numberOfPoints: number, factor: number) {
    const a1 = Layout.TABLE_PERIMETER[type]['P'][0] * factor
    const b1 = Layout.TABLE_PERIMETER[type]['P'][1] * factor
    const a2 = Layout.TABLE_PERIMETER[type]['P'][2] * factor
    const b2 = Layout.TABLE_PERIMETER[type]['P'][3] * factor
    const distance = Layout.TABLE_PERIMETER[type]['P'][4] * factor

    const verticalOffset = distance / 2
    const topEllipse = Layout.getEllipseDimensions(a1, b1, 0, verticalOffset - b1)
    const bottomEllipse = Layout.getEllipseDimensions(a2, b2, 0, verticalOffset - b2)
    const lineLength = Math.round(Layout.getSegmentLength(a1, 0, a2, distance))
    const perimeter = topEllipse.totalLength * 2 + bottomEllipse.totalLength * 2 + lineLength * 2
    const step = perimeter / numberOfPoints

    let offset = 0
    const topRightCorner = Layout.getEllipsePoints(topEllipse, step, 0, b1, false, true)

    offset = (step - ((topEllipse.totalLength - offset) % step)) % step
    const rightSide = Layout.getLinePoints(a1, -verticalOffset, a2, verticalOffset, step, distance, offset, false)

    offset = (step - ((lineLength - offset) % step)) % step
    const bottomRightCorner = Layout.getEllipsePoints(bottomEllipse, step, 0, b2, false, false, offset).reverse()

    offset = 0
    const bottomLeftCorner = Layout.getEllipsePoints(bottomEllipse, step, 0, b2, true, false, offset)

    offset = (step - ((bottomEllipse.totalLength - offset) % step)) % step
    const leftSide = Layout.getLinePoints(-a2, verticalOffset, -a1, -verticalOffset, step, distance, offset, true)

    offset = (step - ((lineLength - offset) % step)) % step
    const topLeftCorner = Layout.getEllipsePoints(topEllipse, step, 0, b1, true, true, offset).reverse()

    return [
      { x: 0, y: b2 + verticalOffset },
      ...bottomLeftCorner,
      ...leftSide,
      ...topLeftCorner,
      { x: 0, y: -(b1 + verticalOffset) },
      ...topRightCorner,
      ...rightSide,
      ...bottomRightCorner,
    ]
  }

  public static getPerimeterLayout(type: LayoutType, numberOfPoints: number, numberOfSeats: number) {
    // Retrieve perimeter layout for specific numberOfSeats
    const layout = Layout.TABLE_PERIMETER[type][`${numberOfSeats}`]

    // Convert range from [0...1000] to [0...numberOfPoints]
    return layout.map((v) => Math.round((v * numberOfPoints) / 1000))
  }

  public static getTableConfig(numberOfSeats: number, numberOfPoints: number) {
    // Available perimeter types
    const perimeterTypes = [LayoutType.Seat, LayoutType.Chip, LayoutType.Status, /* LayoutType.Card, */ LayoutType.Dealer]

    return perimeterTypes.reduce(
      (result, perimeterType) => {
        const points = Layout.getPerimeterPoints(perimeterType, numberOfPoints, Device.tableScale)
        const layout = Layout.getPerimeterLayout(perimeterType, numberOfPoints, numberOfSeats)

        const pointIndices = [...points.keys()]
        const pointPositionX = [...points.map((p) => p.x)]
        const pointPositionY = [...points.map((p) => p.y)]

        return {
          ...result,
          [perimeterType]: {
            points,
            layout,
            pointIndices,
            pointPositionX,
            pointPositionY,
          },
        }
      },
      {
        numberOfSeats,
        numberOfPoints,
      },
    )
  }
}
