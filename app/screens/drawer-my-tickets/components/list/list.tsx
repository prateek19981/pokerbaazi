import React, { useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, Image, InteractionManager, Text, View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { styles } from './list.styles'
import { ListItem } from '../list-item/list-item'
import { CardView, LoadProgress } from '@components'
import { Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { TicketListProps } from '../list-item/list-item.props'

export interface ListComponentProps {
  ticketsData: Array<TicketListProps>
}

const ListComponent: React.FunctionComponent<ListComponentProps> = (props) => {
  const { ticketsData } = props
  const navigation = useNavigation()

  const [isRefreshing, setRefreshing] = useState(false)
  const timer = useRef(null)

  const onRefresh = async () => {
    try {
      setRefreshing(true)
    } finally {
      setRefreshing(false)
    }
  }

  const renderEmptyListComponent = () => {
    return (
      <View style={styles.EmptyListComponent}>
        <Text>No tables match your filter criteria.</Text>
      </View>
    )
  }

  const renderListItem = useCallback(
    ({ item, index }) => {
      return <ListItem item={item} index={index}/>
    }, []
  )

  return (
    <View style={styles.Container}>
      <FlatList contentContainerStyle={styles.List}
        keyExtractor={(item, index) => item.tournamentName}
        data={ticketsData}
        renderItem={renderListItem}
        onEndReachedThreshold={0.1}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={renderEmptyListComponent}
      />
    </View>
  )
}

export const List: React.FunctionComponent<ListComponentProps> = observer(ListComponent)
