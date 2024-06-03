import React, { useRef } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { GamePoint, GamePointWithAngle, PointPosition } from '../blocks/common/common'
import { GameCardSize, GameCardStyle } from '../blocks/game-cards/game-cards'
import { Device } from '@utils'
import { colors } from '@theme'
import { OFC_FOOTER_HEIGHT } from '../blocks/game-footer/game-footer.styles'
import { LARGER_CARD_SIZE } from '../blocks/game-cards/game-cards.styles'

export const PICKED_CARD_CELLS_COLUMN_COUNT = 5
export const PICKED_CARD_CELLS_COUNT = 13

export const RANK_MESSAGES_COLUMN_COUNT = 1
export const RANK_MESSAGES_COUNT = 4

export const BOTTOM_CELL_COUNT = 5

export const FANTASY_CARDS_COUNT = 17

const PICKED_CARD_CELLS_LEFT_POSITION: GamePoint = { x: -100 * Device.tableScale, y: -240 * Device.tableScale }
const PICKED_CARD_CELLS_CENTER_POSITION: GamePoint = { x: -20 * Device.tableScale, y: -240 * Device.tableScale }
const PICKED_CARD_CELLS_RIGHT_POSITION: GamePoint = { x: 100 * Device.tableScale, y: -240 * Device.tableScale }
const PICKED_CARD_CELLS_BOTTOM_POSITION_DEFAULT: GamePoint = { x: 20 * Device.tableScale, y: 115 * Device.tableScale }
const PICKED_CARD_CELLS_BOTTOM_POSITION_FANTASY_HAND: GamePoint = { x: 20 * Device.tableScale, y: 100 * Device.tableScale }

const RANK_MESSAGES_LEFT_POSITION: GamePoint = { x: -100 * Device.tableScale, y: -255 * Device.tableScale }
const RANK_MESSAGES_CENTER_POSITION: GamePoint = { x: -20 * Device.tableScale, y: -255 * Device.tableScale }
const RANK_MESSAGES_RIGHT_POSITION: GamePoint = { x: 100 * Device.tableScale, y: -255 * Device.tableScale }
const RANK_MESSAGES_BOTTOM_POSITION_DEFAULT: GamePoint = { x: 33 * Device.tableScale, y: 94 * Device.tableScale }
const RANK_MESSAGES_BOTTOM_POSITION_FANTASY_HAND: GamePoint = { x: 34 * Device.tableScale, y: 79 * Device.tableScale }

const UNUSED_CARD_CELLS_COUNT = 4
const UNUSED_CARD_CELLS_COLUMN_COUNT = 4
const UNUSED_CARD_CELLS_COLUMN_COUNT_BOTTOM = 2
const UNUSED_CARD_CELLS_LEFT_POSITION: GamePoint = { x: -65 * Device.tableScale, y: -145 * Device.tableScale }
const UNUSED_CARD_CELLS_CENTER_POSITION: GamePoint = { x: -145 * Device.tableScale, y: -210 * Device.tableScale }
const UNUSED_CARD_CELLS_RIGHT_POSITION: GamePoint = { x: 65 * Device.tableScale, y: -145 * Device.tableScale }
const UNUSED_CARD_CELLS_BOTTOM_POSITION_FANTASY_HAND: GamePoint = { x: -145 * Device.tableScale, y: 155 * Device.tableScale }
const UNUSED_CARD_CELLS_BOTTOM_POSITION_DEFAULT: GamePoint = { x: -145 * Device.tableScale, y: 170 * Device.tableScale }
export const EXTRA_TIME_POSITION_DEFAULT: GamePoint = { x: UNUSED_CARD_CELLS_BOTTOM_POSITION_DEFAULT.x, y: UNUSED_CARD_CELLS_BOTTOM_POSITION_DEFAULT.y }
export const EXTRA_TIME_POSITION_FANTASY_HAND: GamePoint = { x: UNUSED_CARD_CELLS_BOTTOM_POSITION_FANTASY_HAND.x, y: UNUSED_CARD_CELLS_BOTTOM_POSITION_FANTASY_HAND.y }

