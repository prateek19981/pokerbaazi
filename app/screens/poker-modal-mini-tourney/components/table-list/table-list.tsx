import React, { FunctionComponent as Component, memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './table-list.styles'
import { FlatList } from 'react-native-gesture-handler'
import { TableListProps } from './table-list.props'
import { convertNumberToCommasKLC, images } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { IconHighlightActiveTable } from '../../../../components/icon-highlight-active-table/icon-highlight-active-table'
import { useGameState } from '../../../poker-table-main/poker-table-main-state'

const chips = images['image_chips']

const ITEM_HEIGHT = 40

export const TableList: Component<TableListProps> = memo((props) => {
  const store = useStores()
  const { tableList, onTablePress } = props
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds
  const table = store.PokerTables.activeTable
  const gameState = useGameState(table?.roomId)

  const renderItems = ({ item }) => {
    const disableTableOpening = item.playerCount <= 0 || item.status === 0 || item.status === 5
    const [skip, tableNumber] = typeof item.tableName === 'string' ? item.tableName.split('#') : [0, 0]
    const isOpenTable = openTablesRoomIds.includes(item.tableId)
    return (
      <TouchableOpacity
        disabled={disableTableOpening}
        activeOpacity={0.6}
        style={[styles.CardWrapper, { opacity: disableTableOpening ? 0.5 : 1 }]}
        onPress={() => { onTablePress({ tableId: item.tableId, gameType: 2 }) }}
      >
        {isOpenTable && <IconHighlightActiveTable icon='yellow' iconDirection={'left'}/>}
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
            <CustomImage source={chips} style={styles.MR5} />
            <Text style={styles.TableDetails}>
              {store.PokerTables.getFormattedBalance(item.maxStake, gameState.state?.gameBigBlind, gameState.state?.isTourney)}/{store.PokerTables.getFormattedBalance(item.minStake, gameState.state?.gameBigBlind, gameState.state?.isTourney)}
            </Text>
          </View>
        </View>
        <View style={[styles.TableDetailsContainer, styles.Flex01]}>
          <View style={styles.Arrow} />
        </View>

      </TouchableOpacity>
    )
  }
  const ListHeader = () => {
    return (
      <View style={[styles.HeaderContainer, styles.H30]}>
        <Text style={[styles.TableDetails, styles.TableHeaderText]}>Table</Text>
        <Text style={[styles.TableDetails, styles.TableHeaderText]}>Players</Text>
        <Text style={[styles.TableDetails, styles.TableHeaderText]}>Min/Max</Text>
      </View>
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <FlatList
      data={tableList}
      renderItem={renderItems}
      ListHeaderComponent={() => <ListHeader />}
      keyExtractor={item => item.tableId.toString()}
      ListEmptyComponent={() => <Text style={styles.EmptyList}>No records available !</Text>}
      stickyHeaderIndices={[0]}
      initialNumToRender={8}
      style={styles.ListContainer}
      getItemLayout={getItemLayout}
    />
  )
}
)
