import React, { useMemo, useRef, useState } from 'react'

import {
  CustomImage,
  CustomLinearGradient,
  CustomPressable,
  CustomText,
  CustomTouchableOpacity,
  ReactNativeModal
} from '@components'
import { Device, images } from '@utils'
import { translate } from '@translate'
import { useTheme } from '@theme'

import { DEAL_TOOLTIP_HEIGHT, DEAL_TOOLTIP_WIDTH, makeStyles } from './deal-making.styles'
import { observer } from 'mobx-react-lite'
import { ARROW_SIZE } from '../details/details.styles'
import { View, ViewStyle } from 'react-native'
import Animated, { FadeInRight } from 'react-native-reanimated'
import { TOURNEY_LIST_STATUS } from '@constants'

export interface DealMakingProps {
  tourneyDetails: any
}

const TOOLTIP_ADJ = Device.isAndroid ? -40 : -14

export const DealMaking: React.FunctionComponent<DealMakingProps> = observer((props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails } = props
  const {
    dealDone,
    dealMakingContinue,
    isSng,
    dealMakingEnabled,
    status
  } = tourneyDetails || {}

  const isTourneyFinished = status === TOURNEY_LIST_STATUS.FINISHED
  const isVisible = dealMakingEnabled && (!isTourneyFinished || dealDone)

  const [isDealToolTipVisible, setDealToolTipVisible] = useState(false)
  const [dealToolTipPosition, setDealToolTipPosition] = useState({ top: 0, left: 0 })
  const dealContainerRef = useRef(null)

  const showDealToolTip = useRef(() => {
    dealContainerRef.current?.measure((x, y, width, height, pageX, pageY) => {
      setDealToolTipPosition({
        top: pageY + TOOLTIP_ADJ + height,
        left: 40
      })
      setDealToolTipVisible(true)
    })
  }).current

  const hideDealToolTip = useRef(() => {
    setDealToolTipVisible(false)
  }).current

  const dealTooltipContentStyle = useMemo(() => ({
    minHeight: DEAL_TOOLTIP_HEIGHT,
    width: DEAL_TOOLTIP_WIDTH,
    left: -20
  } as ViewStyle), [])

  const DealDetails = () => isDealToolTipVisible
    ? (
      <ReactNativeModal isVisible={true} onBackdropPress={hideDealToolTip} animationOutTiming={0} animationInTiming={300} animationIn={'fadeIn'} backdropColor={colors.palette.transparent} useNativeDriver={true}>
        <CustomPressable
          animated={false}
          useRn={false}
          style={[
            styles.ToolTipContainer,
            {
              top: dealToolTipPosition.top - (ARROW_SIZE / 2),
              left: dealToolTipPosition.left - ARROW_SIZE
            }
          ]} onPress={hideDealToolTip}>
          <View style={styles.ToolTipArrow} />
          <View style={[styles.ToolTipContentContainer, dealTooltipContentStyle]}>
            <View style={styles.ToolTipContent}>
              <CustomText style={styles.DealBadgeTooltipText}>
                {translate(dealMakingContinue ? `${isSng ? 'sitAndGo' : 'tourney'}.dealHigherRank` : `${isSng ? 'sitAndGo' : 'tourney'}.dealAwardedRank`)}
              </CustomText>
            </View>
          </View>
        </CustomPressable>
      </ReactNativeModal>
    )
    : null

  if (!isVisible) {
    return null
  }

  return (
    <Animated.View entering={FadeInRight.springify()}>
      <CustomTouchableOpacity ref={dealContainerRef} onPress={showDealToolTip} style={styles.DealBadgeContainer}>
        <CustomLinearGradient
          colors={[colors.palette.blue01, colors.palette.blueE3, colors.screenBackgroundColorHigh]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.Content}
        >
          <CustomImage source={images.image_deal_icon_lobby} style={styles.DealBadgeImage} />
          <CustomText style={styles.DealBadgeText}>
            {translate(dealDone ? 'tourney.dealDone' : 'tourney.dealApplicable')}
          </CustomText>
        </CustomLinearGradient>
      </CustomTouchableOpacity>
      <DealDetails />
    </Animated.View>
  )
})
