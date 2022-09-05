import React, { memo } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomImage, CustomText } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getDurationFromNow, images } from '@utils'
import { useTheme } from '@theme'

import ExpiredIcon from './assets/expired-icon.svg'
import UsedIcon from './assets/used-icon.svg'

import { ListItemProps } from './list-item.props'
import { makeStyles } from './list-item.styles'

const ListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { item, tabName } = props
  const navigation = useNavigation()

  return (
    <CardView isTouchable={tabName !== 'past'}
      style={styles.CardContainer}
      onPress={() => {
        navigation.navigate('DrawerMyTicketsDetails', {
          tournamentName: item.name,
          tournamentStartDate: item.startDate,
          tournamentKey: item.tournamentKey,
          tournamentBuyIn: item.buyIn,
        })
      }}>
      <View style={styles.CardContent1}>
        <CustomText style={styles.TicketDate}>{formatDate(item.startDate, DATE_FORMAT.MMM_D_YYYY_h_mm_A)}</CustomText>
        <View style={styles.TicketDescContainer}>
          <View style={styles.TicketDesc}>
            <CustomText style={styles.TicketTournament} numberOfLines={1} ellipsizeMode={'tail'}>{item.name}</CustomText>
            <CustomText style={styles.TicketType}>{item.type}</CustomText>
          </View>
        </View>
        <View style={styles.TicketWorthContainer}>
          <CustomText style={styles.TicketWorth}>Buy in:</CustomText>
          <CustomImage style={styles.TicketIcon}
            source={images['image_buy_in_icon']}
          />
          <CustomText style={styles.TicketValue}>{convertNumberToCommasKLC(item.buyIn, true, false, false)}</CustomText>
        </View>
      </View>
      <View style={[styles.CardContent2, tabName === 'past' ? styles.Content2Icon : null]}>
        {tabName === 'past' ? <>{item.used ? <UsedIcon /> : <ExpiredIcon />}</> : (<>
          <View style={styles.ArrowWrapper}>
            <View
              style={styles.Arrow}
              hitSlop={styles.ArrowPosition}
            />
          </View>
          <View style={styles.TicketRemainingContainer}><CustomText style={styles.TicketRemaining}>{item.tickets && item.tickets.length} available</CustomText></View></>)}
      </View>
      {tabName === 'upcoming' && <View style={styles.TicketStatusContainer}>
        <CustomText style={styles.TicketStatusText}>Expires in {getDurationFromNow(item.expireOn)}</CustomText>
      </View>}
    </CardView>
  )
}

export const ListItem: React.FunctionComponent<ListItemProps> = memo(ListItemComponent)
