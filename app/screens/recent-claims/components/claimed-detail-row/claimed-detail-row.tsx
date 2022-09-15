import React, { memo } from 'react'
import { Text, View } from 'react-native'

import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getDurationFromNow, getFormattedDateInUTC, images, TextInput } from '@utils'

import { makeStyles } from './claimed-detail-row.styles'
import { useTheme } from '@theme'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { DIALOG_STATE } from '@constants'
import { useStores } from '@models'
import LinearGradient from 'react-native-linear-gradient'

export interface ClaimedDetailRowProps {
  claimDate: string,
  coins: string,
  commission?: number,
  rcb?: number,
  rcc?: number,
  tournament?: string,
  hands: number,
  targetName: string,
  tournamentStartDate?: string
}

const ClaimedDetailRow: React.FunctionComponent<ClaimedDetailRowProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const gradient = [colors.palette.lighterGrey, colors.palette.offWhite]

  const { claimDate, coins, commission, hands, targetName, rcb, rcc, tournament, tournamentStartDate } = props

  const renderPopUp = () => {
    return <View style={styles.PopUpContainer}>
      <Text style={styles.TourneyName}>{tournament}</Text>
      <View style={styles.DateContainer}>
      <Text style={styles.TourneyDate}>{formatDate(tournamentStartDate, DATE_FORMAT.DD_MMM_YYYY)}</Text>
      <LinearGradient
          colors={gradient}
          style={styles.Gradient}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
        >
          <Text style={styles.TourneyTime}>
          {getFormattedDateInUTC(tournamentStartDate, DATE_FORMAT.HH + ':' + DATE_FORMAT.MM, true)}
          </Text>
        </LinearGradient>
        {/* <Text style={styles.TourneyTime}>{formatDate(tournamentStartDate, DATE_FORMAT.HH)}:{formatDate(tournamentStartDate, DATE_FORMAT.MM)}</Text> */}
      </View>
    </View>
  }

  const onPress = () => {
    store.ToasterStore.showDialogWithView({
      status: DIALOG_STATE.TICKET,
      header: 'accountApi.TournamentPopupHeader',
      buttons: [
        {
          actionText: 'OKAY',
        },
      ],
      renderCustomView: renderPopUp,
    })
  }

  const styling = tournament ? styles.JustifyStart : styles.JustifyCenter

  return (
    <View style={styles.Container}>
    <View style={styles.LeftContainer}>
      <Text style={styles.Heading}>{targetName}</Text>
      <Text style={styles.Subheading}>{convertNumberToCommasKLC(coins)} coins + {hands} Hands</Text>
      <Text style={styles.Date}>{formatDate(claimDate, DATE_FORMAT.Do_MMM + ' ' + DATE_FORMAT.YYYY)}</Text>
    </View>
    <View style={{ ...styles.RightContainer, ...styling }}>
      {tournament && <View style={styles.Tournament}>
        <TextInput style={{ ...styles.Commission, ...styles.LeftBorder }} editable={false} value={'TOURNAMENT TICKET'} placeholderTextColor={'black'} selectionColor={'black'} />
        <CustomTouchableOpacity onPress={onPress}>
        <CustomImage style={styles.InfoIcon} source={images['image_info']} />
        </CustomTouchableOpacity>
      </View>
      }
      { commission && <TextInput style={{ ...styles.Commission, ...styles.LeftBorder }} editable={false} value={`${convertNumberToCommasKLC(commission)} COMMISSION`}/>}
      { rcc && <TextInput style={{ ...styles.Commission, ...styles.LeftBorder }} editable={false} value={`${convertNumberToCommasKLC(rcc)} RCC`}/>}
      { rcb && <TextInput style={{ ...styles.Commission, ...styles.LeftBorder }} editable={false} value={`${convertNumberToCommasKLC(rcb)} RCB`}/>}
    </View>
    </View>
  )
}

export const ClaimedDetailItem: React.FunctionComponent<ClaimedDetailRowProps> = memo(ClaimedDetailRow)
