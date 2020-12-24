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
}

const ListComponent: React.FunctionComponent<ListComponentProps> = props => {
  const [refresh, setRefresh] = useState(false)
  const navigation = useNavigation()
  const [loading, setLoading] = useState(true)
  const { ticketsData } = props

  let pullTimer
  const onRefresh = () => {
    setRefresh(true)
    pullTimer = setTimeout(() => {
      setRefresh(false)
    }, 2000)
  }

  useEffect(() => {
    const loadTimer = setTimeout(() => {
      setLoading(false)
    }, 1000)

    return () => {
      clearTimeout(loadTimer)
      clearTimeout(pullTimer)
    }
  }, [])

  const renderListItem = ({ item, index }) => {
    return (
      <ListItem item={item} />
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
        <Text style={styles.HeaderListComponent}>5 Tickets for this Tournament</Text>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <FlatList
        keyExtractor={(item, index) => item.id}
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

export const List: React.FunctionComponent<ListComponentProps> = observer(ListComponent)
