import React, { FunctionComponent, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { FlatList, Text, View } from 'react-native'
import { styles } from './home-zoom-games.styles'
import { CardView, ScreenHeader } from '@components'

interface HomeZoomProps {}
export const HomeZoomGames: FunctionComponent<HomeZoomProps> = observer((props) => {
  const store = useStores()
  const { isLoading, isFailed, fetch, list } = store.HomeZoomGames
  useEffect(() => {
    fetch()
  }, [])

  const renderItem = useRef(({ item }) => (
    <CardView>
      <Text>{item.roomName}</Text>
    </CardView>
  )).current
  const keyExtractor = useRef(item => item.roomName).current
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Zoom Games'} />
      <FlatList data={list} renderItem={renderItem} keyExtractor={keyExtractor} />
    </View>
  )
})
