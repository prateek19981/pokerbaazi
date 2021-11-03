import React, { FunctionComponent, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './home-zoom-games.styles'
import { CardView, ScreenHeader } from '@components'
import { useNavigation } from '@react-navigation/native'

interface HomeZoomProps {}
export const HomeZoomGames: FunctionComponent<HomeZoomProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()
  const { isLoading, isFailed, fetch, list, joinZoomLobby, openBuyInModal, setBuyInModal, leaveZoomLobby, joinZoomGameRequest, zoomTableData, zoomLobbyName } = store.HomeZoomGames
  useEffect(() => {
    fetch()
  }, [])
  useEffect(() => {
    if (Object.keys(zoomTableData).length > 0) {
      console.log('this working')
      navigation.navigate('SwitchTabs', {
        screen: 'PokerTableMain',
        params: {
          openTableIds: [{
            roomName: zoomTableData.tableName,
            serverAddress: zoomTableData.serverAddress
          }],
          disableAnimation: true,
        }
      })
    }
  }, [zoomTableData])
  console.log(zoomTableData, '===')
  const renderItem = useRef(({ item }) => (
    <CardView>
      <TouchableOpacity onPress={() => joinZoomLobby(item.roomName)}>
        <Text>{item.roomName}</Text>
      </TouchableOpacity>
    </CardView>
  )).current
  const keyExtractor = useRef((item) => item.roomName).current
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Zoom Games'} />
      <FlatList data={list} renderItem={renderItem} keyExtractor={keyExtractor} />
      {openBuyInModal && <TouchableOpacity onPress={() => joinZoomGameRequest(40)}><Text>Buyin</Text></TouchableOpacity>}
    </View>
  )
})
