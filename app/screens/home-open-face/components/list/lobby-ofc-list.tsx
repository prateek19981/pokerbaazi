import * as React from 'react'
import { useState } from 'react'
import { FlatList, View } from 'react-native'
import { LobbyOfcListItem } from '../list-item/lobby-ofc-list-item'
import { styles } from './lobby-ofc-list.styles'
import data from './data/data.json'
import { CustomText } from '@components'

export interface LobbyOfcListProps {
}

export const LobbyOfcList: React.FunctionComponent<LobbyOfcListProps> = () => {
  const [refresh, setRefresh] = useState(false)
  const _renderListItem = ({ item }) => {
    return (
      <LobbyOfcListItem item={item}/>
    )
  }
  const _renderEmptyListComponent = () => {
    return (
      <View style={styles.EmptyListContainer}>
        <CustomText>No tables match your filter criteria.</CustomText>
      </View>
    )
  }
  return (
    <View style={styles.Container}>
      <FlatList
        contentContainerStyle={styles.ContentFlatList}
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
