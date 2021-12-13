import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { GameList } from '../home-zoom-games/components'
import { ZoomModalBuyIn } from './components/zoom-modal-buy-in/zoom-modal-buy-in'
import { View } from 'react-native'
import { styles } from './home-zoom-games.styles'
import { ScreenHeader } from '@components'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

enum GameId {
  Holdem = 1,
}

interface HomeZoomProps {}
export const HomeZoomGames: FunctionComponent<HomeZoomProps> = observer(() => {
  const store = useStores()
  const zoomGameBuyIn = useRef(null)
  const navigation = useNavigation()
  const {
    isLoading,
    isFailed,
    fetch,
    list,
    joinZoomLobby,
    openBuyInModal,
    setBuyInModal,
    leaveZoomLobby,
    joinZoomGameRequest,
    zoomTableData,
    zoomLobbyData,
    zoomLobbyName,
    setZoomTableData,
    setZoomLobbyData
  } = store.HomeZoomGames
  const [zoomGameItem, setZoomGameItem] = useState(null)
  const [isRefreshing, setRefreshing] = useState(false)
  const [isTableLoading, setTableLoading] = useState(false)

  useEffect(() => {
    fetch()
  }, [])

  useEffect(() => {
    if (Object.keys(zoomTableData).length > 0 && zoomGameItem) {
      setBuyInModal(false)
      zoomGameBuyIn.current && zoomGameBuyIn.current.hide(false)
      // navigation.navigate('SwitchTabs', {
      //   screen: 'PokerTableMain',
      //   params: {
      //     openTableIds: [
      //       {
      //         roomId: zoomTableData.tableName,
      //         serverAddress: zoomTableData.serverAddress,
      //         newGameEngine: true,
      //         gameId: GameId[zoomGameItem.gameVarient],
      //         id: zoomTableData.tableName.replaceAll(' ', '-'),
      //         ...zoomLobbyData
      //       },
      //     ],
      //     disableAnimation: true,
      //   },
      // })
      setTableLoading(false)
    }
  }, [zoomTableData])

  useEffect(() => {
    if (openBuyInModal) {
      zoomGameBuyIn.current && zoomGameBuyIn.current.show(zoomGameItem)
    }
  }, [openBuyInModal])

  useFocusEffect(
    useCallback(() => {
      return () => {
        setZoomTableData({})
        // setZoomLobbyData({})
      }
    }, []),
  )

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    fetch()
    setRefreshing(false)
  }).current

  const keyExtractor = useRef((item, index) => item.roomName + index).current
  const handleItemPress = useRef((item) => {
    zoomGameBuyIn.current.show(item)
    setZoomGameItem(item)
    joinZoomLobby(item.roomName)
  }).current

  const onPressBuyIn = useRef((buyInAmount) => {
    setTableLoading(true)
    joinZoomGameRequest(buyInAmount)
  }).current

  const handleBuyInModal = () => {
    leaveZoomLobby(zoomLobbyName)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Zoom Games'} />
      <GameList
        isLoading={isLoading}
        isRefreshing={isRefreshing}
        isPlaceholderVisible={isLoading}
        list={list}
        onRefresh={onRefresh}
        onItemPress={handleItemPress}
        showEmptyFooter={false}
        keyExtractor={keyExtractor}
      />
      <ZoomModalBuyIn ref={zoomGameBuyIn} onPress={onPressBuyIn} handleBuyInModal={handleBuyInModal} isLoading={isTableLoading} />
    </View>
  )
})
