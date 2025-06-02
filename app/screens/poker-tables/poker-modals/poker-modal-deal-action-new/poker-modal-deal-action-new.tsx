import { getImage } from '@assets'

import { AnimationType, CustomImage, CustomPressable } from '@components'
import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Modals } from '../../poker-table-view/import/use-game-modals'

import { styles } from './poker-modal-deal-action-new.styles'
import { ZoomIn } from 'react-native-reanimated'

export interface PokerModalDealActionNewRef {
  show: () => void
  hide: () => void
}

interface PokerModalDealActionNewProps {
  modals: Modals
}

export const PokerModalDealActionNew = memo(forwardRef((props: PokerModalDealActionNewProps, ref: ForwardedRef<PokerModalDealActionNewRef>) => {
  const { modals } = props
  const [isVisible, setIsVisible] = useState(false)

  const show = useRef(() => {
    setIsVisible(true)
  }).current

  const hide = useRef(() => {
    setIsVisible(false)
  }).current

  const handleDealModal = useRef(() => {
    modals.dealNew?.current?.show()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) {
    return null
  }

  return (
    <CustomPressable
      useRn={false}
      animated={true}
      entering={ZoomIn.springify()}
      animationType={AnimationType.OPACITY}
      style={styles.ButtonDeal}
      onPress={handleDealModal}
    >
      <CustomImage style={styles.ButtonDealImage} source={getImage('deal_action_button')} contentFit={'contain'} />
    </CustomPressable>
  )
}))

PokerModalDealActionNew.displayName = 'PokerModalDealAction'
