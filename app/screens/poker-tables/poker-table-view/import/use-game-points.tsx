import React, { useRef } from 'react'
import { Device } from '@utils'
import { Easing, SharedValue, useDerivedValue, useSharedValue, withTiming, runOnJS, runOnUI } from 'react-native-reanimated'

import { LayoutType, Layout } from './use-game-points-layout'
import { initializeTable, destroyTable, initializePoint } from './use-game-points-native'
export interface PointParams {
  tableId: string,
  seatId: SharedValue<number> | number
  type: LayoutType,
  min: number,
  len: number,
}

export interface StaticPoint {
  x: number
  y: number
}

abstract class BasePoint {

  private _spreadingTimeline: SharedValue<number>
  private _emergenceTimeline: SharedValue<number>
  private _seatShiftTimeline: SharedValue<number>
  private _seatShiftActual: SharedValue<number>
  private _seatShiftTarget: SharedValue<number>

  protected readonly _points: PlayerPoints
  protected readonly _params: SharedValue<PointParams>

  public get spreadingTimeline(): SharedValue<number> { return this._spreadingTimeline }
  public get emergenceTimeline(): SharedValue<number> { return this._emergenceTimeline }
  public get seatShiftTimeline(): SharedValue<number> { return this._seatShiftTimeline }
  public get seatShiftActual(): SharedValue<number> { return this._seatShiftActual }
  public get seatShiftTarget(): SharedValue<number> { return this._seatShiftTarget }

  public get params() { return this._params }

  protected constructor
  (
    points: PlayerPoints,
    params: SharedValue<PointParams>,
  ) {
    // We duplicate references to all table-shift animations,
    // since using points was causing circular reference problem
    // after upgrading to reanimated 3.0.2.
    this._spreadingTimeline = points.spreadingTimeline
    this._emergenceTimeline = points.emergenceTimeline
    this._seatShiftTimeline = points.seatShiftTimeline
    this._seatShiftActual = points.seatShiftActual
    this._seatShiftTarget = points.seatShiftTarget
    this._params = params
  }

}

export class AnimatedPoint extends BasePoint {

  protected readonly _seatId: number

  protected constructor
  (
    points: PlayerPoints,
    params: SharedValue<PointParams>,
    seatId: number,
  ) {
    super(points, params)
    this._seatId = seatId
  }

  public get seatId() { return this._seatId }

  public static create(points: PlayerPoints, tableId: string, layoutType: LayoutType): AnimatedPoint[] {
    const config = points.tableConfig[layoutType]
    // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
    // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
    const seatShiftActual = points.seatShiftActual
    const seatShiftTarget = points.seatShiftTarget
    return config.layout.map(function(seatValue, seatId) {
      const params = useDerivedValue(() => initializePoint(tableId, layoutType, seatId, seatShiftActual, seatShiftTarget))
      return new AnimatedPoint(points, params, seatId)
    })
  }

}

export class FloatingPoint extends BasePoint {

  protected readonly _seatId: SharedValue<number>

  protected constructor
  (
    points: PlayerPoints,
    params: SharedValue<PointParams>,
    seatId: SharedValue<number>,
  ) {
    super(points, params)
    this._seatId = seatId
  }

  public get seatId() { return this._seatId.value }
  public set seatId(seatId: number) { this._seatId.value = seatId }

  public static create(points: PlayerPoints, tableId: string, layoutType: LayoutType, numberOfPoints: number): FloatingPoint[] {
    return Array(numberOfPoints).fill(0).map(function() {
      // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
      // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
      const seatShiftActual = points.seatShiftActual
      const seatShiftTarget = points.seatShiftTarget
      const seatId = useSharedValue(0)
      const params = useDerivedValue(() => initializePoint(tableId, layoutType, seatId.value, seatShiftActual, seatShiftTarget))
      return new FloatingPoint(points, params, seatId)
    })
  }

}

export enum SeatShiftAnimationType {
  Standard = 'standard',
  Orbiting = 'orbiting',
  Centered = 'centered',
  Combined = 'combined',
}

export enum SeatShiftAnimationTypeDuration {
  Standard = 400,
  Orbiting = 650,
  Centered = 400,
  Combined = 500,
}

export class PlayerPoints {

  private _initialized = false

  private _numberOfSeats: number = null
  private _numberOfCards: number = null
  private _numberOfPoints: number = null

  private _tableConfig: any = null

