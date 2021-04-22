import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { styles } from './block-rit.styles'
import { BlockRitProps, BlockRitRef } from './block-rit.props'
import { Device, images } from '@utils'
import { CustomImage } from '@components'

export const BlockRit: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockRitProps, ref: Ref<BlockRitRef>) => {

    const ritContainerRef = useRef(null)

    const hide = useRef(() => {
      ritContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
    }).current

    const show = useRef(() => {
      ritContainerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <CustomImage
        ref={ritContainerRef}
        style={styles.RitImage}
        source={images['image_rit_background'] }
      />
    )
  })
)