const PLAYER_LEFT_POSITION: GamePoint = { x: -152 * Device.tableScale, y: -116 * Device.tableScale, position: PointPosition.Left }
const PLAYER_CENTER_POSITION: GamePoint = { x: 100 * Device.tableScale, y: -216 * Device.tableScale, position: PointPosition.Center }
const PLAYER_RIGHT_POSITION: GamePoint = { x: 152 * Device.tableScale, y: -116 * Device.tableScale, position: PointPosition.Right }
const PLAYER_BOTTOM_POSITION_FANTASY_HAND: GamePoint = { x: 83 * Device.tableScale, y: 24 * Device.tableScale, position: PointPosition.Bottom }
const PLAYER_BOTTOM_POSITION_DEFAULT: GamePoint = { x: 83 * Device.tableScale, y: 39 * Device.tableScale, position: PointPosition.Bottom }

const DEALER_LEFT_POSITION: GamePoint = { x: -105 * Device.tableScale, y: -92 * Device.tableScale, position: PointPosition.Left }
const DEALER_CENTER_POSITION: GamePoint = { x: 145 * Device.tableScale, y: -194 * Device.tableScale, position: PointPosition.Center }
const DEALER_RIGHT_POSITION: GamePoint = { x: 105 * Device.tableScale, y: -92 * Device.tableScale, position: PointPosition.Right }
const DEALER_BOTTOM_POSITION_DEFAULT: GamePoint = { x: 128 * Device.tableScale, y: 62 * Device.tableScale, position: PointPosition.Bottom }
const DEALER_BOTTOM_POSITION_FANTASY_HAND: GamePoint = { x: 128 * Device.tableScale, y: 47 * Device.tableScale, position: PointPosition.Bottom }

export const MID_HAND_ROYALTIES_POSITION: GamePoint = { x: -64 * Device.tableScale, y: 6 * Device.tableScale, position: PointPosition.Bottom }

const BOTTOM_CELL_POSITION_DEFAULT: GamePoint = { x: 21 * Device.tableScale, y: 255 * Device.tableScale, position: PointPosition.Bottom }
const BOTTOM_CELL_POSITION_FANTASY_HAND: GamePoint = { x: 21 * Device.tableScale, y: 240 * Device.tableScale, position: PointPosition.Bottom }
export const GAME_BUTTON_POSITION_DEFAULT: GamePoint = { x: BOTTOM_CELL_POSITION_DEFAULT.x, y: BOTTOM_CELL_POSITION_DEFAULT.y }
export const GAME_BUTTON_POSITION_FANTASY_HAND: GamePoint = { x: BOTTOM_CELL_POSITION_FANTASY_HAND.x, y: BOTTOM_CELL_POSITION_FANTASY_HAND.y }

const FANTASY_CARDS_ANGLE = 45 * Device.tableScale
const FANTASY_CARDS_RADIUS = 100 * Device.tableScale

const FANTASY_BOTTOM_RADIUS = Device.horizontalScale(500)
const FANTASY_BOTTOM_HORIZONTAL_OFFSET = Device.horizontalScale(65)
const FANTASY_BOTTOM_ANGLE = 2 * Math.asin((Device.screenWidth - FANTASY_BOTTOM_HORIZONTAL_OFFSET) / (2 * FANTASY_BOTTOM_RADIUS)) * (180 / Math.PI)

const FANTASY_LEFT_POSITION: GamePoint = { x: -100 * Device.tableScale, y: -240 * Device.tableScale, position: PointPosition.Left }
const FANTASY_CENTER_POSITION: GamePoint = { x: 0, y: -240 * Device.tableScale, position: PointPosition.Center }
const FANTASY_RIGHT_POSITION: GamePoint = { x: 100 * Device.tableScale, y: -240 * Device.tableScale, position: PointPosition.Right }
const FANTASY_BOTTOM_POSITION: GamePoint = {
  x: 0,
  y: Device.screenHeight / 2 - OFC_FOOTER_HEIGHT - LARGER_CARD_SIZE.height / 3,
  position: PointPosition.Bottom,
}