  private _spreadingTimeline: SharedValue<number>
  private _emergenceTimeline: SharedValue<number>
  private _seatShiftTimeline: SharedValue<number>
  private _seatShiftActual: SharedValue<number>
  private _seatShiftTarget: SharedValue<number>

  private _bank: StaticPoint = null
  private _seats: ReadonlyArray<AnimatedPoint> = []
  private _chips: ReadonlyArray<AnimatedPoint> = []
  private _cards: ReadonlyArray<AnimatedPoint> = []
  private _status: ReadonlyArray<AnimatedPoint> = []

  private _dealers: ReadonlyArray<FloatingPoint> = []
  private _timings: ReadonlyArray<FloatingPoint> = []
  private _winners: ReadonlyArray<FloatingPoint> = []

  public get numberOfSeats(): number { return this._numberOfSeats }
  public get numberOfCards(): number { return this._numberOfCards }
  public get numberOfPoints(): number { return this._numberOfPoints }

  public get tableConfig(): any { return this._tableConfig }

  public get spreadingTimeline(): SharedValue<number> { return this._spreadingTimeline }
  public get emergenceTimeline(): SharedValue<number> { return this._emergenceTimeline }
  public get seatShiftTimeline(): SharedValue<number> { return this._seatShiftTimeline }
  public get seatShiftActual(): SharedValue<number> { return this._seatShiftActual }
  public get seatShiftTarget(): SharedValue<number> { return this._seatShiftTarget }

  public get bank(): StaticPoint { return this._bank }
  public get seats(): ReadonlyArray<AnimatedPoint> { return this._seats }
  public get chips(): ReadonlyArray<AnimatedPoint> { return this._chips }
  public get cards(): ReadonlyArray<AnimatedPoint> { return this._cards }
  public get status(): ReadonlyArray<AnimatedPoint> { return this._status }

  public get dealers(): ReadonlyArray<FloatingPoint> { return this._dealers }
  public get timings(): ReadonlyArray<FloatingPoint> { return this._timings }
  public get winners(): ReadonlyArray<FloatingPoint> { return this._winners }

  public initialize(tableId: string, numberOfSeats: number, numberOfCards: number, numberOfPoints: number) {

    this._numberOfSeats = this._numberOfSeats || numberOfSeats
    this._numberOfCards = this._numberOfCards || numberOfCards
    this._numberOfPoints = this._numberOfPoints || numberOfPoints

    this._tableConfig = this._tableConfig || Layout.getTableConfig(numberOfSeats, numberOfCards, numberOfPoints)

    this._spreadingTimeline = useSharedValue<number>(1) // eslint-disable-line react-hooks/rules-of-hooks
    this._emergenceTimeline = useSharedValue<number>(1) // eslint-disable-line react-hooks/rules-of-hooks
    this._seatShiftTimeline = useSharedValue<number>(0) // eslint-disable-line react-hooks/rules-of-hooks
    this._seatShiftActual = useSharedValue<number>(0) // eslint-disable-line react-hooks/rules-of-hooks
    this._seatShiftTarget = useSharedValue<number>(0) // eslint-disable-line react-hooks/rules-of-hooks

    if (!this._initialized) {

      this._initialized = true

      const paramConfig = {
        spreadingTimeline: this._spreadingTimeline,
        emergenceTimeline: this._emergenceTimeline,
        seatShiftTimeline: this._seatShiftTimeline,
        seatShiftActual: this._seatShiftActual,
        seatShiftTarget: this._seatShiftTarget,
      }

      initializeTable(tableId, this._tableConfig, paramConfig)
      runOnUI(initializeTable)(tableId, this._tableConfig, paramConfig)

    }

    this._seats = AnimatedPoint.create(this, tableId, LayoutType.Seat)
    this._chips = AnimatedPoint.create(this, tableId, LayoutType.Chip)
    this._status = AnimatedPoint.create(this, tableId, LayoutType.Status)
    // this._cards = AnimatedPoint.create(this, tableId, LayoutType.Card)

    this._dealers = FloatingPoint.create(this, tableId, LayoutType.Dealer, 1)
    this._timings = FloatingPoint.create(this, tableId, LayoutType.Seat, 1)
    this._winners = FloatingPoint.create(this, tableId, LayoutType.Seat, 3)

    this._bank = { x: 0, y: (-136 * Device.tableScale) }

  }

  public destroy(tableId: string) {
    destroyTable(tableId)
    runOnUI(destroyTable)(tableId)
  }

