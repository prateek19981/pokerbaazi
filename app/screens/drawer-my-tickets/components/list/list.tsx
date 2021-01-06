import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, FlatList, Image, InteractionManager, Text, View } from 'react-native'

import { styles } from './list.styles'
import { ListItem } from '../list-item/list-item'
import { TicketListProps } from '../list-item/list-item.props'
import { LoadProgress } from '@components'

export interface ListComponentProps {
  ticketsData: Array<TicketListProps>
  fetchData?: Function
  tabName?: string
  totalRecords?: number
}

const ListComponent: React.FunctionComponent<ListComponentProps> = (props) => {
  const { ticketsData, fetchData, tabName, totalRecords } = props
  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const ref = useRef({ offset: 0, limit: 10 }).current

  const onRefresh = async () => {
    try {
      ref.offset = 0
      ref.limit = 10
      setRefreshing(true)
      await fetchData(tabName)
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

  const renderItemListComponent = ({ item }) => {
    return <ListItem item={item} tabName={tabName} />
  }

  const renderFooterListComponent = () => {
    return (
      isLoading ? <View style={styles.FooterLoader}>
        <ActivityIndicator size="large" />
      </View> : null
    )
  }

  const onEndReached = useRef(async () => {
    if (totalRecords > ticketsData.length) {
      ref.offset = ref.offset + 10
      ref.limit = ref.limit + 10

      setIsLoading(true)
      await fetchData(tabName, ref.offset, ref.limit)
      setIsLoading(false)
    }
  }).current

  return (
    <View style={styles.Container}>
      <FlatList contentContainerStyle={styles.List}
        keyExtractor={(item) => (tabName === 'past' && String(item.ticketId)) || (tabName === 'upcoming' && String(item.typeId))}
        data={ticketsData}
        renderItem={renderItemListComponent}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.7}
        ListEmptyComponent={renderEmptyListComponent}
        ListFooterComponent={renderFooterListComponent}
      />
    </View>
  )
}

export const List: React.FunctionComponent<ListComponentProps> = ListComponent
