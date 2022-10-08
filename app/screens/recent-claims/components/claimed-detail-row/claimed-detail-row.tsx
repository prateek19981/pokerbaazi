import React, { memo } from 'react'
import { View } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getFormattedDateInUTC, images } from '@utils'

import { CustomImage, CustomText, CustomTextInput, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'
import { DIALOG_STATE } from '@constants'
import { useStores } from '@models'

import { makeStyles } from './claimed-detail-row.styles'

// FIXME - WHY TEXT-INPUT IS USED IN THIS COMPONENT
export interface ClaimedDetailRowProps {
  claimDate: string,
  coins: string,
  commission?: number,
  rcb?: number,
  rcc?: number,
  tournament?: string,
  hands: number,
  targetName: string,
  tournamentStartDate?: string,
  prizeList: Array<any>
}

const ClaimedDetailRow: React.FunctionComponent<ClaimedDetailRowProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const gradient = [colors.palette.lighterGrey, colors.palette.offWhite]

  const { claimDate, coins, hands, targetName, prizeList } = props
  const coinsSubheading = hands ? (coins ? `${convertNumberToCommasKLC(coins)} coins + ${hands} Hands` : `${hands} Hands`) : `${convertNumberToCommasKLC(coins)} coins`  

  const RenderPopup = ({tournamentStartDate, tournament}) => (
    <View style={styles.PopUpContainer}>
      <CustomText style={styles.TourneyName}>{tournament}</CustomText>
      <View style={styles.DateContainer}>
      <CustomText style={styles.TourneyDate}>{formatDate(tournamentStartDate, DATE_FORMAT.DD_MMM_YYYY)}</CustomText>
      <LinearGradient
          colors={gradient}
          style={styles.Gradient}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
        >
          <CustomText style={styles.TourneyTime}>
          {getFormattedDateInUTC(tournamentStartDate, DATE_FORMAT.HH + ':' + DATE_FORMAT.MM, true)}
          </CustomText>
        </LinearGradient>
      </View>
    </View>
  )

  const onPress = (tournamentStartDate, tournament) => {
    store.ToasterStore.showDialogWithView({
      status: DIALOG_STATE.TICKET,
      header: 'accountApi.TournamentPopupHeader',
      buttons: [
        {
          actionText: 'OKAY',
        },
      ],
      renderCustomView: () => <RenderPopup tournamentStartDate={tournamentStartDate} tournament={tournament} />,
    })
  }

  const getPrizeView = (prize: any) => {
    const {
      commission = 0,
      tournament = "",
      rcb = 0,
      rcc = 0,
      tournamentStartDate = ''
    } = prize

    const onPressTournament = () => onPress(tournamentStartDate, tournament)
    const styling = tournament ? styles.JustifyStart : styles.JustifyCenter

    return(
      <View style={styling}>
        {tournament && <View style={styles.Tournament}>
          <CustomTextInput style={{ ...styles.Commission, ...styles.LeftBorder }} editable={false} value={'TOURNAMENT TICKET'} placeholderTextColor={'black'} selectionColor={'black'} />
          <CustomTouchableOpacity onPress={onPressTournament}>
            <CustomImage style={styles.InfoIcon} source={images['image_info']} />
          </CustomTouchableOpacity>
        </View>
        }
        { commission && <CustomTextInput style={{ ...styles.Commission, ...styles.LeftBorder }} editable={false} value={`${convertNumberToCommasKLC(commission)} COMMISSION`}/>}
        { rcc && <CustomTextInput style={{ ...styles.Commission, ...styles.LeftBorder }} editable={false} value={`${convertNumberToCommasKLC(rcc)} RCC`}/>}
        { rcb && <CustomTextInput style={{ ...styles.Commission, ...styles.LeftBorder }} editable={false} value={`${convertNumberToCommasKLC(rcb)} RCB`}/>}
      </View>
    )
  }


  return (
    <View style={styles.Container}>
      <View style={styles.LeftContainer}>
        <CustomText style={styles.Heading} numberOfLines={1}>{targetName}</CustomText>
        <CustomText style={styles.Subheading}>{coinsSubheading}</CustomText>
        <CustomText style={styles.Date}>{formatDate(claimDate, DATE_FORMAT.Do_MMM + ' ' + DATE_FORMAT.YYYY)}</CustomText>
      </View>
      <View style={{ ...styles.RightContainer}}>
        {
          prizeList.map(prize => getPrizeView(prize))
        }
      </View>
    </View>
  )
}

export const ClaimedDetailItem: React.FunctionComponent<ClaimedDetailRowProps> = memo(ClaimedDetailRow)
