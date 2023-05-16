import React, { forwardRef, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View, ViewStyle } from 'react-native'

import { CustomPressable, CustomText, ReactNativeModal } from '@components'
import { ARROW_SIZE, styles } from './cash-game-list-item-feature-tooltip.styles'
import { translate } from '@translate'
import { Device } from '@baazi-games/rn-utils-device'
import { colors } from '@theme'

export interface CashGameListItemFeatureTooltipRef {
  hide?: () => void,
  setTooltipData?: (FEATURE_TOOL_TIP) => void
}

export interface CashGameListItemFeatureTooltipProps {

}

const getTranslation = (key = '') => {
  return translate(key) || key
}

export interface FEATURE_TOOL_TIP {
  visible: boolean
  header: string
  description: string
  descriptionLong: string
  showMore: boolean
  translate: boolean
  showMoreText: string
  height: number
  width: number
  left: number
  top: number
}

export const FeatureToolTipDefaultData = {
  visible: false,
  header: '',
  description: '',
  descriptionLong: '',
  showMore: false,
  translate: false,
  showMoreText: '',
  height: 0,
  width: 0,
  left: 0,
  top: 0
} as FEATURE_TOOL_TIP

export const CashGameListItemFeatureTooltip = forwardRef((props: CashGameListItemFeatureTooltipProps, ref: Ref<CashGameListItemFeatureTooltipRef>) => {

  const [featureTooltipData, setFeatureTooltipData] = useState(FeatureToolTipDefaultData)

  const tooltipPositionStyle = useMemo(() => {
    return {
      top: featureTooltipData.top - (ARROW_SIZE / 2),
      left: featureTooltipData.left - ARROW_SIZE,
    } as ViewStyle
  }, [featureTooltipData])

  const tooltipContentStyle = useMemo(() => {
    let left = 0
    if (featureTooltipData.left + featureTooltipData.width > Device.screenWidth) {
      left = -(Device.screenWidth - featureTooltipData.width) + 10
    }
    return {
      height: featureTooltipData.height,
      width: featureTooltipData.width,
      left
    } as ViewStyle
  }, [featureTooltipData])

  const hide = useRef(() => {
    setFeatureTooltipData(FeatureToolTipDefaultData)
  }).current

  const setTooltipData = useRef((data: FEATURE_TOOL_TIP) => {
    setFeatureTooltipData(data)
  }).current

  useImperativeHandle(ref, () => ({ hide, setTooltipData }))

  if (!featureTooltipData.visible) {
    return null
  }

  return (
    <ReactNativeModal isVisible={true} onBackdropPress={hide} animationOutTiming={0} animationInTiming={300} animationIn={'fadeIn'} backdropColor={colors.palette.transparent} useNativeDriver={true}>
       <CustomPressable animated={false} useRn={false} style={[styles.ToolTipContainer, tooltipPositionStyle]} onPress={hide}>
        <View style={[styles.ToolTipContentContainer, tooltipContentStyle]}>
          <View style={styles.ToolTipContent}>
            <CustomText style={styles.TooltipText}>
              <CustomText style={styles.TooltipHeadingText}>{`${featureTooltipData.translate ? getTranslation(featureTooltipData.header) : featureTooltipData.header}:`}</CustomText>
              {` ${featureTooltipData.translate ? getTranslation(featureTooltipData.description) : featureTooltipData.description}`}
              {featureTooltipData.showMore && featureTooltipData.showMoreText ? <CustomText onPress={null} style={styles.TooltipHeadingText}>{` ${featureTooltipData.translate ? getTranslation(featureTooltipData.showMoreText) : featureTooltipData.showMoreText}`}</CustomText> : null}
            </CustomText>
          </View>
        </View>
        <View style={styles.ToolTipArrow} />
       </CustomPressable>
    </ReactNativeModal>
  )
})
