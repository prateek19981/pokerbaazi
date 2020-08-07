import React, { FunctionComponent as Component } from 'react'
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
// import { observer } from "mobx-react-lite"
// import { useStores } from "../../models"
import { GameTableTablesListStyles as styles } from './game-table-tables-list.styles'
import { useObserver } from 'mobx-react-lite'
import PlayerIcon from './assets/playerIcon.svg'

export interface GameTableTablesListProps {
  players?: number
  min?: number
  max?: number
  tableNo?: number
}

/**
 * This is a React functional component, ready to
 *
 * Component description here for TypeScript tips.
 */
export const GameTableTablesList: Component<GameTableTablesListProps> = ({
  players = 8,
  min = 5.5,
  max = 35.56,
  tableNo = 1,
  ...props
}) => {
  // Note: if you want your componeobservernt to refresh when data is updated in the store,
  // wrap this component in `` like so:
  // `export const GameTableTablesList = observer(function GameTableTablesList { ... })`

  // Enable this line to retrieve data from the rootStore (or other store)
  // const rootStore = useStores()
  // or
  // const { otherStore, userStore } = useStores()

  let listData

  listData = [
    {
      tableNo: tableNo,
      players: players,
      min: min,
      max: max,
    },
    {
      tableNo: tableNo,
      players: players,
      min: min,
      max: max,
    },
    {
      tableNo: tableNo,
      players: players,
      min: min,
      max: max,
    },
    {
      tableNo: tableNo,
      players: players,
      min: min,
      max: max,
    },
    {
      tableNo: tableNo,
      players: players,
      min: min,
      max: max,
    },
    {
      tableNo: tableNo,
      players: players,
      min: min,
      max: max,
    },
    {
      tableNo: tableNo,
      players: players,
      min: min,
      max: max,
    },
    {
      tableNo: tableNo,
      players: players,
      min: min,
      max: max,
    },
    {
      tableNo: tableNo,
      players: players,
      min: min,
      max: max,
    },
    {
      tableNo: tableNo,
      players: players,
      min: min,
      max: max,
    },
    {
      tableNo: tableNo,
      players: players,
      min: min,
      max: max,
    },
    {
      tableNo: tableNo,
      players: players,
      min: min,
      max: max,
    },
  ]

  const renderItems = () => {
    return listData.map((item, index) => {
      return (
        <View style={styles.CardWrapper} key={index}>
          <View style={styles.CardContainer}>
            <View style={styles.TableDetailsContainer}>
              <View style={styles.TableCircle}>
                <Text style={styles.TableDetails}>{item.tableNo}</Text>
              </View>
            </View>
            <View style={styles.TableDetailsContainer}>
              <View style={styles.TableContentIcon}>
                <PlayerIcon style={{ marginRight: 5 }} />
                <Text style={[styles.TableDetails]}>{item.players}</Text>
              </View>
            </View>
            <View style={styles.TableDetailsContainer}>
              <View style={styles.TableContentIcon}>
                <Image source={require('./assets/Chips.png')} style={{ marginRight: 5 }} />
                <Text style={styles.TableDetails}>
                  {item.min}K/{item.max}K
                </Text>
              </View>
            </View>
            <View style={[styles.TableDetailsContainer, { flex: 0.1 }]}>
              <View
                style={styles.Arrow}
                onStartShouldSetResponder={() => {
                  return true
                }}
              />
            </View>
          </View>
        </View>
      )
    })
  }

  return useObserver(() => (
    <View style={styles.MainContainer}>
      <View style={[styles.HeaderContainer, { height: 30 }]}>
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
      <ScrollView contentContainerStyle={styles.Wrapper} >
        <TouchableOpacity activeOpacity={1}>{renderItems()}</TouchableOpacity>
      </ScrollView>
    </View>
  ))
}
