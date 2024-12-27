import React, { memo, useMemo } from 'react'
import { CustomImage, CustomPressable } from '@components'
import { Device } from '@utils'
import { styles } from './m-site-section-image.styles'

export interface MSiteSectionImageProps {
  section: any
  navigateTo: FunctionType
}

const MSiteSectionImageComponent = (props: MSiteSectionImageProps) => {
  const { section, navigateTo } = props

  const PROMO_IMAGE_WIDTH = Math.min(Device.screenWidth - (section.body?.bodyImage?.removeHorizontalSpace ? 0 : 32), 400)

  const promoImageSizeStyle = useMemo(() => ({
    width: PROMO_IMAGE_WIDTH,
    height: PROMO_IMAGE_WIDTH * (section.body?.bodyImage?.imageRatio || 1.8)
  }), [section.body?.bodyImage?.imageRatio])

  if (section.body?.bodyImage) {
    const { bodyImage } = section.body

    return (
      <CustomPressable disabled={!section.sectionRedirection} onPress={() => navigateTo(section.sectionRedirection)}>
        <CustomImage source={{ uri: bodyImage.imageUri || '' }} style={[styles.PromoImage, bodyImage?.imageStyle, promoImageSizeStyle]} />
      </CustomPressable>
    )
  }
  return null
}

export const MSiteSectionImage = memo(MSiteSectionImageComponent)
