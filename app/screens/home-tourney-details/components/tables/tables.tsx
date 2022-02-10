import React, { useCallback } from 'react'
import { FlatList, Text, View, Alert } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, IconHighlightActiveTable } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { GameVariants, TourneyType } from '@constants'

import TableNumberIcon from '../../assets/icon/table-number-icon.svg'

import { makeStyles } from './tables.styles'
import { useTheme } from '@theme'

const ITEM_HEIGHT = 59

export interface TablesScreenProps {
  tourney: TourneyType,
  navigation: any
}

export const Tables: React.FunctionComponent<TablesScreenProps> = observer((props: TablesScreenProps) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourney, navigation } = props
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
          gameTitle: item.gameId ? GameVariants[item.gameId].toUpperCase() : ''
        }],
        disableAnimation: true
      }
    })
  }

  const onTablePress = useCallback(async item => {
    const tableInfo = await HomeTourneysDetails.observeTable(item.tableId, store.AuthStore.userNickname)
    const isOpenTable = openTablesRoomIds.includes(tableInfo.roomId)

    if (tableInfo && (store.PokerTables.canJoinTables || isOpenTable)) {
      navigateToTableNavigator(tableInfo)
    } else {
      Alert.alert(
        translate('commonMessages.maximumTableOpened'),
        translate('commonMessages.3TablesAllowed'),
        [
          { text: translate('commonMessages.gotoMyTables'), onPress: () => { navigateToTableNavigator() } },
          { text: translate('commonMessages.continue'), onPress: () => { } },
        ],
      )
    }
  }, [tourney.tourneyId])

  const renderItem = useCallback(item => {
    const tableNumber = item.tableName?.split('#')[1] || 0
    const minStake = convertNumberToCommasKLC(item.minStake, true, false, true)
    const maxStake = convertNumberToCommasKLC(item.maxStake, true, false, true)
    const isEmptyTable = item.status === 0
    const isOpenTable = openTablesRoomIds.includes(item.tableId)
    const opacity = isEmptyTable ? 0.4 : 1

    return (
      <View style={styles.ItemContainer}>
        <CardView isTouchable={!isEmptyTable}
          style={[styles.ItemContentContainer, { opacity }]}
          onPress={() => onTablePress(item)}>
          {isOpenTable && <IconHighlightActiveTable icon={'white'} iconDirection='right'/>}
          <View style={styles.FirstItemOfRow}>
            <TableNumberIcon style={styles.FirstItemOfRowIcon} />
            <Text style={styles.FirstItemOfRowText}>No. {tableNumber}</Text>
          </View>
          <View style={styles.SecondItemOfRow}>
            <CustomImage source={images['image_user']} style={styles.SecondItemOfRowIcon} />
            <Text style={styles.TextPrimary}>{item.playerCount}</Text>
          </View>
          <View style={styles.ThirdItemOfRow}>
            <CustomImage source={images['image_games_chip']} style={styles.ThirdItemOfRowIcon} />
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
        data={tableList?.slice() || []}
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
