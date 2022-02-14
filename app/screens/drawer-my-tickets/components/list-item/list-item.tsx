import React, { memo } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomImage } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getDurationFromNow, images } from '@utils'

import ExpiredIcon from './assets/expired-icon.svg'
import UsedIcon from './assets/used-icon.svg'

import { ListItemProps } from './list-item.props'
import { makeStyles } from './list-item.styles'
import { useTheme } from '@theme'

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
        <Text style={styles.TicketDate}>{formatDate(item.startDate, DATE_FORMAT.MMM_D_YYYY_h_mm_A)}</Text>
        <View style={styles.TicketDescContainer}>
          <View style={styles.TicketDesc}>
            <Text style={styles.TicketTournament} numberOfLines={1} ellipsizeMode={'tail'}>{item.name}</Text>
            <Text style={styles.TicketType}>{item.type}</Text>
          </View>
        </View>
        <View style={styles.TicketWorthContainer}>
          <Text style={styles.TicketWorth}>Buy in:</Text>
          <CustomImage style={styles.TicketIcon}
            source={images['image_buy_in_icon']}
          />
          <Text style={styles.TicketValue}>{convertNumberToCommasKLC(item.buyIn, true, false, false)}</Text>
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
          <View style={styles.TicketRemainingContainer}><Text style={styles.TicketRemaining}>{item.tickets && item.tickets.length} available</Text></View></>)}
      </View>
      {tabName === 'upcoming' && <View style={styles.TicketStatusContainer}>
        <Text style={styles.TicketStatusText}>Expires in {getDurationFromNow(item.expireOn)}</Text>
      </View>}
    </CardView>
  )
}

export const ListItem: React.FunctionComponent<ListItemProps> = memo(ListItemComponent)
