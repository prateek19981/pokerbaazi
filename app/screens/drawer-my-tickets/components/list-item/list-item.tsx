import React, { memo } from 'react'
import { Image, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import moment from 'moment'

import { CardView } from '../../../../components'
import { styles } from './list-item.styles'
import { ListItemProps } from './list-item.props'
import { useStores } from '@models'

import ExpiredIcon from './assets/expired-icon.svg'
import UsedIcon from './assets/used-icon.svg'
import { convertNumberToCommasKLC } from '@utils'
import { getDurationFromNow } from '../../../../utils/date'
const buyInIcon = require('./assets/buy-in-icon.png')

const ListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { item, tabName } = props
  const navigation = useNavigation()

  return (
    <View
      style={styles.Container}
    >
      <CardView isTouchable={tabName !== 'past'} key={item.startDate} style={styles.CardContainer} onPress={() => { navigation.navigate('MyTicketsDetails', { tournamentName: item.name, tournamentStartDate: item.startDate, tournamentKey: item.tournamentKey, tournamentBuyIn: item.buyIn }) }}>
        <View style={styles.CardContent1}>
          <Text style={styles.TicketDate}>{moment(item.startDate).format('MMM D, YYYY | h:mm A')}</Text>
          <View style={styles.TicketDescContainer}>
            <View style={styles.TicketDesc}>
              <Text style={styles.TicketTournament}>{item.name}</Text>
              <Text style={styles.TicketType}>{item.type}</Text>
            </View>
          </View>
          <View style={styles.TicketWorthContainer}>
            <Text style={styles.TicketWorth}>Buy in::</Text>
            <Image style={styles.TicketIcon}
              source={buyInIcon}
            />
            <Text style={styles.TicketValue}>{convertNumberToCommasKLC(item.buyIn, true, false, false)}</Text>
          </View>
        </View>
        <View style={[styles.CardContent2, { justifyContent: tabName === 'past' ? 'center' : 'space-between' }]}>
          {tabName === 'past' ? <View>{item.used ? <UsedIcon/> : <ExpiredIcon/>}</View> : (<><View style={styles.TicketStatusContainer}>
            <Text style={styles.TicketStatusText}>Expires in {getDurationFromNow(item.expireOn)}</Text>
          </View>
          <View style={styles.ArrowWrapper}>
            <View
              style={styles.Arrow}
              hitSlop={styles.ArrowPosition}
            />
          </View>
          <Text style={styles.TicketRemaining}>{item.tickets && item.tickets.length} available</Text></>) }
        </View>
      </CardView>
    </View>
  )
}

export const ListItem = memo(ListItemComponent)
