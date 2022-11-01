import React, { memo, useRef } from 'react'
import { View } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getFormattedDateInUTC, images, trackEventCleverTap, TRACK_EVENTS } from '@utils'

import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'
import { DIALOG_STATE } from '@constants'
import { useStores } from '@models'

import { makeStyles } from './personalised-targets-recent-claims-claimed-detail-row.styles'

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
  const { type, value, tournamentName, tournamentStartDate } = prize

  const isTournament = type === 'tournament'
  const onPressTournament = useRef(isTournament ? () => onPress(tournamentStartDate, tournamentName) : null).current

  return (
    <CustomTouchableOpacity style={styles.PrizeViewContainer} onPress={onPressTournament} disabled={!isTournament}>
      <CustomText style={styles.PrizeValue}>{getPrizeString(type, value)}</CustomText>
      {isTournament ? <CustomImage style={styles.InfoIcon} source={images.image_info} /> : null}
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

  const RenderPopup = ({ tournamentStartDate, tournament }) => (
    <View style={styles.PopUpContainer}>
      <CustomText style={styles.TourneyName}>{tournament}</CustomText>
      <View style={styles.DateContainer}>
        <CustomText style={styles.TourneyDate}>{formatDate(tournamentStartDate, DATE_FORMAT.DD_MMM_YYYY)}</CustomText>
        <LinearGradient colors={gradient} style={styles.Gradient} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }}>
          <CustomText style={styles.TourneyTime}>
            {getFormattedDateInUTC(tournamentStartDate, DATE_FORMAT.HH + ':' + DATE_FORMAT.MM, true)}
          </CustomText>
        </LinearGradient>
      </View>
    </View>
  )

  const onPress = useRef((tournamentStartDate, tournament) => {
    trackEventCleverTap(TRACK_EVENTS.TICKET_CLAIMS_CLICKED, store.AuthStore, {
      tournamentName: tournament,
      tournamentStartDate,
    })
    store.ToasterStore.showDialogWithView({
      status: DIALOG_STATE.TICKET,
      header: 'accountApi.TournamentPopupHeader',
      buttons: [{ actionText: 'OKAY' }],
      renderCustomView: () => <RenderPopup tournamentStartDate={tournamentStartDate} tournament={tournament} />,
    })
  }).current

  return (
    <View style={styles.Container}>
      <View style={styles.Divider} />
      <View style={styles.SubContainer}>
        <View style={styles.LeftContainer}>
          <CustomText style={styles.Heading} numberOfLines={1}>
            {targetName}
          </CustomText>
          <CustomText style={styles.Subheading}>{targetSubheading.join(' + ')}</CustomText>
          <CustomText style={styles.Date}>{formatDate(claimDate, DATE_FORMAT.Do_MMM + ' ' + DATE_FORMAT.YYYY)}</CustomText>
        </View>
        <View style={styles.RightContainer}>
          {prizeList.map((prize) => (
            <PrizeView key={`prize-view-${prize.type}-${prize.value}`} prize={prize} styles={styles} onPress={onPress} />
          ))}
        </View>
      </View>
    </View>
  )
}

export const PersonalisedTargetClaimedDetailItem = memo(PersonalisedTargetClaimedDetailRow)
