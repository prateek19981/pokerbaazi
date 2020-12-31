import * as React from 'react'
import { useEffect, useMemo, useState } from 'react'
import { FlatList, SectionList, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { styles } from './list.styles'

import { observer } from 'mobx-react-lite'
import { colors, fonts, Icon } from '@theme'
import { ListItemProps } from '../list-item/list-item.props'
import { ListItem } from '../list-item/list-item'

export interface ListComponentProps {
  ticketsData: Array<ListItemProps>
  tournamentDate: string
  buyIn: string
  fetchData: () => {}
}

const ListComponent: React.FunctionComponent<ListComponentProps> = (props) => {
  const [refresh, setRefresh] = useState(false)
  const navigation = useNavigation()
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
