import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { CustomImage } from '@components'
import { styles } from './cell-badge.styles'
import { GamePoint } from '../../../common/common'
import { getImage } from '@assets'
import { PlayerCellBadgeStatusType, PlayerStatusType } from '@services'
import { SoundType } from '@utils'
import { View } from 'react-native'

export interface CellBadgeRef {
  updateCellBadge: (type: PlayerCellBadgeStatusType) => void
  setCellBadgePoint: (cellBadgePoint: GamePoint) => void
  getCellBadge: () => PlayerCellBadgeStatusType
}

export interface CellBadgeProps {
  ref: Ref<CellBadgeRef>
  initialCellBadgePoint: GamePoint
  play: (sound: SoundType, force?: boolean) => Promise<void>
}

const getCellBadgeImage = (type: PlayerCellBadgeStatusType) => {
  switch (type) {
    case PlayerStatusType.Foul: return getImage('ofc_cell_badge_foul')
    case PlayerStatusType.Ready: return getImage('ofc_cell_badge_ready')
    case PlayerStatusType.WaitingForRebuy: return getImage('ofc_cell_badge_waiting_rebuy')
    case PlayerStatusType.WaitingForReady: return getImage('ofc_cell_badge_waiting_ready')
    default: return null
  }
}

const CellBadgeComponent = forwardRef((props: CellBadgeProps, ref: Ref<CellBadgeRef>) => {

  const { initialCellBadgePoint, play } = props

  const [cellBadgePoint, setCellBadgePoint] = useState<GamePoint>(initialCellBadgePoint)
  const [playerCellBadgeStatus, setPlayerCellBadgeStatus] = useState<PlayerCellBadgeStatusType>(PlayerStatusType.None)
  const playerCellBadgeStatusRef = useRef<PlayerCellBadgeStatusType>(PlayerStatusType.None)

  const cellBadgeStyle = useMemo(() => {
    let foulSizeStyle = styles.CellBadge
    if (cellBadgePoint.y > 0) foulSizeStyle = { ...styles.CellBadge, ...styles.CellBadgeBottom }
    const shouldRotate = playerCellBadgeStatus === PlayerStatusType.Foul && (cellBadgePoint.x > 0 && cellBadgePoint.y < 0)
    const rotateY = `${shouldRotate ? 180 : 0}deg`
    return {
      transform: [
        { translateX: cellBadgePoint.x },
        { translateY: cellBadgePoint.y },
        { rotateY }
      ],
      ...foulSizeStyle,
    }
  }, [cellBadgePoint, playerCellBadgeStatus])

  const updateCellBadge = useRef((type: PlayerCellBadgeStatusType) => {
    if (playerCellBadgeStatusRef.current !== type) {
      if (type === PlayerStatusType.Foul) {
        play('ofcFoulHand')
      }
      playerCellBadgeStatusRef.current = type
      setPlayerCellBadgeStatus(type)
    }
  }).current

  const getCellBadge = useRef(() => {
    return playerCellBadgeStatusRef.current
  }).current

  useImperativeHandle(ref, () => ({ updateCellBadge, setCellBadgePoint, getCellBadge }))

  if (playerCellBadgeStatus === PlayerStatusType.None) {
    return null
  }

  return (
    <View pointerEvents={'none'} style={cellBadgeStyle}>
      <CustomImage source={getCellBadgeImage(playerCellBadgeStatus)} resizeMode={'contain'} style={styles.CellBadgeImage} />
    </View>
  )
})

export const CellBadge = memo(CellBadgeComponent)
