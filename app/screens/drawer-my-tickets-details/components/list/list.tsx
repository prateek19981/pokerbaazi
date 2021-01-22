import * as React from 'react'
import { useState } from 'react'
import { FlatList, Text, View } from 'react-native'

import { styles } from './list.styles'
import { ListItemProps } from '../list-item/list-item.props'
import { ListItem } from '../list-item/list-item'

export interface ListComponentProps {
  ticketsData: Array<ListItemProps>
  tournamentDate: string
  buyIn: string
  fetchData: () => {}
}

const ListComponent: React.FunctionComponent<ListComponentProps> = (props) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  // const rootStore = useStores()

  // Pull in navigation via hook
  // const navigation = useNavigation()

  const [refresh, setRefresh] = useState(false)
  const [loading, setLoading] = useState(true)
  const { ticketsData, tournamentDate, buyIn, fetchData } = props

  const onRefresh = async () => {
    setRefresh(true)
    await fetchData()
    setRefresh(false)
  }

  const renderListItem = ({ item, index }) => {
    return (
      <ListItem item={item} tournamentDate={tournamentDate} buyIn={buyIn}/>
    )
  }

  const renderEmptyListComponent = () => {
    return (
      <View style={styles.EmptyListComponent}>
        <Text>No tables match your filter criteria.</Text>
      </View>
    )
  }

  const renderHeaderListComponent = () => {
    return (
      <View>
        <Text style={styles.HeaderListComponent}>{ticketsData.length > 1 ? `${ticketsData.length} Tickets` : `${ticketsData.length} Ticket`} for this Tournament</Text>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <FlatList
        keyExtractor={(item, index) => String(item.ticketId)}
        data={ticketsData}
        renderItem={renderListItem}
        refreshing={refresh}
        onRefresh={onRefresh}
        ListEmptyComponent={renderEmptyListComponent}
        ListHeaderComponent={ticketsData.length ? renderHeaderListComponent : null}
      />
    </View>
  )
}

export const List: React.FunctionComponent<ListComponentProps> = ListComponent
