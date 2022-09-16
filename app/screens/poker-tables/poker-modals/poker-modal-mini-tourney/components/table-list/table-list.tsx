import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, CustomTouchableOpacity, IconHighlightActiveTable } from '@components'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { FlatList, images } from '@utils'

import { TableListProps } from './table-list.props'
import { styles } from './table-list.styles'

const ITEM_HEIGHT = 40

export const TableList: FunctionComponent<TableListProps> = memo((props) => {
  const store = useStores()
  const { tableList, onTablePress } = props
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds
  const table = store.PokerTables.activeTable
  const gameState = table?.c?.gameState || {}

  const renderItems = ({ item }) => {
    const disableTableOpening = item.playerCount <= 0 || item.status === 0 || item.status === 5
    const [, tableNumber] = typeof item.tableName === 'string' ? item.tableName.split('#') : [0, 0]
    const isOpenTable = openTablesRoomIds.includes(item.tableId)
    return (
      <CustomTouchableOpacity
        disabled={disableTableOpening}
        style={disableTableOpening ? styles.DisabledCardWrapper : styles.CardWrapper}
        onPress={() => { onTablePress({ tableId: item.tableId, gameType: 2 }) }}
      >
        {isOpenTable && <IconHighlightActiveTable icon='yellow' iconDirection={'left'}/>}
        <View style={styles.TableDetailsContainer}>
          <View style={styles.TableCircle}>
            <CustomText style={styles.TableDetails}>{tableNumber}</CustomText>
          </View>
        </View>
        <View style={styles.TableDetailsContainer}>
          <View style={styles.TableContentIcon}>
            <Icon name={'player-icon'} color={colors.palette.white} size={10} style={styles.MR5}/>
            <CustomText style={styles.TableDetails}>{item.playerCount}</CustomText>
          </View>
        </View>
        <View style={styles.TableDetailsContainer}>
          <View style={styles.TableContentIcon}>
            <CustomImage source={images['image_chips']} style={styles.MR5} />
            <CustomText style={styles.TableDetails}>
              {store.PokerTables.getFormattedBalance(item.maxStake, gameState?.gameBigBlind, gameState?.isTourney)}/{store.PokerTables.getFormattedBalance(item.minStake, gameState?.gameBigBlind, gameState?.isTourney)}
            </CustomText>
          </View>
        </View>
        <View style={[styles.TableDetailsContainer, styles.Flex01]}>
          <View style={styles.Arrow} />
        </View>

      </CustomTouchableOpacity>
    )
  }
  const ListHeader = () => {
    return (
      <View style={[styles.HeaderContainer, styles.H30]}>
        <CustomText style={[styles.TableDetails, styles.TableHeaderText]}>Table</CustomText>
        <CustomText style={[styles.TableDetails, styles.TableHeaderText]}>Players</CustomText>
        <CustomText style={[styles.TableDetails, styles.TableHeaderText]}>Min/Max</CustomText>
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
      ListEmptyComponent={() => <CustomText style={styles.EmptyList}>No records available !</CustomText>}
      stickyHeaderIndices={[0]}
      initialNumToRender={8}
      style={styles.ListContainer}
      getItemLayout={getItemLayout}
    />
  )
}
)
