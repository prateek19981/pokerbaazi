import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity } from '@components'
import { images } from '@utils'

import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { styles } from './poker-modal-deal-action.styles'
import { getImage } from '@assets'

interface PokerModalDealActionProps {
  ref?: Ref<{ show: any, hide: any }>
  table: PokerTableView
}

export const PokerModalDealAction: React.FunctionComponent<PokerModalDealActionProps> = memo(
  forwardRef((props, ref) => {
    const { table } = props
    const [isVisible, setIsVisible] = useState(false)

    const show = useRef(() => {
      setIsVisible(true)
    }).current

    const hide = useRef(() => {
      setIsVisible(false)
    }).current

    const handleDealModal = useCallback(() => {
      table.c.getDealMakingData(true)
    }, [])

    useImperativeHandle(ref, () => ({ show, hide }))

    if (!isVisible) {
      return null
    }

    return (
      <CustomTouchableOpacity style={styles.ButtonDeal} onPress={handleDealModal}>
         <CustomImageBackground
          style={styles.ButtonDealGlowImage}
          source={getImage('button_light_blue')}
          fadeDuration={0}
          resizeMode={'contain'}
         >
           <CustomImage
             style={styles.HandShakeIconContainer}
             source={images['image_deal_icon']}
             resizeMode={'contain'}
           />
           <CustomText style={styles.DealText}>DEAL</CustomText>
         </CustomImageBackground>
      </CustomTouchableOpacity>
    )
  }))
