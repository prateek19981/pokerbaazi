import React, { useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, Image, InteractionManager, Text, View, ViewStyle } from 'react-native'

import { styles } from './list.styles'
import { ListItem } from '../list-item/list-item'
import { CardView, LoadProgress } from '@components'
import { Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { TicketListProps } from '../list-item/list-item.props'

export interface ListComponentProps {
  ticketsData: Array<TicketListProps>,
  fetchData?: Function
  tabName?: string
}

const ListComponent: React.FunctionComponent<ListComponentProps> = (props) => {
  const { ticketsData, fetchData, tabName } = props
  const [isRefreshing, setRefreshing] = useState(false)

  const onRefresh = async () => {
    try {
      setRefreshing(true)
      await fetchData()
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
      return <ListItem item={item} tabName={tabName}/>
    }, []
  )

  // const onEndReached = () => {
  //   if (totalPages > ticketsData.length) {
  //     transactionSubTypeData.fetchData('Real.setSelectedIndex', 'real', 50)
  //   }
  // }

  return (
    <View style={styles.Container}>
      <FlatList contentContainerStyle={styles.List}
        keyExtractor={(item) => item.name}
        data={ticketsData}
        renderItem={renderListItem}
        onEndReachedThreshold={0.1}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        // onEndReached={onEndReached}
        ListEmptyComponent={renderEmptyListComponent}
      />
    </View>
  )
}

export const List: React.FunctionComponent<ListComponentProps> = ListComponent
