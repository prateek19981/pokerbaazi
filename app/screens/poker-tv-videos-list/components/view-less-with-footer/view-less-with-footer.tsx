import { CustomFastText, CustomLinearGradient, CustomTouchableOpacity, CustomView, Icon } from '@components'
import React from 'react'
import { styles } from './view-less-with-footer.styles'
import { palette } from '@theme'
import { translate } from '@translate'

export const ViewLessFooter = (props) => {
  const { isVisible = false, onPress, style = {} } = props
  const GRADIENT_COLORS = [palette.black0F00, palette.black0FCC, palette.black0F]
  if (!isVisible) {
    return null
  }
  return (
    <CustomView style={[styles.Container, style]}>
      <CustomLinearGradient style={styles.GradientContainer} colors={GRADIENT_COLORS}>
        <CustomTouchableOpacity style={styles.ViewMoreContainer} onPress={onPress}>
          <CustomFastText style={styles.ViewMoreText} numberOfLines={1}>
            {translate('pokerTv.viewLess')}
          </CustomFastText>
          <Icon name="ios-arrow-forward" size={16} color={palette.white} style={styles.IconStyle} />
        </CustomTouchableOpacity>
      </CustomLinearGradient>
    </CustomView>
  )
}
