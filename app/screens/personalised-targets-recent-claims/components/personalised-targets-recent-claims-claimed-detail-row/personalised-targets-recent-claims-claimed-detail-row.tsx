import React, { memo, useCallback, useRef } from 'react'
import { View } from 'react-native'

import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getFormattedDateInUTC, trackEventCleverTap, TRACK_EVENTS } from '@utils'

import { CustomLinearGradient, CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'
import { DIALOG_STATE, RECENT_CLAIMS_MESSAGE_COMBINATIONS, REFUND_MESSAGE_TYPE, REFUND_REASONS_NOTATION } from '@constants'
import { useStores } from '@models'

import { makeStyles } from './personalised-targets-recent-claims-claimed-detail-row.styles'
import { translate } from '@translate'
import { getImage } from '@assets'

export interface PersonalisedTargetClaimedDetailRowProps {
  claimDate: string
  coins: string
  commission?: number
  rcb?: number
  rcc?: number
  tournament?: string
  hands: number
  targetName: string
  tournamentStartDate?: string
  prizeList: Array<any>
}

const labels = {
  rcc: 'RCC',
  rcb: 'RCB',
  commission: 'COMMISSION',
  tournament: 'TOURNAMENT TICKET',
}

const getPrizeString = (type, value) => {
  if (type === 'tournament') {
    return labels[type]
  }
  return `${convertNumberToCommasKLC(value)} ${labels[type]}`
}

const PrizeView = ({ prize, styles, onPress }) => {
  const { type, value, tournamentName, tournamentStartDate, refundType, refundReason } = prize

  const isTournament = type === 'tournament'
  const onPressTournament = useCallback(() => onPress(tournamentStartDate, tournamentName, refundType, refundReason, value), [prize])

  return (
    <CustomTouchableOpacity style={styles.PrizeViewContainer} onPress={onPressTournament} disabled={!isTournament}>
      <CustomText style={styles.PrizeValue}>{getPrizeString(type, value)}</CustomText>
      {isTournament ? <CustomImage style={styles.InfoIcon} source={getImage('image_info')} /> : null}
    </CustomTouchableOpacity>
  )
}

const PersonalisedTargetClaimedDetailRow: React.FunctionComponent<PersonalisedTargetClaimedDetailRowProps> = (props) => {
  const { claimDate, coins, hands, targetName, prizeList } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const gradient = [colors.palette.lighterGrey, colors.palette.offWhite]

  const targetSubheading = []
  if (coins) targetSubheading.push(`${convertNumberToCommasKLC(coins)} coins`)
  if (hands) targetSubheading.push(`${hands} Hands`)

  const RenderPopup = ({ tournamentStartDate, tournament, refundType, refundReason, value }) => (
    <View>
      <View style={styles.PopUpContainer}>
        <CustomText style={styles.TourneyName}>{tournament}</CustomText>
        <View style={styles.DateContainer}>
          <CustomText style={styles.TourneyDate}>{formatDate(tournamentStartDate, DATE_FORMAT.DD_MMM_YYYY)}</CustomText>
          <CustomLinearGradient colors={gradient} style={styles.Gradient} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }}>
            <CustomText style={styles.TourneyTime}>
              {getFormattedDateInUTC(tournamentStartDate, DATE_FORMAT.HH + ':' + DATE_FORMAT.MM, true)}
            </CustomText>
          </CustomLinearGradient>
        </View>
      </View>
      {
        refundType && refundReason
          ? (
            <View style={styles.PrizeHintContainer}>
              <CustomText style={styles.PrizeHintText}>{translate(`personalisedTarget.${RECENT_CLAIMS_MESSAGE_COMBINATIONS[REFUND_REASONS_NOTATION[refundReason]]}`)
                .replace('__TOURNAMENT_1__', tournament)
                .replace('__PRIZE_1__', `₹${value}`)
                .replace('__PRIZE_TYPE_1__', REFUND_MESSAGE_TYPE[refundType])}</CustomText>
            </View>
            ) : null
      }
    </View>

  )

  const onPress = useRef((tournamentStartDate, tournament, refundType, refundReason, value) => {
    trackEventCleverTap(TRACK_EVENTS.TICKET_CLAIMS_CLICKED, store.AuthStore, {
      tournamentName: tournament,
      tournamentStartDate,
      refundType,
      refundReason,
      value
    })

    store.ToasterStore.showDialogWithView({
      status: DIALOG_STATE.TICKET,
      header: 'accountApi.TournamentPopupHeader',
      buttons: [{ actionText: 'OKAY' }],
      renderCustomView: () => <RenderPopup tournamentStartDate={tournamentStartDate} tournament={tournament} refundType={refundType} refundReason={refundReason} value={value} />,
    })
  }).current

  return (
    <View style={styles.Container}>
      <View style={styles.Divider}/>
      <View style={styles.SubContainer}>
        <View style={styles.LeftContainer}>
          <CustomText style={styles.Heading} numberOfLines={1}>{targetName}</CustomText>
          <CustomText style={styles.Subheading}>{targetSubheading.join(' + ')}</CustomText>
          <CustomText style={styles.Date}>{formatDate(claimDate, DATE_FORMAT.Do_MMM + ' ' + DATE_FORMAT.YYYY)}</CustomText>
        </View>
        <View style={styles.RightContainer}>
          {prizeList.map((prize, index) => (
            <PrizeView
              key={`prize-view-${prize.type}-${index}`}
              prize={prize} styles={styles}
              onPress={onPress}
            />
          ))}
        </View>
      </View>
    </View>
  )
}

export const PersonalisedTargetClaimedDetailItem = memo(PersonalisedTargetClaimedDetailRow)
