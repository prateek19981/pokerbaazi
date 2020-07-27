import * as React from "react"
import { Animated, FlatList, Text, View } from 'react-native'
import { LobbyOfcListItem } from "../../components"
import { lobbyOfcListStyles as styles } from "./lobby-ofc-list.styles"
import { useState } from 'react'
import data from './data/data.json'

export interface LobbyOfcListProps {}

export const LobbyOfcList: React.FunctionComponent<LobbyOfcListProps> = () => {
  const [refresh, setRefresh] = useState(false)
  const _renderListItem = ({ item }) => {
    return (
      <Animated.View>
        <LobbyOfcListItem item={item} />
      </Animated.View>
    )
  }
  const _renderEmptyListComponent = () => {
    return (
      <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        <Text>No tables match your filter criteria.</Text>
      </View>
    )
  }
  return (
    <View style={styles.Wrapper}>
      <FlatList
        contentContainerStyle={{ paddingVertical: 6 }}
        data={data}
        bounces={true}
        overScrollMode={'always'}
        renderItem={_renderListItem}
        keyExtractor={(item) => item.id}
        refreshing={refresh}
        onRefresh={() => {
          setRefresh(true)
          setTimeout(() => setRefresh(false), 1000)
        }}
        ListEmptyComponent={_renderEmptyListComponent}
      />
    </View>
  )
}
