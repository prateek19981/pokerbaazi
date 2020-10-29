import React, { useCallback, useRef } from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './tables.styles'

import TableNumbericon from '../../assets/icon/table-number-icon.svg'
import { useStores } from '@models'
import { CardView } from '../../../../components'
import { convertNumberToCommasKLC } from '@utils'

const userIcon = require('../../assets/user.png')
const gamesChipIcon = require('../../assets/games-сhip.png')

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

  const onTablePress = useRef(item => {
    const connector = HomeTourneysDetails.getTourneyConnector(
      tourneyInfo.tournamentId,
      getServerId(tourneyInfo.serverId),
      tourneyInfo.serverURL,
    )
    connector.once('observeTable', tableInfo => {
      navigation.navigate('PokerTableMain', { openTableIds: [tableInfo], isFromTourney: true })
    })
    HomeTourneysDetails.observeTable(item.tableId)
  }).current

  const renderItem = useCallback(item => {
    const [skip, tableNumber] = typeof item.tableName === 'string' ? item.tableName.split('#') : [0, 0]
    const minStake = convertNumberToCommasKLC(item.minStake, true, false, true)
    const maxStake = convertNumberToCommasKLC(item.maxStake, true, false, true)
    const isEmptyTable = item.status === 0
    return (
      <View style={styles.ItemContainer}>
        <CardView isTouchable={!isEmptyTable} style={[styles.ItemContentContainer, { opacity: isEmptyTable ? 0.6 : 1 }]} onPress={() => onTablePress(item)}>
          <View style={styles.FirstItemOfRow}>
            <TableNumbericon style={styles.FirstItemOfRowIcon} />
            <Text style={styles.FirstItemOfRowText}>No. {tableNumber}</Text>
          </View>
          <View style={styles.SecondItemOfRow}>
            <Image source={userIcon} style={styles.SecondItemOfRowIcon} />
            <Text style={styles.TextPrimary}>{item.playerCount}</Text>
          </View>
          <View style={styles.ThirdItemOfRow}>
            <Image source={gamesChipIcon} style={styles.ThirdItemOfRowIcon} />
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
        {/* <View style={styles.Line}/> */}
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

  return (
    <View style={styles.Container}>
      <FlatList
        data={tableList.slice()}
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
