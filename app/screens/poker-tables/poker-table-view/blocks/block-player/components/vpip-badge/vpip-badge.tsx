import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { styles } from './vpip-badge.styles'
import { CustomFastText, CustomView } from '@components'

export interface VpipBadgeRef {
  show: (value: string) => void
  hide: () => void
  setIsBlackout: (value: boolean) => void
}

export interface VpipBadgeProps {
  ref: Ref<VpipBadgeRef>
}

const InitialVPIPValue = ''

const VpipBadgeComponent = forwardRef((props: VpipBadgeProps, ref: Ref<VpipBadgeRef>) => {

  const [value, setValue] = useState<string>(InitialVPIPValue)
  const [isBlackout, setIsBlackout] = useState<boolean>(false)

  const hide = useRef(() => {
    setValue(InitialVPIPValue)
  }).current

  const show = useRef((value: string) => {
    setValue(value)
  }).current

  useImperativeHandle(ref, () => ({ hide, show, setIsBlackout }))

  if (!value) {
    return null
  }

  return (
    <CustomView style={[styles.VPIPContainer, isBlackout && styles.VPIPContainerBlackout]}>
      <CustomFastText style={[styles.VPIPText, isBlackout && styles.VPIPTextBlackout]}>{value}</CustomFastText>
    </CustomView>
  )
})

export const VpipBadge = memo(VpipBadgeComponent)