  public async shiftSeats(seatId: number, animationType: SeatShiftAnimationType = null) {

    const seatShiftTimeline = this.seatShiftTimeline
    const seatShiftActual = this.seatShiftActual
    const seatShiftTarget = this.seatShiftTarget

    // Clockwise for the right-side seats and the top seat.
    // Counterclockwise for the left-side seats.
    const seatShiftTargetValue = seatId >= this.numberOfSeats / 2
      ? this.numberOfSeats - seatId : -seatId

    if (seatShiftTargetValue !== seatShiftActual.value) {

      // No animation at all - immediate jump
      if (animationType === null) {

        seatShiftTimeline.value = 0
        seatShiftActual.value = seatShiftTargetValue
        seatShiftTarget.value = seatShiftTargetValue

      // Fade out -> fade in
      } else if (animationType === SeatShiftAnimationType.Standard) {

        await new Promise((resolve) => {
          this.emergenceTimeline.value = withTiming(0, {
            duration: SeatShiftAnimationTypeDuration.Standard,
            easing: Easing.in(Easing.cubic)
          }, function(finished) {
            runOnJS(resolve)(finished)
          })
        })

        seatShiftTimeline.value = 0
        seatShiftActual.value = seatShiftTargetValue
        seatShiftTarget.value = seatShiftTargetValue

        await new Promise((resolve) => {
          this.emergenceTimeline.value = withTiming(1, {
            duration: 750,
            easing: Easing.out(Easing.cubic)
          }, function(finished) {
            runOnJS(resolve)(finished)
          })
        })

      } else if (animationType === SeatShiftAnimationType.Orbiting) {

        return new Promise((resolve) => {
          seatShiftTarget.value = seatShiftTargetValue
          seatShiftTimeline.value = 0
          seatShiftTimeline.value = withTiming(1, {
            duration: SeatShiftAnimationTypeDuration.Orbiting,
            easing: Easing.inOut(Easing.cubic)
          }, function(finished) {
            if (finished) {
              seatShiftTimeline.value = 0
              seatShiftActual.value = seatShiftTarget.value
              runOnJS(resolve)(finished)
            }
          })
        })

      } else if (animationType === SeatShiftAnimationType.Centered) {

        await new Promise((resolve) => {
          this.spreadingTimeline.value = this.emergenceTimeline.value = withTiming(0, {
            duration: SeatShiftAnimationTypeDuration.Centered,
            easing: Easing.in(Easing.cubic)
          }, function(finished) {
            runOnJS(resolve)(finished)
          })
        })

        seatShiftTimeline.value = 0
        seatShiftActual.value = seatShiftTargetValue
        seatShiftTarget.value = seatShiftTargetValue

        await new Promise((resolve) => {
          this.spreadingTimeline.value = this.emergenceTimeline.value = withTiming(1, {
            duration: 750,
            easing: Easing.out(Easing.cubic)
          }, function(finished) {
            runOnJS(resolve)(finished)
          })
        })

      } else if (animationType === SeatShiftAnimationType.Combined) {

        seatShiftTarget.value = seatShiftTargetValue
        seatShiftTimeline.value = 0

        await Promise.all([
          new Promise((resolve) => {
            this.spreadingTimeline.value = this.emergenceTimeline.value = withTiming(0, {
              duration: SeatShiftAnimationTypeDuration.Combined,
              easing: Easing.in(Easing.cubic)
            }, function(finished) {
              runOnJS(resolve)(finished)
            })
          }),
          new Promise((resolve) => {
            seatShiftTimeline.value = withTiming(1, {
              duration: 750,
              easing: Easing.in(Easing.cubic)
            }, function(finished) {
              if (finished) {
                seatShiftTimeline.value = 0
                seatShiftActual.value = seatShiftTarget.value
                runOnJS(resolve)(finished)
              }
            })
          }),
        ])

        await Promise.all([
          new Promise((resolve) => {
            this.spreadingTimeline.value = this.emergenceTimeline.value = withTiming(1, {
              duration: 750,
              easing: Easing.out(Easing.cubic)
            }, function(finished) {
              runOnJS(resolve)(finished)
            })
          }),
        ])

      }

    }

    return null
  }

}

export const useGamePoints = (tableId: string, numberOfSeats: number, numberOfCards: number, numberOfPoints: number): PlayerPoints => {
  const points = useRef(null)
  if (!points.current) points.current = new PlayerPoints()
  points.current.initialize(tableId, numberOfSeats, numberOfCards, numberOfPoints)
  return points.current
}
