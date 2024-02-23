import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { RANK_MESSAGE_COLOR, styles } from './game-rank-messages.styles'
import { GamePoint, PointPosition } from '../common/common'
import { UseGamePoints } from '../../import/use-game-points'
import { CustomFastText, CustomLinearGradient } from '@components'
import { Device } from '@utils'
import { RankMessageType } from '@services'
import { View, ViewStyle } from 'react-native'

export interface GameRankMessageProps {
  rankId: number
  point: GamePoint
}

export interface GameRankMessageRef {
  show(data: RankMessageType): void
  hide(): void
}

const DefaultRankMessage: RankMessageType = {
  message: '',
  isLoss: false
}

const getStyle = (point: GamePoint, rankId): ViewStyle => {

  let transformStyle = {}

  if (point.position === PointPosition.Bottom) {
    const adjust = rankId >= 2 ? 45 * Device.tableScale : 0
    const adjustY = (rankId === 3 ? 6 : 1) * Device.tableScale
    const width = rankId >= 2 ? 150 : 240
    transformStyle = {
      transform: [
        { translateX: point.x - (14 * Device.tableScale) - adjust },
        { translateY: point.y + (5 * Device.tableScale) + adjustY }
      ],
      height: 28 * Device.tableScale,
      width: width * Device.tableScale,
    }
  } else if (point.position === PointPosition.Left || point.position === PointPosition.Center) {
    const adjust = rankId >= 2 ? 30 * Device.tableScale : 0
    const adjustY = (rankId === 3 ? 6 : 0.5) * Device.tableScale
    const width = rankId >= 2 ? 102 : 162
    transformStyle = {
      transform: [
        { translateX: point.x - adjust },
        { translateY: point.y + (4 * Device.tableScale) + adjustY },
      ],
      height: 18 * Device.tableScale,
      width: width * Device.tableScale,
    }
  } else if (point.position === PointPosition.Right) {
    const adjust = rankId >= 2 ? 30 * Device.tableScale : 0
    const adjustY = (rankId === 3 ? 6 : 0.5) * Device.tableScale
    const width = rankId >= 2 ? 102 : 162
    transformStyle = {
      transform: [
        { translateX: point.x + adjust },
        { translateY: point.y + (4 * Device.tableScale) + adjustY },
        { rotateY: '180deg' },
      ],
      height: 18 * Device.tableScale,
      width: width * Device.tableScale,
    }
  }

  return transformStyle

}

export const GameRankMessage = forwardRef((props: GameRankMessageProps, ref: ForwardedRef<GameRankMessageRef>) => {

  const { point, rankId } = props
  const [rankMessage, setRankMessage] = useState<RankMessageType>(DefaultRankMessage)

  const containerStyle = useMemo(() => {
    return getStyle(point, rankId)
  }, [point, rankId])

  const textStyle = useMemo(() => {
    let style = styles.Message
    if (point.position === PointPosition.Right) { style = { ...styles.Message, ...styles.MessageRight } }
    if (point.position === PointPosition.Bottom) { style = { ...styles.Message, ...styles.MessageBottom } }
    return style
  }, [point])

  const ViewComponent = useMemo(() => {
    return rankId < 3 ? CustomLinearGradient : View
  }, [rankId])

  const show = useRef((data: RankMessageType) => {
    setRankMessage(data)
  }).current

  const hide = useRef(() => {
    setRankMessage(DefaultRankMessage)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!rankMessage.message) return null

  return (
    <ViewComponent colors={RANK_MESSAGE_COLOR} style={[styles.Container, containerStyle]} useAngle={true} angle={90}>
      <CustomFastText style={[textStyle, rankMessage.isLoss && styles.MessageLoss]}>{rankMessage.message}</CustomFastText>
    </ViewComponent>
  )

})

export interface GameRankMessagesRef {
  getByIndex: (seatId: number, rankId: number) => GameRankMessageRef
  getAll: () => GameRankMessageRef[]
  reposition: () => void
}

export interface GameRankMessagesProps {
  points: UseGamePoints
  ref?: Ref<GameRankMessagesRef>
}

export const GameRankMessages = forwardRef((props: GameRankMessagesProps, ref: Ref<GameRankMessagesRef>) => {
  const { points } = props

  const messagesRefs = useRef<GameRankMessageRef[]>([])
  const [_, setRender] = useState(Date.now())

  const count = points.rankMessages.length

  useImperativeHandle(ref, () => ({
    getByIndex: (seatId: number, rankId: number) => messagesRefs.current[seatId + rankId * count],
    getAll: () => messagesRefs.current,
    reposition: () => { setRender(Date.now()) }
  }))

  const messages = points.rankMessages.map((rankMessages, seatId) =>
    rankMessages.map((point, rankId) => {
      const id = `RANK-MESSAGES-${seatId}:${rankId}`
      const ref = (ref) => { messagesRefs.current[seatId + rankId * count] = ref }
      return <GameRankMessage point={point} key={id} rankId={rankId} ref={ref} />
    })
  )

  return (<>{messages}</>)
})
