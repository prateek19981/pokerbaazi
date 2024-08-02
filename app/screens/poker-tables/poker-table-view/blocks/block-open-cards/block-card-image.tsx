import { CustomImage } from '@components'
import React, { Ref, forwardRef, memo, useImperativeHandle, useState } from 'react'

export interface BlockCardImageRef {
  setImageSource: (source: CustomImageSourceType) => void
}

interface BlockCardImageProps {
  source: CustomImageSourceType
  style: any
  ref: Ref<BlockCardImageRef>
}

const BlockCardImageComponent = forwardRef((props: BlockCardImageProps, ref: Ref<BlockCardImageRef>) => {
  const { source, style } = props
  const [imageSource, setImageSource] = useState(source)

  useImperativeHandle(ref, () => ({
    setImageSource
  }))

  if (!source) {
    return null
  }

  return <CustomImage source={imageSource} style={style} contentFit='contain'/>
})

export const BlockCardImage = memo(BlockCardImageComponent)
