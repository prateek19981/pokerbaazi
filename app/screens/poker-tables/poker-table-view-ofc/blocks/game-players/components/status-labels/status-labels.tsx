import React, { forwardRef, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import Animated from 'react-native-reanimated'

import { CustomFastText, CustomImage } from '@components'

import { styles } from './status-labels.styles'
import {
  PlayerBadgeStatusType,
  PlayerCellBadgeStatusType,
  PlayerDisconnectStatusType,
  PlayerSitoutStatusType,
  PlayerStatusType,
} from '@services'
import { images, SoundType, TOGGLE } from '@utils'
import { GamePoint } from '../../../common/common'
import { CellBadge, CellBadgeRef } from '../cell-badge/cell-badge'

export interface StatusLabelsRef {
  updateCellBadge: (type: PlayerCellBadgeStatusType) => void
  updateBadge: (params: PlayerBadgeStatusType) => void
  updateSitoutStatus: (params: PlayerSitoutStatusType) => void
  updateDisconnectStatus: (params: PlayerDisconnectStatusType) => void
  clean: (foulVisibility?: boolean) => void
  setCellBadgePoint: (foulPoint: GamePoint) => void
  setVisibility: (value: boolean) => void
}

export interface StatusLabelsProps {
  style: StyleProp<ViewStyle>
  ref: Ref<StatusLabelsRef>
  initialCellBadgePoint: GamePoint
  play: (sound: SoundType, force?: boolean) => Promise<void>
}

const statusBadges = {
  [PlayerStatusType.None]: { title: '', style: {} },
  [PlayerStatusType.ExtraTime]: { title: 'Extra Time', style: styles.ExtraTime },
  [PlayerStatusType.DisconnectTime]: { title: 'Disconnect Time', style: styles.ExtraTime },
}

export const StatusLabels = forwardRef((props: StatusLabelsProps, ref: Ref<StatusLabelsRef>) => {
  const { play, style, initialCellBadgePoint } = props

  const cellBadgeRef = useRef<CellBadgeRef>(null)

  const [isSittingOut, setIsSittingOut] = useState(false)
  const [isDisconnected, setIsDisconnected] = useState(false)
  const [playerBadgeStatus, setPlayerBadgeStatus] = useState<PlayerBadgeStatusType>(PlayerStatusType.None)
  const visibilityValueRef = useRef<boolean>(false)

  const updateBadge = useRef((type: PlayerBadgeStatusType) => {
    if (visibilityValueRef.current) {
      setPlayerBadgeStatus(type)
    }
  }).current

  const updateCellBadge = useRef((type: PlayerCellBadgeStatusType) => {
    if (visibilityValueRef.current) {
      cellBadgeRef.current?.updateCellBadge(type)
    }
  }).current

  const updateDisconnectStatus = useRef((type: PlayerDisconnectStatusType) => {
    if (visibilityValueRef.current) {
      setIsDisconnected(type === PlayerStatusType.Disconnected)
    }
  }).current

  const updateSitoutStatus = useRef((type: PlayerSitoutStatusType) => {
    if (visibilityValueRef.current) {
      setIsSittingOut(type === PlayerStatusType.SittingOut)
    }
  }).current

  const clean = useRef((hideFoul = true) => {
    if (hideFoul || cellBadgeRef.current?.getCellBadge() !== PlayerStatusType.Foul) {
      cellBadgeRef.current?.updateCellBadge(PlayerStatusType.None)
    }
    setPlayerBadgeStatus(PlayerStatusType.None)
    setIsSittingOut(false)
    setIsDisconnected(false)
  }).current

  const setVisibility = useRef((value: boolean | typeof TOGGLE) => {
    visibilityValueRef.current = value
    if (!value) {
      clean()
    }
  }).current

  useImperativeHandle(ref, () => ({
    updateBadge,
    updateCellBadge,
    updateDisconnectStatus,
    updateSitoutStatus,
    clean,
    setCellBadgePoint: cellBadgeRef.current?.setCellBadgePoint,
    setVisibility,
  }))

  const CellBadgeComponent = useMemo(() => {
    return <CellBadge ref={cellBadgeRef} initialCellBadgePoint={initialCellBadgePoint} play={play} />
  }, [])

  const BadgeComponent = useMemo(() => {
    const { title, style } = statusBadges[playerBadgeStatus] || {}
    return (
      !!title && (
        <CustomFastText style={[styles.Badge, style]} numberOfLines={1}>
          {title}
        </CustomFastText>
      )
    )
  }, [playerBadgeStatus])

  return (
    <>
      {CellBadgeComponent}
      <Animated.View style={[style, styles.Container]} pointerEvents={'none'}>
        {isDisconnected && !isSittingOut ? <CustomImage source={images.image_disconnected} style={styles.Icon} pointerEvents={'none'} /> : null}
        {isSittingOut ? <CustomImage source={images.image_sitting_out} style={styles.Icon} pointerEvents={'none'} /> : null}
        {BadgeComponent}
      </Animated.View>
    </>
  )
})