const CELL_BADGE_LEFT_POSITION: GamePoint = { x: -100 * Device.tableScale, y: -240 * Device.tableScale, position: PointPosition.Left }
const CELL_BADGE_CENTER_POSITION: GamePoint = { x: -20 * Device.tableScale, y: -240 * Device.tableScale, position: PointPosition.Center }
const CELL_BADGE_RIGHT_POSITION: GamePoint = { x: 100 * Device.tableScale, y: -240 * Device.tableScale, position: PointPosition.Right }
const CELL_BADGE_BOTTOM_POSITION_DEFAULT: GamePoint = { x: 20 * Device.tableScale, y: 115 * Device.tableScale, position: PointPosition.Bottom }
const CELL_BADGE_BOTTOM_POSITION_FANTASY_HAND: GamePoint = { x: 20 * Device.tableScale, y: 100 * Device.tableScale, position: PointPosition.Bottom }

const FANTASY_BADGE_LEFT_POSITION: GamePoint = { x: -99 * Device.tableScale, y: -235 * Device.tableScale, position: PointPosition.Left }
const FANTASY_BADGE_CENTER_POSITION: GamePoint = { x: -20, y: -235 * Device.tableScale, position: PointPosition.Center }
const FANTASY_BADGE_RIGHT_POSITION: GamePoint = { x: 102 * Device.tableScale, y: -235 * Device.tableScale, position: PointPosition.Right }
const FANTASY_BADGE_BOTTOM_POSITION_DEFAULT: GamePoint = { x: 22 * Device.tableScale, y: 125 * Device.tableScale, position: PointPosition.Bottom }
const FANTASY_BADGE_BOTTOM_POSITION_FANTASY_HAND: GamePoint = { x: 22 * Device.tableScale, y: 110 * Device.tableScale, position: PointPosition.Bottom }

export enum LayoutFillDirection {
  TopLeft,
  BottomLeft,
}

export enum LayoutFillAlignment {
  Left,
  Right,
}

export interface GamePoints {
  pickedCardCells?: GamePoint[][]
  unusedCardCells?: GamePoint[][]
  bottomCardCells?: GamePoint[][]
  fantasyCards?: GamePointWithAngle[][]
  players?: GamePoint[][]
  dealers?: GamePoint[][]
  cellBadgeStatus?: GamePoint[][]
  rankMessages?: GamePoint[][]
  fantasyBadges?: GamePoint[][]
}

export interface UseGamePoints extends GamePoints {
  initialize: (numberOfSeats: number) => UseGamePoints
  numberOfSeats: number
  renderTestPoints: () => JSX.Element
  shiftSeats: (seatId: number) => void
  changeBottomUserSeatsData: (seatId: number) => void
  setDefaultBottomUserSeatsData: (seatId: number) => void
}

const styles = StyleSheet.create({
  Point: {
    zIndex: 100,
    position: 'absolute',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Device.tableScale + Device.tableWidth / 2,
    marginTop: Device.tableScale + Device.tableHeight / 2,
    backgroundColor: colors.palette.whiteFF,
    borderRadius: 5 * Device.tableScale,
  },

  Label: {
    lineHeight: 16,
    fontSize: 12,
    textAlign: 'center',
  },
})

export const generateCardFantasy = (pointPosition?: PointPosition, numberOfCards?: number, center?: GamePoint, radius?: number, spreadAngle?: number): GamePointWithAngle[] => {
  'worklet'

  pointPosition = pointPosition || PointPosition.Bottom
  numberOfCards = numberOfCards || FANTASY_CARDS_COUNT
  center = center || FANTASY_BOTTOM_POSITION
  spreadAngle = spreadAngle || FANTASY_BOTTOM_ANGLE
  radius = radius || FANTASY_BOTTOM_RADIUS

  return Array.from({ length: numberOfCards }, (_, cardId) => {
    const angle = -spreadAngle / 2 + (spreadAngle * cardId) / (numberOfCards - 1)
    const radiusX = -1 * radius * Math.cos((Math.PI * (90 + angle)) / 180)
    const radiusY = -1 * radius * Math.sin((Math.PI * (90 + angle)) / 180) + radius
    return { angle, x: center.x + radiusX, y: center.y + radiusY, position: pointPosition }
  })
}

