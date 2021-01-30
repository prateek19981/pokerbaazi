import React, { FunctionComponent as Component, memo } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './table-list.styles'
import { TableListProps } from './table-list.props'
import { convertNumberToCommasKLC, images } from '@utils'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { CustomImage } from '../../../../components/custom-image/custom-image'

const chips = images['image_chips']

const ITEM_HEIGHT = 40

export const TableList: Component<TableListProps> = memo((props) => {
  const { tableList, onTablePress } = props

  const renderItems = ({ item }) => {
    const disableTableOpening = item.playerCount <= 0 || item.status === 0 || item.status === 5
    const [skip, tableNumber] = typeof item.tableName === 'string' ? item.tableName.split('#') : [0, 0]

    return (
      <TouchableOpacity disabled={disableTableOpening} activeOpacity={0.6} style={[styles.CardWrapper, { opacity: disableTableOpening ? 0.5 : 1 }]} onPress={() => onTablePress({ tableId: item.tableId, gameType: 2 })}>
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
              <CustomImage source={chips} style={styles.MR5} />
              <Text style={styles.TableDetails}>
                {convertNumberToCommasKLC(item.maxStake, true, false, true)}/{convertNumberToCommasKLC(item.minStake, true, false, true)}
              </Text>
            </View>
          </View>
          <View style={[styles.TableDetailsContainer, styles.Flex01]}>
            <View style={styles.Arrow} />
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
