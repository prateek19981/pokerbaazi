import React, { memo } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import moment from 'moment'

import { CardView } from '@components'
import { styles } from './list-item.styles'
import { ListItemProps } from './list-item.props'
import ExpiredIcon from './assets/expired-icon.svg'
import UsedIcon from './assets/used-icon.svg'
import { convertNumberToCommasKLC, getDurationFromNow, images } from '@utils'
import { CustomImage } from '../../../../components/custom-image/custom-image'

const buyInIcon = images['image_buy_in_icon']

const ListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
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
        <Text style={styles.TicketDate}>{moment(item.startDate).format('MMM D, YYYY | h:mm A')}</Text>
        <View style={styles.TicketDescContainer}>
          <View style={styles.TicketDesc}>
            <Text style={styles.TicketTournament} numberOfLines={1} ellipsizeMode={'tail'}>{item.name}</Text>
            <Text style={styles.TicketType}>{item.type}</Text>
          </View>
        </View>
        <View style={styles.TicketWorthContainer}>
          <Text style={styles.TicketWorth}>Buy in:</Text>
          <CustomImage style={styles.TicketIcon}
            source={buyInIcon}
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
