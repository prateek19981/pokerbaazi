import React, { memo } from 'react'
import { Text, View } from 'react-native'

import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getDurationFromNow, images } from '@utils'

import { makeStyles } from './claimed-detail-row.styles'
import { useTheme } from '@theme'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { DIALOG_STATE } from '@constants'
import { useStores } from '@models'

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

  const { claimDate, coins, commission, hands, targetName, rcb, rcc, tournament, tournamentStartDate } = props

  const renderPopUp = () => {
    return <View style={styles.PopUpContainer}>
      <Text style={styles.TourneyName}>{tournament}</Text>
      <View>
      <Text>{formatDate(tournamentStartDate, DATE_FORMAT.DD_MMM_YYYY)}</Text>
      <Text style={styles.TourneyTime}>{formatDate(tournamentStartDate, DATE_FORMAT.HH)}:{formatDate(tournamentStartDate, DATE_FORMAT.MM)}</Text>
      </View>
    </View>
  }

  const onPress = () => {
    store.ToasterStore.showDialogWithView({
      status: DIALOG_STATE.REQUESTED,
      header: 'accountApi.TournamentPopupHeader',
      buttons: [
        {
          actionText: 'OKAY',
        },
      ],
      renderCustomView: renderPopUp,
    })
  }

  return (
    <View style={styles.Container}>
    <View style={styles.LeftContainer}>
      <Text style={styles.Heading}>{targetName}</Text>
      <Text style={styles.Subheading}>{convertNumberToCommasKLC(coins)} coins + {hands} Hands</Text>
      <Text style={styles.Date}>{formatDate(claimDate, DATE_FORMAT.Do_MMM + ' ' + DATE_FORMAT.YYYY)}</Text>
    </View>
    <View style={styles.RightContainer}>
      {tournament && <View style={styles.Tournament}>
        <Text style={{ ...styles.Commission, ...styles.LeftBorder }}>TOURNAMENT TICKET</Text>
        <CustomTouchableOpacity onPress={onPress}>
        <CustomImage style={styles.InfoIcon} source={images['image_info']} />
        </CustomTouchableOpacity>
      </View>
      }
      { commission && <Text style={{ ...styles.Commission, ...styles.LeftBorder }}>{convertNumberToCommasKLC(commission)} COMMISSION</Text>}
      { rcc && <Text style={{ ...styles.Commission, ...styles.LeftBorder }}>{convertNumberToCommasKLC(rcc)} RCC</Text>}
      { rcb && <Text style={{ ...styles.Commission, ...styles.LeftBorder }}>{convertNumberToCommasKLC(rcb)} RCB</Text>}
    </View>
    </View>
  )
}

export const ClaimedDetailItem: React.FunctionComponent<ClaimedDetailRowProps> = memo(ClaimedDetailRow)
