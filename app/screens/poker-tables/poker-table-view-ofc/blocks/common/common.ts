export const TOGGLE = undefined

export const RANDOM = 'random'

export enum PointPosition {
  Bottom = 'Bottom',
  Center = 'Center',
  Left = 'Left',
  Right = 'Right',
}

export interface GamePoint {
  x: number,
  y: number,
  position?: PointPosition
}

export interface GamePointWithAngle {
  x: number,
  y: number,
  angle: number,
}

export interface GameRect {
  x: number,
  y: number,
  width: number,
  height: number,
}
