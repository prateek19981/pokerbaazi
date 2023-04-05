import { SharedValue, interpolate } from 'react-native-reanimated'
import { PointParams } from './use-game-points'
import { LayoutType } from './use-game-points-layout'

export function initializeTable(tableId: string, tableConfig: any, paramConfig: any) {
  'worklet'

  if (!global['PointsRepository']) global['PointsRepository'] = {}

  if (!global['PointsCache']) global['PointsCache'] = {}
  if (!global['PointsCache']['seat']) global['PointsCache']['seat'] = {}
  if (!global['PointsCache']['chip']) global['PointsCache']['chip'] = {}
  if (!global['PointsCache']['dealer']) global['PointsCache']['dealer'] = {}
  if (!global['PointsCache']['status']) global['PointsCache']['status'] = {}

  if (global['time'] === undefined) global['time'] = 0
  if (global['count'] === undefined) global['count'] = 0

  const tables = global['PointsRepository']
  tables[tableId] = { ...tableConfig, ...paramConfig }

  // console.log('Tables/initializeTable: ', tableId, Object.keys(tables))

}

export function destroyTable(tableId: string) {
  'worklet'

  const tables = global['PointsRepository']
  delete tables[tableId]

  // console.log('Table/destroyTable: ', tableId, Object.keys(tables))

}

export function initializePoint(tableId: string, layoutType: LayoutType, seatId: number | SharedValue<number>, seatShiftActual: SharedValue<number>, seatShiftTarget: SharedValue<number>): PointParams {
  'worklet'

  const tables = global['PointsRepository']

  // This might still be called after poker-table-view has unmounted,
  // but its children are still in the process of unmounting and some
  // animated points get initialized.
  if (!tableId || !tables || !tables[tableId])
    return null

  // console.log('Tables/initializePoint: ', tableId, Object.keys(tables))

  const table = tables[tableId]
  const theRealSeatId = seatId['value'] !== undefined ? seatId['value'] : seatId

  const direction = seatShiftActual.value < seatShiftTarget.value ? 1 : -1
  const oldSeatId = (theRealSeatId + seatShiftActual.value + table.numberOfSeats) % table.numberOfSeats
  const newSeatId = (theRealSeatId + seatShiftTarget.value + table.numberOfSeats) % table.numberOfSeats

  const min = table[layoutType]['layout'][oldSeatId]
  const max = table[layoutType]['layout'][newSeatId]

  let len = Math.abs(max - min) * direction
  if (max < min && direction > 0) len = table.numberOfPoints - min + max
  if (max > min && direction < 0) len = max - min - table.numberOfPoints

  return { tableId, type: layoutType, seatId, min, len } as PointParams

}

export function getPointCoordinates(params: PointParams, seatShiftActual: SharedValue<number>, seatShiftTarget: SharedValue<number>, seatShiftTimeline: SharedValue<number>, spreadingTimeline: SharedValue<number>) {
  'worklet'

  const tables = global['PointsRepository']

  // This might still be called after poker-table-view has unmounted,
  // but its children are still in the process of unmounting and some
  // useAnimatedStyle's trigger.
  if (!params || !tables || !tables[params.tableId])
    return { translateX: 0, translateY: 0 }

  // console.log('Tables/getPointCoordinates: ', params.tableId, Object.keys(tables), params, seatShiftActual.value, seatShiftTarget.value, seatShiftTimeline.value, spreadingTimeline.value)

  const cacheAllowed = seatShiftTimeline.value === 0 && spreadingTimeline.value === 1
  const cachePresent = global['PointsCache'][params.type][params.min] !== undefined

  if (cacheAllowed && cachePresent) {

    return global['PointsCache'][params.type][params.min]

  } else {

    const table = tables[params.tableId]
    const index = (params.min + params.len * seatShiftTimeline.value + table.numberOfPoints) % table.numberOfPoints
    const perimeter = table[params.type]
    const translateX = spreadingTimeline.value * interpolate(index, perimeter.pointIndices, perimeter.pointPositionX)
    const translateY = spreadingTimeline.value * interpolate(index, perimeter.pointIndices, perimeter.pointPositionY)

    if (cacheAllowed && !cachePresent) global['PointsCache'][params.type][index] = { translateX, translateY }

    return { translateX, translateY }

  }

}
