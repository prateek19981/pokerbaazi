import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity } from '@components'
import { images } from '@utils'

import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { styles } from './poker-modal-deal-action.styles'

interface PokerModalDealActionProps {
  ref?: Ref<{ show: any, hide: any }>
  table: PokerTableView
}

export const PokerModalDealAction: React.FunctionComponent<PokerModalDealActionProps> = memo(
  forwardRef((props, ref) => {
    const { table } = props
    const [isVisible, setVisible] = useState(false)

    const show = useRef(() => { setVisible(true) }).current

    const hide = useRef(() => setVisible(false)).current

    const handleDealModal = useCallback(() => {
      table.c.getDealMakingData(true)
    }, [])

    useImperativeHandle(ref, () => ({ show, hide }))

    if (isVisible) {
      return (
        <CustomTouchableOpacity style={styles.Container} onPress={handleDealModal}>
          <CustomImageBackground
            style={styles.ButtonDealGlowImage}
            source={images['image_table_switch_active']}
            fadeDuration={0}
            resizeMode={'contain'}
          >
            <CustomImage
              style={styles.HandShakeIconContainer}
              source={images['image_deal_icon']}
              fadeDuration={0}
              resizeMode={'contain'}
            />
            <CustomText style={styles.DealText}>DEAL</CustomText>
          </CustomImageBackground>
        </CustomTouchableOpacity>
      )
    }

    return null
  })
)
