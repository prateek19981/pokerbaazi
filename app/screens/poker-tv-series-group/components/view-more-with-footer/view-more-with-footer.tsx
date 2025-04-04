
import { CustomFastText, CustomLinearGradient, CustomTouchableOpacity, CustomView, Icon } from '@components'
import React from 'react'
import { styles } from './view-more-with-footer.styles'
import { palette } from '@theme'
import { translate } from '@translate'

export const ViewMoreWithFooter = (props) => {
  const { showViewMore = true, onViewMore } = props
  const GRADIENT_COLORS = [
    palette.black0F00,
    palette.black0FCC,
    palette.black0F,
    palette.black0F
  ]
  return (
    <CustomView style={styles.Container}>
      {showViewMore && (
        <CustomLinearGradient style={styles.GradientContainer} colors={GRADIENT_COLORS} >
          <CustomTouchableOpacity style={styles.ViewMoreContainer} onPress={onViewMore}>
            <CustomFastText style={styles.ViewMoreText} numberOfLines={1}>
              {translate('pokerTv.viewMore')}
            </CustomFastText>
            <Icon name="ios-arrow-forward" size={16} color={palette.white} style={styles.IconStyle} />
          </CustomTouchableOpacity>
        </CustomLinearGradient>
      )}
    </CustomView>
  )
}