export class PlayerPoints {
  private _numberOfSeats: number = null

  private _pickedCardCells: GamePoint[][] = null
  private _bottomCardCells: GamePoint[][] = null
  private _unusedCardCells: GamePoint[][] = null
  private _fantasyCards: GamePointWithAngle[][] = null
  private _dealers: GamePoint[][] = null
  private _players: GamePoint[][] = null
  private _cellBadgeStatus: GamePoint[][] = null
  private _rankMessages: GamePoint[][] = null
  private _fantasyBadges: GamePoint[][] = null

  public get numberOfSeats(): number {
    return this._numberOfSeats
  }

  public get pickedCardCells(): GamePoint[][] { return this._pickedCardCells }
  public set pickedCardCells(pickedCardCells) { this._pickedCardCells = pickedCardCells }

  public get bottomCardCells(): GamePoint[][] { return this._bottomCardCells }
  public set bottomCardCells(bottomCardCells) { this._bottomCardCells = bottomCardCells }

  public get unusedCardCells(): GamePoint[][] { return this._unusedCardCells }
  public set unusedCardCells(unusedCardCells) { this._unusedCardCells = unusedCardCells }

  public get fantasyCards(): GamePointWithAngle[][] { return this._fantasyCards }
  public set fantasyCards(fantasyCards) { this._fantasyCards = fantasyCards }

  public get dealers(): GamePoint[][] { return this._dealers }
  public set dealers(dealers) { this._dealers = dealers }

  public get players(): GamePoint[][] { return this._players }
  public set players(players) { this._players = players }

  public get cellBadgeStatus(): GamePoint[][] { return this._cellBadgeStatus }
  public set cellBadgeStatus(cellBadgeStatus) { this._cellBadgeStatus = cellBadgeStatus }

  public get fantasyBadges(): GamePoint[][] { return this._fantasyBadges }
  public set fantasyBadges(fantasyBadges) { this._fantasyBadges = fantasyBadges }

  public get rankMessages(): GamePoint[][] { return this._rankMessages }
  public set rankMessages(rankMessages) { this._rankMessages = rankMessages }

  private generateCardCells(
    pointPosition: PointPosition,
    numberOfCells: number,
    center: GamePoint,
    size: GameCardSize,
    column: number,
    align: LayoutFillAlignment = LayoutFillAlignment.Left,
    start: LayoutFillDirection = LayoutFillDirection.BottomLeft,
  ): Array<GamePoint> {
    const cardStyle = GameCardStyle[size]
    const cardWidth = cardStyle.width
    const cardHeight = cardStyle.height
    const cardMarginHorizontal = cardStyle.margin * 2
    const cardMarginVertical = cardStyle.margin * 2
    const row = Math.ceil(numberOfCells / column)
    const containerWidth = (cardWidth + cardMarginHorizontal) * column - cardMarginHorizontal
    const containerHeight = (cardHeight + cardMarginVertical) * row - cardMarginVertical
    const bottomLeftX = center.x - containerWidth / 2
    const bottomLeftY = center.y + containerHeight / 2
    const topLeftY = center.y - containerHeight / 2

    return Array.from({ length: numberOfCells }, (_, cellId) => {
      const col = Math.floor(cellId % column)
      const row = Math.floor(cellId / column)
      const lacks = align === LayoutFillAlignment.Left ? 0 : Math.max(column * (row + 1) - numberOfCells, 0)
      const width = cardWidth + cardMarginHorizontal
      const height = (cardHeight + cardMarginVertical) * row
      const x = bottomLeftX + width * col + width * lacks + cardWidth / 2
      const y = (start === LayoutFillDirection.BottomLeft ? bottomLeftY - (cardHeight + height) : topLeftY + height) + cardHeight / 2
      return { width: cardWidth, height: cardHeight, x, y, position: pointPosition }
    })
  }

