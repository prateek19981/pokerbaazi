import React, { FunctionComponent as Component } from 'react'
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './table-list.styles'
import { useObserver } from 'mobx-react-lite'
import { TableListProps } from './table-list.props'
import { useStores } from '@models'
import { addKLCToNumber } from '@utils'
import { colors, Icon } from '@theme'

const chips = require('./assets/chips.png')

export const TableList: Component<TableListProps> = props => {
  const store = useStores()
  const tableList = store.TourneyStore.MainTourneyDetails.tableList

  const addKLC = (value: number) => {
    const result = value.toString()
    const len = result.length
    if (len > 4) {
      return addKLCToNumber(value)
    }
    return result
  }

  const renderItems = ({ item }) => {
    const [skip, tableNumber] = typeof item.tableName === 'string' ? item.tableName.split('#') : [0, 0]
    return (
      <TouchableOpacity activeOpacity={0.6} style={styles.CardWrapper}>
        <View style={styles.CardContainer}>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableCircle}>
              <Text style={styles.TableDetails}>{tableNumber}</Text>
            </View>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              <Icon name={'player-icon'} color={colors.palette.white} size={10} style={styles.MR5}/>
              <Text style={styles.TableDetails}>{item.playerCount}</Text>
            </View>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              <Image source={chips} style={styles.MR5}/>
              <Text style={styles.TableDetails}>
                {addKLC(item.maxStake)}/{addKLC(item.minStake)}
              </Text>
            </View>
          </View>
          <View style={[styles.TableDetailsContainer, styles.Flex01]}>
            <View style={styles.Arrow}/>
          </View>
        </View>
      </TouchableOpacity>
    )
  }
  const ListHeader = () => {
    return (
      <View style={[styles.HeaderContainer, styles.H30]}>
        <View style={styles.TableDetailsContainer}>
          <Text style={styles.TableDetails}>Table</Text>
        </View>
        <View style={styles.TableDetailsContainer}>
          <Text style={styles.TableDetails}>Players</Text>
        </View>
        <View style={styles.TableDetailsContainer}>
          <Text style={styles.TableDetails}>Min/Max</Text>
        </View>
      </View>
    )
  }

  return useObserver(() => (
    <FlatList
      data={tableList}
      renderItem={renderItems}
      ListHeaderComponent={() => <ListHeader/>}
      keyExtractor={(item, index) => {
        return item.tableId.toString() + index
      }}
      ListEmptyComponent={() => <Text style={styles.EmptyList}>No records available !</Text>}
      initialNumToRender={8}
      style={styles.ListContainer}
    />
  ))
}
