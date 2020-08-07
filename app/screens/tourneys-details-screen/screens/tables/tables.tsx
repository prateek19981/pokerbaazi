import React from 'react'
import { FlatList, Image, Text, View } from 'react-native'

import styles from './tables.styles'

import TableNumbericon from '../../assets/Icon/table-number-icon.svg'

const userIcon = require('../../assets/user.png')
const gamesChipIcon = require('../../assets/games_сhip.png')

export interface TablesScreenProps {
}

export const TablesScreen: React.FunctionComponent<TablesScreenProps> = (() => {
  const DATA = [
    { id: 1, users: 8, max: '40.22K', min: '2.46L' },
    { id: 2, users: 8, max: '40.22K', min: '2.46L' },
    { id: 3, users: 8, max: '40.22K', min: '2.46L' },
    { id: 4, users: 8, max: '40.22K', min: '2.46L' },
    { id: 5, users: 8, max: '40.22K', min: '2.46L' },
    { id: 6, users: 8, max: '40.22K', min: '2.46L' },
    { id: 7, users: 8, max: '40.22K', min: '2.46L' },
    { id: 8, users: 8, max: '40.22K', min: '2.46L' },
    { id: 9, users: 8, max: '40.22K', min: '2.46L' },
    { id: 10, users: 8, max: '40.22K', min: '2.46L' },
    { id: 11, users: 8, max: '40.22K', min: '2.46L' },
    { id: 12, users: 8, max: '40.22K', min: '2.46L' },
    { id: 13, users: 8, max: '40.22K', min: '2.46L' },
    { id: 14, users: 8, max: '40.22K', min: '2.46L' },
  ]

  const renderItem = (item) => {
    return (
      <View style={styles.ItemContainer}>
        <View style={styles.ItemContentContainer}>
          <View style={styles.FirstItemOfRow}>
            <TableNumbericon style={styles.FirstItemOfRowIcon}/>
            <Text style={styles.FirstItemOfRowText}>No.{item.id}</Text>
          </View>
          <View style={styles.SecondItemOfRow}>
            <Image source={userIcon} style={styles.SecondItemOfRowIcon}/>
            <Text style={styles.TextPrimary}>{item.users}</Text>
          </View>
          <View style={styles.ThirdItemOfRow}>
            <Image source={gamesChipIcon} style={styles.ThirdItemOfRowIcon}/>
            <Text style={styles.ThirdItemOfRowText}>
              {item.max}/{item.min}
            </Text>
          </View>
        </View>
      </View>
    )
  }

  const renderHeader = () => {
    return (
      <View>
        <View style={styles.Line}/>
        <View style={styles.HeaderContainer}>
          <View style={styles.HeaderRowContainer}>
            <View style={styles.HeaderFirstItemOfRow}>
              <Text style={styles.TextCaption}>Table No.</Text>
            </View>

            <View style={[styles.HeaderSecondItemOfRow]}>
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
    <View style={styles.MainContainer}>
      <FlatList
        data={DATA}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => renderItem(item)}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.FlatListContentContainer}
      />
    </View>
  )
})
