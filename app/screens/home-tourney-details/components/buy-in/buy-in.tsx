import React, { useMemo, useRef, useState } from 'react'

import { CustomImage, CustomPressable, CustomText, CustomTouchableOpacity, ReactNativeModal } from '@components'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { translate } from '@translate'
import { useTheme } from '@theme'

import { makeStyles, ARROW_SIZE, TOOLTIP_WIDTH } from '../details/details.styles'
import { observer } from 'mobx-react-lite'
import { View, ViewStyle } from 'react-native'
import { getImage } from '@assets'

export interface BuyInProps {
  tourneyDetails: any
}

const TOOLTIP_ADJ = Device.isAndroid ? -40 : -14

export const BuyIn: React.FunctionComponent<BuyInProps> = observer((props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails } = props
  const {
    buyInDetails = [],
    buyIn,
    isEntryTicket
  } = tourneyDetails || {}

  const [isBuyInToolTipVisible, setBuyInToolTipVisible] = useState(false)
  const [buyInToolTipPosition, setBuyInToolTipPosition] = useState({ top: 0, left: 0 })
  const buyInContainerRef = useRef(null)

  const toolTipHeight = useMemo(() => (buyInDetails?.length * 24) + 40, [buyInDetails?.length])

  const showBuyInToolTip = useRef(() => {
    buyInContainerRef.current?.measure((_x: number, _y: number, _width: number, height: number, _pageX: number, pageY: number) => {
      setBuyInToolTipPosition({
        top: pageY + TOOLTIP_ADJ + height,
        left: 40
      })
      setBuyInToolTipVisible(true)
    })
  }).current

  const hideBuyInToolTip = useRef(() => {
    setBuyInToolTipVisible(false)
  }).current

  const tooltipContentStyle = useMemo(() => ({
    height: toolTipHeight,
    width: TOOLTIP_WIDTH,
    left: -20
  } as ViewStyle), [toolTipHeight])

  const BuyInBreakup = () => isBuyInToolTipVisible
    ? (
      <ReactNativeModal isVisible={true} onBackdropPress={hideBuyInToolTip} animationOutTiming={0} animationInTiming={300} animationIn={'fadeIn'} backdropColor={colors.palette.transparent} useNativeDriver={true}>
        <CustomPressable
          animated={false}
          useRn={false}
          style={[
            styles.ToolTipContainer,
            {
              top: buyInToolTipPosition.top - (ARROW_SIZE / 2),
              left: buyInToolTipPosition.left - ARROW_SIZE
            }
          ]} onPress={hideBuyInToolTip}>
          <View style={styles.ToolTipArrow} />
          <View style={[styles.ToolTipContentContainer, tooltipContentStyle]}>
            <View style={styles.ToolTipContent}>
              {buyInDetails.map(({ value, type }, index: number) => {
                const valueKLC = index === 4 ? `${value}%` : `₹${convertNumberToCommasKLC(Number(value), true, false, true)}`
                return (
                  <View style={styles.RowContainerSpaced} key={type}>
                    <CustomText style={styles.ToolTipTextType}>{type}</CustomText>
                    <CustomText style={styles.ToolTipTextValue}>{valueKLC}</CustomText>
                  </View>
                ) })}
            </View>
          </View>
        </CustomPressable>
      </ReactNativeModal>
    )
    : null

  return (
    <>
      <CustomTouchableOpacity
        ref={buyInContainerRef}
        testID='games-lobby-tournaments-buy-in'
        style={styles.BuyinContainer}
        onPress={showBuyInToolTip}
        disabled={isEntryTicket}
      >
        <View style={styles.RowContainerCentered}>
          <CustomImage source={isEntryTicket ? images.image_ticket_icon : images.image_games_tournament_entry} style={styles.IconStyle} />
          <CustomText style={isEntryTicket ? styles.TextTicketHeadline : styles.TextHeadline}>
            {
              isEntryTicket
                ? `(${translate('tourney.ticket')})`
                : convertNumberToCommasKLC(Number(buyIn), true, false, true)
            }
          </CustomText>
        </View>
        <View style={[styles.RowContainerCentered, styles.MainContainerLabel]}>
          <CustomText style={[styles.TextMinion, styles.TextMinionMainLabel]}>{translate('tourney.buyIn')}</CustomText>
          {!isEntryTicket ? <CustomImage style={styles.InfoIcon} source={getImage('image_info')} /> : null}
        </View>
      </CustomTouchableOpacity>
      <BuyInBreakup />
    </>
  )
})