  public setDefaultBottomUserSeatsData(seatId: number) {
    this.pickedCardCells[seatId] = this.generateCardCells(PointPosition.Bottom, PICKED_CARD_CELLS_COUNT, PICKED_CARD_CELLS_BOTTOM_POSITION_DEFAULT, GameCardSize.Larger, PICKED_CARD_CELLS_COLUMN_COUNT)
    this.bottomCardCells[seatId] = this.generateCardCells(PointPosition.Bottom, BOTTOM_CELL_COUNT, BOTTOM_CELL_POSITION_DEFAULT, GameCardSize.Larger, BOTTOM_CELL_COUNT)
    this.unusedCardCells[seatId] = this.generateCardCells(PointPosition.Bottom, UNUSED_CARD_CELLS_COUNT, UNUSED_CARD_CELLS_BOTTOM_POSITION_DEFAULT, GameCardSize.Smaller, UNUSED_CARD_CELLS_COLUMN_COUNT_BOTTOM, LayoutFillAlignment.Left, LayoutFillDirection.TopLeft)
    this.fantasyCards[seatId] = generateCardFantasy(PointPosition.Bottom, FANTASY_CARDS_COUNT, FANTASY_BOTTOM_POSITION, FANTASY_BOTTOM_RADIUS, FANTASY_BOTTOM_ANGLE)
    this.dealers[seatId] = [DEALER_BOTTOM_POSITION_DEFAULT]
    this.players[seatId] = [PLAYER_BOTTOM_POSITION_DEFAULT]
    this.cellBadgeStatus[seatId] = [CELL_BADGE_BOTTOM_POSITION_DEFAULT]
    this.fantasyBadges[seatId] = [FANTASY_BADGE_BOTTOM_POSITION_DEFAULT]
    this.rankMessages[seatId] = this.generateCardCells(PointPosition.Bottom, RANK_MESSAGES_COUNT, RANK_MESSAGES_BOTTOM_POSITION_DEFAULT, GameCardSize.Larger, RANK_MESSAGES_COLUMN_COUNT)
  }

  private setDefaultLeftUserSeatsData(seatId: number) {
    this.pickedCardCells[seatId] = this.generateCardCells(PointPosition.Left, PICKED_CARD_CELLS_COUNT, PICKED_CARD_CELLS_LEFT_POSITION, GameCardSize.Smaller, PICKED_CARD_CELLS_COLUMN_COUNT)
    this.unusedCardCells[seatId] = this.generateCardCells(PointPosition.Left, UNUSED_CARD_CELLS_COUNT, UNUSED_CARD_CELLS_LEFT_POSITION, GameCardSize.Small, UNUSED_CARD_CELLS_COLUMN_COUNT, LayoutFillAlignment.Left, LayoutFillDirection.TopLeft)
    this.fantasyCards[seatId] = generateCardFantasy(PointPosition.Left, FANTASY_CARDS_COUNT, FANTASY_LEFT_POSITION, FANTASY_CARDS_RADIUS, FANTASY_CARDS_ANGLE)
    this.dealers[seatId] = [DEALER_LEFT_POSITION]
    this.players[seatId] = [PLAYER_LEFT_POSITION]
    this.cellBadgeStatus[seatId] = [CELL_BADGE_LEFT_POSITION]
    this.fantasyBadges[seatId] = [FANTASY_BADGE_LEFT_POSITION]
    this.rankMessages[seatId] = this.generateCardCells(PointPosition.Left, RANK_MESSAGES_COUNT, RANK_MESSAGES_LEFT_POSITION, GameCardSize.Smaller, RANK_MESSAGES_COLUMN_COUNT)
  }

