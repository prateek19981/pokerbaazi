import React, { useCallback, useRef, useState } from 'react'
import { ActivityIndicator, FlatList, Text, View } from 'react-native'

import { LoadProgress } from '@components'
import { colors } from '@theme'
import { styles } from './list.styles'
import { ListComponentProps } from './list-component.props'
import { ListItem } from '../list-item/list-item'

const ITEM_HEIGHT = 99

const ListComponent: React.FunctionComponent<ListComponentProps> = (props) => {
  const { ticketsData, fetchData, tabName, totalRecords, loadMore, filterType } = props
  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const onRefresh = async () => {
    if (isRefreshing || isLoading) return
    try {
      setRefreshing(true)
      await fetchData(tabName, 0, filterType)
    } finally {
      setRefreshing(false)
    }
  }

  const renderEmptyListComponent = () => {
    return (
      <View style={styles.EmptyListComponent}>
        {tabName === 'upcoming' ? (<><Text>You don’t have any tickets yet.</Text>
          <Text>Please check again later.</Text></>) : (<Text style={styles.EmptyStateText}>{filterType === 'used' ? 'Your used tickets will appear here.' : filterType === 'expired' ? 'Your expired tickets will appear here.' : 'Your used or expired tickets will appear here.'}</Text>)}
      </View>
    )
  }

  const renderItemListComponent = ({ item }) => {
    return <ListItem item={item} tabName={tabName} />
  }

  const renderFooterListComponent = () => {
    return (
      isLoading ? <View style={styles.FooterLoader}>
        <ActivityIndicator size="large" color={colors.palette.blue04} />
      </View> : null
    )
  }

  const onEndReached = async () => {
    if (isRefreshing || isLoading) return
    if (totalRecords > ticketsData.length) {
      setIsLoading(true)
      await fetchData(tabName, 1, filterType)
      setIsLoading(false)
    }
  }

  const getItemLayout = useCallback((data, index) => ({
    length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index,
  }), [ITEM_HEIGHT])

  return (
    <View style={styles.Container}>
      <FlatList contentContainerStyle={styles.List}
        keyExtractor={(item) => (tabName === 'past' && String(item.ticketId)) || (tabName === 'upcoming' && String(item.tournamentKey))}
        data={ticketsData}
        renderItem={renderItemListComponent}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.7}
        ListEmptyComponent={renderEmptyListComponent}
        ListFooterComponent={renderFooterListComponent}
        getItemLayout={getItemLayout}
        removeClippedSubviews={true}
      />
    </View>
  )
}

export const List: React.FunctionComponent<ListComponentProps> = ListComponent
