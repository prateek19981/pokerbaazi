import React, { FunctionComponent as Component } from 'react'
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
// import { observer } from "mobx-react-lite"
// import { useStores } from "../../models"
import { gameTablePrizeListStyles as styles } from './game-table-prize-list.styles'
import { useObserver } from 'mobx-react-lite'

export interface GameTablePrizeListProps {
  prize?: string
  rank?: number
}

/**
 * This is a React functional component, ready to
 *
 * Component description here for TypeScript tips.
 */
export const GameTablePrizeList: Component<GameTablePrizeListProps> = ({
  prize = '10.42L (29.55%)',
  rank = 1,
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
      tableNo: 1,
      prize: prize,
    },
    {
      tableNo: 2,
      prize: prize,
    },
    {
      tableNo: 3,
      prize: prize,
    },
    {
      tableNo: 4,
      prize: prize,
    },
    {
      tableNo: 5,
      prize: prize,
    },
    {
      tableNo: 6,
      prize: prize,
    },
    {
      tableNo: 7,
      prize: prize,
    },
    {
      tableNo: 8,
      prize: prize,
    },
    {
      tableNo: 9,
      prize: prize,
    },
    {
      tableNo: 10,
      prize: prize,
    },
    {
      tableNo: 11,
      prize: prize,
    },
    {
      tableNo: 12,
      prize: prize,
    },
  ]

  const renderItems = () => {
    return listData.map((item, index) => {
      return (
        <View style={styles.CardWrapper} key={index}>
          <View style={styles.CardContainer}>
            <View style={styles.TableDetailsContainer}>
              <Text style={styles.TableDetails}>{item.tableNo}</Text>
            </View>
            <View style={styles.TableDetailsContainer}>
              <Text style={[styles.TableDetails]}>{item.prize}</Text>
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
          <Text style={styles.TableDetails}>Rank</Text>
        </View>
        <View style={styles.TableDetailsContainer}>
          <Text style={styles.TableDetails}>Prize</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.Wrapper}>
        <TouchableOpacity activeOpacity={1}>{renderItems()}</TouchableOpacity>
      </ScrollView>
    </View>
  ))
}
