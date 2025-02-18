import { getImage } from '@assets'

import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Modals } from '../../poker-table-view/import/use-game-modals'

import { styles } from './poker-modal-deal-action-new.styles'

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
    <CustomTouchableOpacity style={styles.ButtonDeal} onPress={handleDealModal}>
      <CustomImageBackground style={styles.ButtonDealGlowImage} source={getImage('button_light_blue')} contentFit={'contain'}>
        <CustomImage style={styles.HandShakeIconContainer} source={images.image_deal_icon} contentFit={'contain'} />
        <CustomFastText style={styles.DealText}>DEAL</CustomFastText>
      </CustomImageBackground>
    </CustomTouchableOpacity>
  )
}))

PokerModalDealActionNew.displayName = 'PokerModalDealAction'
