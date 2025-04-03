import { getImage } from '@assets'
import { DEFAULT_DYNAMIC_DATA, IDynamicLobbyData } from '@baazi-games/connector-services'

import { CustomFastText, CustomImage, CustomPressable, CustomTouchableOpacity, ReactNativeModal } from '@components'
import { COIN_TYPE } from '@constants'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, Device, images } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { JSX, useMemo, useRef, useState } from 'react'
import { TouchableOpacity, View, ViewStyle } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'

import { ARROW_SIZE, makeStyles, TOOLTIP_WIDTH } from '../details/details.styles'

export interface BuyInProps {
  tourneyDetails: TTourneyDetailsV2Type
}

const TOOLTIP_ADJ = Device.isAndroid ? -40 : -14

export const BuyIn: React.FunctionComponent<BuyInProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails } = props

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA

  const { registerCoinTypes = [], totalBuyin = 0, buyInDetails = [] } = dynamicLobbyData
  const isEntryTicket = registerCoinTypes?.length === 1 && registerCoinTypes[0] === COIN_TYPE.TICKET

  const [isBuyInToolTipVisible, setBuyInToolTipVisible] = useState(false)
  const [buyInToolTipPosition, setBuyInToolTipPosition] = useState({ top: 0, left: 0 })
  const buyInContainerRef = useRef<TouchableOpacity>(null)

  const toolTipHeight = useMemo(() => (buyInDetails?.length || 0) * 24 + 40, [buyInDetails?.length])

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

  const tooltipContentStyle = useMemo(
    () =>
      ({
        height: toolTipHeight,
        width: TOOLTIP_WIDTH,
        left: -20
      }) as ViewStyle,
    [toolTipHeight]
  )

  const BuyInBreakup = (): JSX.Element | null =>
    isBuyInToolTipVisible
      ? (
        <ReactNativeModal
          isVisible={true}
          onBackdropPress={hideBuyInToolTip}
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
                top: buyInToolTipPosition.top - ARROW_SIZE / 2,
                left: buyInToolTipPosition.left - ARROW_SIZE
              }
            ]}
            onPress={hideBuyInToolTip}
          >
            <View style={styles.ToolTipArrow} />
            <View style={[styles.ToolTipContentContainer, tooltipContentStyle]}>
              <View style={styles.ToolTipContent}>
                {buyInDetails.map(({ value, type }, index: number) => {
                  const valueKLC = index === 4 ? `${value}%` : `₹${convertNumberToCommasKLC(Number(value), true, false, true)}`
                  return (
                    <View style={styles.RowContainerSpaced} key={type}>
                      <CustomFastText style={styles.ToolTipTextType}>{type}</CustomFastText>
                      <CustomFastText style={styles.ToolTipTextValue}>{valueKLC}</CustomFastText>
                    </View>
                  )
                })}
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
        testID="games-lobby-tournaments-buy-in"
        style={styles.BuyinContainer}
        onPress={showBuyInToolTip}
        disabled={isEntryTicket}
      >
        <View style={styles.RowContainerCentered}>
          <CustomImage source={isEntryTicket ? images.image_ticket_icon : images.image_games_tournament_entry} style={styles.IconStyle} />
          <CustomFastText style={isEntryTicket ? styles.TextTicketHeadline : styles.TextHeadline}>
            {isEntryTicket ? `(${translate('tourney.ticket')})` : convertNumberToCommasKLC(Number(totalBuyin), true, false, true)}
          </CustomFastText>
        </View>
        <View style={[styles.RowContainerCentered, styles.MainContainerLabel]}>
          <CustomFastText style={[styles.TextMinion, styles.TextMinionMainLabel]}>{translate('tourney.buyIn')}</CustomFastText>
          {!isEntryTicket ? <CustomImage style={styles.InfoIcon} source={getImage('image_info')} /> : null}
        </View>
      </CustomTouchableOpacity>
      <BuyInBreakup />
    </>
  )
})