  private setDefaultRightUserSeatsData(seatId: number) {
    this.pickedCardCells[seatId] = this.generateCardCells(PointPosition.Right, PICKED_CARD_CELLS_COUNT, PICKED_CARD_CELLS_RIGHT_POSITION, GameCardSize.Smaller, PICKED_CARD_CELLS_COLUMN_COUNT, LayoutFillAlignment.Right)
    this.unusedCardCells[seatId] = this.generateCardCells(PointPosition.Right, UNUSED_CARD_CELLS_COUNT, UNUSED_CARD_CELLS_RIGHT_POSITION, GameCardSize.Small, UNUSED_CARD_CELLS_COLUMN_COUNT, LayoutFillAlignment.Left, LayoutFillDirection.TopLeft)
    this.fantasyCards[seatId] = generateCardFantasy(PointPosition.Right, FANTASY_CARDS_COUNT, FANTASY_RIGHT_POSITION, FANTASY_CARDS_RADIUS, FANTASY_CARDS_ANGLE)
    this.dealers[seatId] = [DEALER_RIGHT_POSITION]
    this.players[seatId] = [PLAYER_RIGHT_POSITION]
    this.cellBadgeStatus[seatId] = [CELL_BADGE_RIGHT_POSITION]
    this.fantasyBadges[seatId] = [FANTASY_BADGE_RIGHT_POSITION]
    this.rankMessages[seatId] = this.generateCardCells(PointPosition.Right, RANK_MESSAGES_COUNT, RANK_MESSAGES_RIGHT_POSITION, GameCardSize.Smaller, RANK_MESSAGES_COLUMN_COUNT)
  }

  private setDefaultCenterUserSeatsData(seatId: number) {
    this.pickedCardCells[seatId] = this.generateCardCells(PointPosition.Center, PICKED_CARD_CELLS_COUNT, PICKED_CARD_CELLS_CENTER_POSITION, GameCardSize.Smaller, PICKED_CARD_CELLS_COLUMN_COUNT)
    this.unusedCardCells[seatId] = this.generateCardCells(PointPosition.Center, UNUSED_CARD_CELLS_COUNT, UNUSED_CARD_CELLS_CENTER_POSITION, GameCardSize.Small, UNUSED_CARD_CELLS_COLUMN_COUNT_BOTTOM, LayoutFillAlignment.Left, LayoutFillDirection.TopLeft)
    this.fantasyCards[seatId] = generateCardFantasy(PointPosition.Center, FANTASY_CARDS_COUNT, FANTASY_CENTER_POSITION, FANTASY_CARDS_RADIUS, FANTASY_CARDS_ANGLE)
    this.dealers[seatId] = [DEALER_CENTER_POSITION]
    this.players[seatId] = [PLAYER_CENTER_POSITION]
    this.cellBadgeStatus[seatId] = [CELL_BADGE_CENTER_POSITION]
    this.fantasyBadges[seatId] = [FANTASY_BADGE_CENTER_POSITION]
    this.rankMessages[seatId] = this.generateCardCells(PointPosition.Center, RANK_MESSAGES_COUNT, RANK_MESSAGES_CENTER_POSITION, GameCardSize.Smaller, RANK_MESSAGES_COLUMN_COUNT)

  }

  public changeBottomUserSeatsData (seatId: number) {
    this.pickedCardCells[seatId] = this.generateCardCells(PointPosition.Bottom, PICKED_CARD_CELLS_COUNT, PICKED_CARD_CELLS_BOTTOM_POSITION_FANTASY_HAND, GameCardSize.Larger, PICKED_CARD_CELLS_COLUMN_COUNT)
    this.bottomCardCells[seatId] = this.generateCardCells(PointPosition.Bottom, BOTTOM_CELL_COUNT, BOTTOM_CELL_POSITION_FANTASY_HAND, GameCardSize.Larger, BOTTOM_CELL_COUNT)
    this.unusedCardCells[seatId] = this.generateCardCells(PointPosition.Bottom, UNUSED_CARD_CELLS_COUNT, UNUSED_CARD_CELLS_BOTTOM_POSITION_FANTASY_HAND, GameCardSize.Smaller, UNUSED_CARD_CELLS_COLUMN_COUNT_BOTTOM, LayoutFillAlignment.Left, LayoutFillDirection.TopLeft)
    this.fantasyCards[seatId] = generateCardFantasy(PointPosition.Bottom, FANTASY_CARDS_COUNT, FANTASY_BOTTOM_POSITION, FANTASY_BOTTOM_RADIUS, FANTASY_BOTTOM_ANGLE)
    this.dealers[seatId] = [DEALER_BOTTOM_POSITION_FANTASY_HAND]
    this.players[seatId] = [PLAYER_BOTTOM_POSITION_FANTASY_HAND]
    this.cellBadgeStatus[seatId] = [CELL_BADGE_BOTTOM_POSITION_FANTASY_HAND]
    this.fantasyBadges[seatId] = [FANTASY_BADGE_BOTTOM_POSITION_FANTASY_HAND]
    this.rankMessages[seatId] = this.generateCardCells(PointPosition.Bottom, RANK_MESSAGES_COUNT, RANK_MESSAGES_BOTTOM_POSITION_FANTASY_HAND, GameCardSize.Larger, RANK_MESSAGES_COLUMN_COUNT)
  }

