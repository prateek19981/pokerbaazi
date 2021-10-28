import React, { FunctionComponent, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { FlatList, View, Text, TouchableOpacity } from 'react-native'
import { styles } from './home-zoom-games.styles'
import { CardView, ScreenHeader } from '@components'
import { SfsConnector } from '../../services/connector-sfs'
import { Touch } from 'react-powerplug'

interface HomeZoomProps {}
export const HomeZoomGames: FunctionComponent<HomeZoomProps> = observer((props) => {
  const store = useStores()
  const { isLoading, isFailed, fetch, list } = store.HomeZoomGames
  // const sfs8080 = useRef(new SfsConnector(8080))
  const sfs8081 = useRef(null)
  useEffect(() => {
    fetch()
  }, [])
  useEffect(() => {
    if (!sfs8081.current) {
      sfs8081.current = new SfsConnector(8081)
      sfs8081.current.initSFS('user789', 'test123')
    }
  }, [list.length])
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
      <TouchableOpacity onPress={() => {
        sfs8081.current.joinRoomRequest('Freaky Fours 286')
      }}><Text>Freaky Fours</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => {
        sfs8081.current.joinRoomRequest('Rishav Test Table1 181')
      }}><Text>Rishav Test Table1</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => {
        sfs8081.current.joinedRoom['Freaky Fours 286'].reserveSeatRequest(2, false, true)
      }}><Text>ReserveFreaku</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => {
        sfs8081.current.joinedRoom['Rishav Test Table1 181'].reserveSeatRequest(2, false, true)
      }}><Text>ReserveRishav</Text></TouchableOpacity>

    </View>
  )
})
