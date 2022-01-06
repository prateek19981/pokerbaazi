import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { CustomImage } from '@components'
import { images } from '@utils'
import { config } from '@config'

import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { styles } from './poker-modal-deal-action.styles'

interface PokerModalDealActionProps {
  ref?: Ref<{ show: any, hide: any }>
  table: PokerTableView
}

export const PokerModalDealAction: React.FunctionComponent<PokerModalDealActionProps> = memo(
  forwardRef((props, ref) => {
    const { table } = props
    const containerRef = useRef(null)

    const show = useRef(() => {
      containerRef.current.setNativeProps({ display: 'flex' })
    }).current

    const hide = useRef(() => {
      containerRef.current.setNativeProps({ display: 'none' })
    }).current

    const handleDealModal = useCallback(() => {
      table.c.getDealMakingData(true)
    }, [])

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <View ref={containerRef} style={styles.Container}>
        <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} style={styles.ButtonDeal} onPress={handleDealModal}>
          <CustomImage
            style={styles.ButtonDealGlowImage}
            source={images['image_table_switch_active']}
            fadeDuration={0}
            resizeMode={'contain'}
          />
          <CustomImage
            style={styles.HandShakeIconContainer}
            source={images['image_deal_icon']}
            fadeDuration={0}
            resizeMode={'contain'}
          />
          <Text style={styles.DealText}>DEAL</Text>
        </TouchableOpacity>
      </View>
    )
  }))