  public shiftSeats(seatId: number) {
    const numberOfSeats = this.numberOfSeats

    if (numberOfSeats === 2) {
      if (seatId === 1) {
        this.setDefaultCenterUserSeatsData(0)
        this.setDefaultBottomUserSeatsData(1)
      }
      if (seatId === 0) {
        this.setDefaultBottomUserSeatsData(0)
        this.setDefaultCenterUserSeatsData(1)
      }
    } else if (numberOfSeats === 3) {
      if (seatId === 2) {
        this.setDefaultRightUserSeatsData(1)
        this.setDefaultLeftUserSeatsData(0)
        this.setDefaultBottomUserSeatsData(2)
      } else if (seatId === 1) {
        this.setDefaultLeftUserSeatsData(2)
        this.setDefaultBottomUserSeatsData(1)
        this.setDefaultRightUserSeatsData(0)
      } else if (seatId === 0) {
        this.setDefaultBottomUserSeatsData(0)
        this.setDefaultLeftUserSeatsData(1)
        this.setDefaultRightUserSeatsData(2)
      }
    }
  }

  public initialize(numberOfSeats: number) {
    this._numberOfSeats = numberOfSeats
    this.pickedCardCells = []
    this.bottomCardCells = []
    this.unusedCardCells = []
    this.fantasyCards = []
    this.dealers = []
    this.players = []
    this.cellBadgeStatus = []
    this.fantasyBadges = []
    this.rankMessages = []

    this.shiftSeats(0)
  }

  public renderTestPoints(this: GamePoints) {

    const groups = [
      { color: '#0000FF', id: 'pickedCardCells' },
      { color: '#FF0000', id: 'bottomCardCells' },
      { color: '#DE3163', id: 'unusedCardCells' },
      { color: '#FFBF00', id: 'fantasyCards' },
      { color: '#CCCCFF', id: 'dealers' },
      { color: '#FF23AA', id: 'players' },
      { color: '#530912', id: 'cellBadgeStatus' },
      { color: '#d11f35', id: 'fantasyBadges' },
      { color: '#236710', id: 'rankMessages' },
    ]

    // Structure example: points[typeId][seatId][pointId]
    // For example, `points['pickedCardCells'][0][3]`
    return <>{

      // Iterate through type groups
      groups.map(({ color: typeColor, id: typeId }, typeIndex) => {

        // Iterate through seat groups: 0..1 or 0..2
        return this[typeId]?.map((seatGroups, seatIndex) => {

          return this[typeId]?.[seatIndex]?.map((point, index) => {

            const width = point.width || (16 * Device.tableScale)
            const height = point.height || (16 * Device.tableScale)

            return (<View
              key={`point-${typeIndex}-${seatIndex}-${index}`}
              style={[styles.Point, { width, height }, {
                backgroundColor: typeColor,
                transform: [
                  { translateX: point.x - (width / 2) },
                  { translateY: point.y - (height / 2) },
                  { rotateZ: `${point.angle || 0}deg` },
                ],
              }]}
            >
              <Text style={styles.Label}>{index}</Text>
            </View>)

          })

        })

      })

    }</>

  }

}

export const useGamePoints = (numberOfSeats: number): UseGamePoints => {
  const points = useRef(null)
  if (!points.current) {
    points.current = new PlayerPoints()
    points.current.initialize(numberOfSeats)
  }
  return points.current
}
