import React, { forwardRef, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import Animated from 'react-native-reanimated'

import { CustomFastText, CustomImage } from '@components'

import { styles } from './status-labels.styles'
import { PlayerStatusType } from '@services'
import { images, SoundType } from '@utils'
import { GamePoint } from '../../../common/common'
import { FoulHand, FoulHandRef } from '../foul-hand/foul-hand'

const DEFAULT_STATUS = PlayerStatusType.None
export interface StatusLabelsRef {
  show: (status: PlayerStatusType, isSelf?: boolean) => void
  hide: (status: PlayerStatusType) => void
  clean: (foulVisibility?: boolean) => void
  setFoulPoint: (foulPoint: GamePoint) => void
}

export interface StatusLabelsProps {
  style: StyleProp<ViewStyle>
  ref: Ref<StatusLabelsRef>
  foulPoint: GamePoint
  play: (sound: SoundType, force?: boolean) => Promise<void>
}

const badges = {
  [PlayerStatusType.None]: { title: '', style: {} },
  [PlayerStatusType.SittingOut]: { title: 'Sitting Out', style: styles.SittingOut },
  [PlayerStatusType.WaitingReady]: { title: 'Waiting', style: styles.WaitingReady },
  [PlayerStatusType.ExtraTime]: { title: 'Extra Time', style: styles.ExtraTime },
  [PlayerStatusType.Disconnected]: { title: 'Disconnect', style: styles.Disconnected },
}

export const StatusLabels = forwardRef((props: StatusLabelsProps, ref: Ref<StatusLabelsRef>) => {
  const { play, style, foulPoint } = props

  const foulHandRef = useRef<FoulHandRef>(null)

  const [badgeData, setBadgeData] = useState(badges[DEFAULT_STATUS])
  const [isSittingOut, setIsSittingOut] = useState(false)
  const [isDisconnected, setIsDisconnected] = useState(false)

  const setDisconnectedSittingOut = useRef((status: PlayerStatusType, show) => {
    switch (status) {
      case PlayerStatusType.Disconnected:
        setIsDisconnected(show)
        break
      case PlayerStatusType.SittingOut:
        setIsSittingOut(show)
        break
      default:
        break
    }
  }).current

  const setBadgeStatusData = useRef((status: PlayerStatusType) => {
    switch (status) {
      case PlayerStatusType.Disconnected:
        break
      case PlayerStatusType.SittingOut:
        break
      default:
        setBadgeData(badges[status] || badges[DEFAULT_STATUS])
    }
  }).current

  const show = (status: PlayerStatusType) => {
    if (status !== badgeData) {
      if (status === PlayerStatusType.Foul) {
        setBadgeStatusData(PlayerStatusType.None)
        foulHandRef.current?.setIsFoul(true)
        return
      }
      setBadgeStatusData(status)
      setDisconnectedSittingOut(status, true)
    }
  }

  const hide = useRef((status: PlayerStatusType) => {
    if (status === PlayerStatusType.Foul) {
      foulHandRef.current?.setIsFoul(false)
    }
    setBadgeStatusData(PlayerStatusType.None)
    setDisconnectedSittingOut(status, false)
  }).current

  const clean = useRef((hideFoul = true) => {
    if (hideFoul) {
      foulHandRef.current?.setIsFoul(false)
    }
    setBadgeStatusData(PlayerStatusType.None)
    setIsSittingOut(false)
    setIsDisconnected(false)
  }).current

  useImperativeHandle(ref, () => ({ show, hide, clean, setFoulPoint: foulHandRef.current?.setFoulPoint }))

  const FoulHandComponent = useMemo(() => {
    return <FoulHand ref={foulHandRef} foulPoint={foulPoint} play={play} />
  }, [])

  const BadgeComponent = useMemo(() => {
    const { title, style } = badgeData || {}
    return (
      !!title && (
        <CustomFastText style={[styles.Badge, style]} numberOfLines={1}>
          {title}
        </CustomFastText>
      )
    )
  }, [badgeData])

  return (
    <>
      {FoulHandComponent}
      <Animated.View style={[style, styles.Container]} pointerEvents={'none'}>
        {isSittingOut ? <CustomImage source={images.image_sitting_out} style={styles.Icon} pointerEvents={'none'} /> : null}
        {isDisconnected ? <CustomImage source={images.image_disconnected} style={styles.Icon} pointerEvents={'none'} /> : null}
        {BadgeComponent}
      </Animated.View>
    </>
  )
})
