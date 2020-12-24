import React, { memo } from 'react'
import { Image, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView } from '../../../../components'
import { styles } from './list-item.styles'
import Presets from './list-item.presets'
import { ListItemProps } from './list-item.props'
import { useStores } from '@models'

import ExpiredIcon from './assets/expired-icon.svg'
import UsedIcon from './assets/used-icon.svg'
const buyInIcon = require('./assets/buy-in-icon.png')

const ListItemComponent: React.FunctionComponent<ListItemProps> = (props) => {
  const { item, onPress, index } = props
  const navigation = useNavigation()

  const store = useStores()
  return (
    <View
      style={styles.Container}
    >
      <CardView isTouchable={!item.ticketUsed && !item.ticketExpired} key={item.tournamentDate} style={styles.CardContainer} onPress={() => { navigation.navigate('MyTicketsDetails', { tournamentName: item.tournamentName, ticketdescription: item.ticketDescription, tournamentDate: item.tournamentDate }) }}>
        <View style={styles.CardContent1}>
          <Text style={styles.TicketDate}>{item.tournamentDate}</Text>
          <View style={styles.TicketDescContainer}>
            <View style={styles.TicketDesc}>
              <Text style={styles.TicketTournament}>{item.tournamentName}</Text>
              <Text style={styles.TicketType}>{item.ticketType}</Text>
            </View>
          </View>
          <View style={styles.TicketWorthContainer}>
            <Text style={styles.TicketWorth}>Buy in::</Text>
            <Image style={styles.TicketIcon}
              source={buyInIcon}
            />
            <Text style={styles.TicketValue}>{item.ticketValue}</Text>
          </View>
        </View>
        <View style={[styles.CardContent2, { justifyContent: item.ticketUsed || item.ticketExpired ? 'center' : 'space-between' }]}>
          {item.ticketUsed || item.ticketExpired ? <View>{item.ticketExpired ? <ExpiredIcon/> : <UsedIcon/>}</View> : (<><View style={styles.TicketStatusContainer}>
            <Text style={styles.TicketStatusText}>{item.tournamentExpiry}</Text>
          </View>
          <View style={styles.ArrowWrapper}>
            <View
              style={styles.Arrow}
              hitSlop={styles.ArrowPosition}
            />
          </View>
          <Text style={styles.TicketRemaining}>{item.ticketRemaining}</Text></>) }
        </View>
      </CardView>
    </View>
  )
}

export const ListItem = memo(ListItemComponent)
