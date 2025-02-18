import { DEFAULT_DYNAMIC_DATA, IDynamicLobbyData, ITourneyDetails } from '@baazi-games/connector-services'

import { CustomFastText, CustomImage, CustomLinearGradient, CustomPressable, CustomTouchableOpacity, ReactNativeModal } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { Device, images } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { JSX, useMemo, useRef, useState } from 'react'
import { TouchableOpacity, View, ViewStyle } from 'react-native'
import Reanimated, { FadeInRight } from 'react-native-reanimated'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { ARROW_SIZE } from '../details/details.styles'

import { DEAL_TOOLTIP_HEIGHT, DEAL_TOOLTIP_WIDTH, makeStyles } from './deal-making.styles'

export interface DealMakingProps {
  tourneyDetails: TTourneyDetailsV2Type
}

const TOOLTIP_ADJ = Device.isAndroid ? -40 : -14

export const DealMaking: React.FunctionComponent<DealMakingProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails } = props

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA
  const { tournamentStatus = 0 } = dynamicLobbyData

  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const { dealDone = false, dealMakingContinue = false, dealMakingEnabled = false } = tournamentDetails

  const isTourneyFinished = tournamentStatus === TOURNEY_LIST_STATUS.FINISHED
  const isVisible = dealMakingEnabled && (!isTourneyFinished || dealDone)

  const [isDealToolTipVisible, setDealToolTipVisible] = useState(false)
  const [dealToolTipPosition, setDealToolTipPosition] = useState({ top: 0, left: 0 })
  const dealContainerRef = useRef<TouchableOpacity>(null)

  const showDealToolTip = useRef(() => {
    dealContainerRef.current?.measure((_x, _y, _width, height, _pageX, pageY) => {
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

  const dealTooltipContentStyle = useMemo(
    () =>
      ({
        minHeight: DEAL_TOOLTIP_HEIGHT,
        width: DEAL_TOOLTIP_WIDTH,
        left: -20
      }) as ViewStyle,
    []
  )

  const DealDetails = (): JSX.Element | null =>
    isDealToolTipVisible
      ? (
        <ReactNativeModal
          isVisible={true}
          onBackdropPress={hideDealToolTip}
          animationOutTiming={0}
          animationInTiming={300}
          animationIn={'fadeIn'}
          backdropColor={colors.palette.transparent}
          useNativeDriver={true}
        >
          <CustomPressable
            animated={false}
            useRn={false}
            style={[
              styles.ToolTipContainer,
              {
                top: dealToolTipPosition.top - ARROW_SIZE / 2,
                left: dealToolTipPosition.left - ARROW_SIZE
              }
            ]}
            onPress={hideDealToolTip}
          >
            <View style={styles.ToolTipArrow} />
            <View style={[styles.ToolTipContentContainer, dealTooltipContentStyle]}>
              <View style={styles.ToolTipContent}>
                <CustomFastText style={styles.DealBadgeTooltipText}>
                  {translate(dealMakingContinue ? 'tourney.dealHigherRank' : 'tourney.dealAwardedRank')}
                </CustomFastText>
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
    <Reanimated.View entering={FadeInRight.springify()}>
      <CustomTouchableOpacity ref={dealContainerRef} onPress={showDealToolTip} style={styles.DealBadgeContainer}>
        <CustomLinearGradient
          colors={[colors.palette.blue01, colors.palette.blueE3, colors.screenBackgroundColorHigh]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.Content}
        >
          <CustomImage source={images.image_deal_icon_lobby} style={styles.DealBadgeImage} />
          <CustomFastText style={styles.DealBadgeText}>
            {translate(dealDone ? 'tourney.dealDone' : 'tourney.dealApplicable')}
          </CustomFastText>
        </CustomLinearGradient>
      </CustomTouchableOpacity>
      <DealDetails />
    </Reanimated.View>
  )
})
