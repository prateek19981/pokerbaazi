import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomTouchableOpacity, IconHighlightActiveTable, Icon, CustomFlashList, CustomFastText } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { images } from '@utils'

import { TableListProps } from './table-list.props'
import { ITEM_HEIGHT, styles } from './table-list.styles'
import { PokerGameUtils } from '../../../../poker-table-main/utils'

const ListHeader = () => (
  <View style={[styles.HeaderContainer, styles.H30]}>
    <CustomFastText style={[styles.TableDetails, styles.TableHeaderText]}>Table</CustomFastText>
    <CustomFastText style={[styles.TableDetails, styles.TableHeaderTextPlayers]}>Players</CustomFastText>
    <CustomFastText style={[styles.TableDetails, styles.TableHeaderTextMinMax]}>Min/Max</CustomFastText>
  </View>
)

export const TableList: FunctionComponent<TableListProps> = memo((props) => {
  const store = useStores()
  const { tableList, onTablePress } = props
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds
  const table = store.PokerTables.activeTable
  const gameState = table?.c?.gameState || {}

  const renderItem = ({ item }) => {
    const disableTableOpening = item.playerCount <= 0 || item.status === 0 || item.status === 5
    const tableNumber = table.newGameEngine ? item.id : typeof item.tableName === 'string' ? item.tableName.split('#')[1] : 0
    const isOpenTable = table.newGameEngine ? openTablesRoomIds.includes(item.roomId) : openTablesRoomIds.includes(item.tableId)

    const isBB = table?.isStackBB
    const minStack = PokerGameUtils.getFormattedGameBalance(item.minStake, gameState?.gameBigBlind, isBB, true).replace('BB', '')
    const maxStack = PokerGameUtils.getFormattedGameBalance(item.maxStake, gameState?.gameBigBlind, isBB, true).replace('BB', '')

    return (
      <CustomTouchableOpacity
        disabled={disableTableOpening}
        style={disableTableOpening ? styles.DisabledCardWrapper : styles.CardWrapper}
        onPress={() => { onTablePress(item.tableId) }}
      >
        {isOpenTable && <IconHighlightActiveTable icon='yellow' iconDirection={'left'}/>}
        <View style={styles.TableDetailsContainer}>
          <View style={styles.TableCircle}>
            <CustomFastText style={styles.TableDetails}>{tableNumber}</CustomFastText>
          </View>
        </View>
        <View style={styles.TableDetailsContainerPlayers}>
          <View style={styles.TableContentIcon}>
            <Icon name={'player-icon'} color={colors.palette.white} size={10} style={styles.MR5}/>
            <CustomFastText style={styles.TableDetails}>{item.playerCount}</CustomFastText>
          </View>
        </View>
        <View style={styles.TableDetailsContainerMinMax}>
          <View style={styles.TableContentIcon}>
            <CustomImage source={images.image_chips} style={styles.MR5} />
            <CustomFastText style={styles.TableDetails}>
              {minStack}
              {isBB ? <CustomFastText style={[styles.TableDetails, styles.AmountBB]}>BB</CustomFastText> : null}
              {`/${maxStack}`}
              {isBB ? <CustomFastText style={[styles.TableDetails, styles.AmountBB]}>BB</CustomFastText> : null}
            </CustomFastText>
          </View>
        </View>
        <View style={[styles.TableDetailsContainer, styles.Flex01]}>
          <View style={styles.Arrow} />
        </View>

      </CustomTouchableOpacity>
    )
  }

  return (
    <>
      <ListHeader />
      <CustomFlashList
        data={tableList}
        renderItem={renderItem}
        estimatedItemSize={ITEM_HEIGHT}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => String(item.tableId)}
        ListEmptyComponent={() => <CustomFastText style={styles.EmptyList}>No records available !</CustomFastText>}
        containerStyle={styles.ListContainer}
        contentContainerStyle={styles.FlashListContentContainer}
      />
    </>
  )
}
)
