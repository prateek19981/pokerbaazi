import React, { useCallback, useRef } from 'react'
import { FlatList, Text, View, Alert } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './tables.styles'

import TableNumbericon from '../../assets/icon/table-number-icon.svg'
import { useStores } from '@models'
import { CardView } from '../../../../components'
import { convertNumberToCommasKLC, images } from '@utils'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { IconHighlightActiveTable } from '../../../../components/icon-highlight-active-table/icon-highlight-active-table'
import { translate } from '@translate'

const userIcon = images['image_user']
const gamesChipIcon = images['image_games_chip']
const ITEM_HEIGHT = 59

export interface TablesScreenProps {
  tourneyInfo: any,
  navigation: any
}

const getServerId = serverId => {
  const [first] = serverId.split('.')
  return +first[first.length - 1]
}

export const Tables: React.FunctionComponent<TablesScreenProps> = observer((props: TablesScreenProps) => {
  const store = useStores()
  const { tourneyInfo, navigation } = props
  const HomeTourneysDetails = store.HomeTourneysDetails
  const tableList = HomeTourneysDetails.tableList
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds

  const navigateToTableNavigator = (item?) => {
    navigation.navigate('SwitchTabs', {
      screen: 'PokerTableMain',
      params: {
        openTableIds: [item && {
          id: item.id,
          roomId: item.roomId,
          serverId: item.serverId,
          tourneyId: item.tourneyId,
          gameType: item.gameId,
          lobbyId: item.lobbyId,
          serverUrl: item.serverUrl,
          gameId: item.gameId,
          gameTitle: item.gameId ? translate(`gameVariants.variant-${item.gameId}`).toUpperCase() : ''
        }]
      }
    })
  }

  const onTablePress = useCallback(async item => {
    const tableInfo = await HomeTourneysDetails.observeTable(item.tableId, store.AuthDetails.userNickname)
    const isOpenTable = openTablesRoomIds.includes(tableInfo.roomId)

    if (tableInfo && (store.PokerTables.canJoinTables || isOpenTable)) {
      navigateToTableNavigator(tableInfo)
    } else {
      Alert.alert(
        translate(`commonMessage.maximumTableOpened`),
        translate(`commonMessage.3TablesAllowed`),
        [
          { text: translate(`commonMessage.gotoMyTables`), onPress: () => { navigateToTableNavigator() } },
          { text: translate(`commonMessage.continue`), onPress: () => { } },
        ],
      )
    }
  }, [tourneyInfo.tourneyId])

  const renderItem = useCallback(item => {
    const [skip, tableNumber] = typeof item.tableName === 'string' ? item.tableName.split('#') : [0, 0]
    const minStake = convertNumberToCommasKLC(item.minStake, true, false, true)
    const maxStake = convertNumberToCommasKLC(item.maxStake, true, false, true)
    const isEmptyTable = item.status === 0
    const isOpenTable = openTablesRoomIds.includes(item.tableId)

    return (
      <View style={styles.ItemContainer}>
        <CardView isTouchable={!isEmptyTable}
          style={[styles.ItemContentContainer, { opacity: isEmptyTable ? 0.6 : 1 }]}
          onPress={() => onTablePress(item)}>
          {isOpenTable && <IconHighlightActiveTable icon={'white'} iconDirection='right'/>}
          <View style={styles.FirstItemOfRow}>
            <TableNumbericon style={styles.FirstItemOfRowIcon} />
            <Text style={styles.FirstItemOfRowText}>No. {tableNumber}</Text>
          </View>
          <View style={styles.SecondItemOfRow}>
            <CustomImage source={userIcon} style={styles.SecondItemOfRowIcon} />
            <Text style={styles.TextPrimary}>{item.playerCount}</Text>
          </View>
          <View style={styles.ThirdItemOfRow}>
            <CustomImage source={gamesChipIcon} style={styles.ThirdItemOfRowIcon} />
            <Text style={styles.ThirdItemOfRowText}>
              {minStake}/{maxStake}
            </Text>
          </View>
        </CardView>
      </View>
    )
  }, [])

  const renderHeader = () => {
    return (
      <View>
        <View style={styles.HeaderContainer}>
          <View style={styles.HeaderRowContainer}>
            <View style={styles.HeaderFirstItemOfRow}>
              <Text style={styles.TextCaption}>Table No.</Text>
            </View>

            <View style={styles.HeaderSecondItemOfRow}>
              <Text style={styles.TextCaption}>Players</Text>
            </View>

            <View style={styles.HeaderThirdItemOfRow}>
              <Text style={styles.TextCaption}>Min/Max</Text>
            </View>
          </View>
        </View>
      </View>
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <View style={styles.Container}>
      <FlatList
        data={tableList.slice()}
        getItemLayout={getItemLayout}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => renderItem(item)}
        keyExtractor={item => String(item.tableName)}
        contentContainerStyle={styles.FlatListContentContainer}
        ListEmptyComponent={
          <View style={styles.EmptyList}>
            <Text style={styles.TextCaption}>There are no tables available.</Text>
          </View>
        }
      />
    </View>
  )
})
