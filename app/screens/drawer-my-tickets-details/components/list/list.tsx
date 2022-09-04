import React from 'react'
import { FlatList, View } from 'react-native'

import { CustomText } from '@components'
import { useTheme } from '@theme'

import { ListItem } from '../list-item/list-item'

import { ListComponentProps } from './list-component.props'
import { makeStyles } from './list.styles'

const ListComponent: React.FunctionComponent<ListComponentProps> = (props) => {
  const { ticketsData, tournamentDate, buyIn } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const renderItemListComponent = ({ item }) => {
    return (
      <ListItem item={item} tournamentDate={tournamentDate} buyIn={buyIn}/>
    )
  }

  const renderEmptyListComponent = () => {
    return (
      <View style={styles.EmptyListComponent}>
        <CustomText>No tables match your filter criteria.</CustomText>
      </View>
    )
  }

  const renderHeaderListComponent = () => {
    return (
      <View>
        <CustomText style={styles.HeaderListComponent}>{ticketsData.length > 1 ? `${ticketsData.length} Tickets` : `${ticketsData.length} Ticket`} for this Tournament</CustomText>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <FlatList
        keyExtractor={(item) => String(item.ticketId)}
        data={ticketsData}
        renderItem={renderItemListComponent}
        ListEmptyComponent={renderEmptyListComponent}
        ListHeaderComponent={ticketsData.length ? renderHeaderListComponent : null}
      />
    </View>
  )
}

export const List: React.FunctionComponent<ListComponentProps> = ListComponent
