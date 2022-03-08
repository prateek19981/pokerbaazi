import React, { useCallback, useRef, useState, useEffect } from 'react'
import { Alert, BackHandler } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomImage, CustomImageBackground } from '@components'
import { useStores } from '@models'

import { assets } from '../../../poker-table-view/poker-table-view.assets'

import { styles } from '../../poker-table-main.styles'
import { ZoomModalBuyIn } from '../../../../home-cash-games/components/zoom-modal-buy-in/zoom-modal-buy-in'
import { StackActions, useFocusEffect } from '@react-navigation/native'
import { Logger } from '../../../../../services/logger'

export interface ZoomTableStubProps {
  route: any
}
export const ZoomTableStub: React.FunctionComponent<ZoomTableStubProps> = ({ route }) => {
  const store = useStores()
  const navigation = useNavigation()
  const zoomGameBuyIn = useRef(null)
  const minBuyIn = route?.params?.minBuyIn
  const maxBuyIn = route?.params?.maxBuyIn
  const balance = route?.params?.balance
  const [isTableLoading, setTableLoading] = useState(false)

  useEffect(() => {
    const hardwareBackAction = () => {
      store.PokerTables.setJoinSimilarInProgress(false)
      navigation.navigate('SwitchTabs', {
        screen: 'PokerTableMain',
        params: { openTableIds: null, disableAnimation: true },
      })
      return true
    }

    const backHandler = BackHandler.addEventListener('hardwareBackPress', hardwareBackAction)

    return () => {
      backHandler.remove()
    }
  }, [])

  const handleTableLoading = () => {
    if (isTableLoading) {
      setTableLoading(false)
    }
  }

  const onPressBuyIn = useRef(async (buyInAmount) => {
    setTableLoading(true)
    Logger.addLog(`Sending request for join similar - ${buyInAmount}`)
    const table = await store.PokerTables.joinZoomTable(buyInAmount)
    const popAction = StackActions.pop(1)
    navigation.navigate('SwitchTabs', {
      screen: 'PokerTableMain',
      params: { openTableIds: null, disableAnimation: true },
    })
    if (!table) {
      Alert.alert('Information', 'No similar table found!', [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Lobby',
          style: 'default',
          onPress: () => {
            navigation.navigate('HomeCashGames')
          },
        },
      ])
      store.PokerTables.setJoinSimilarInProgress(false)
    } else {
      store.PokerTables.activeTable.setIsJoiningSimilarTable(true)
      store.PokerTables.setActiveTable(table)
      navigation.navigate(table.id, { disableAnimation: true })
      store.PokerTables.setJoinSimilarInProgress(false)
    }
    setTimeout(() => navigation.dispatch(popAction), 100)
  }).current

  const handleBuyInModal = () => {
    handleTableLoading()
    const popAction = StackActions.pop(1)
    navigation.navigate('SwitchTabs', {
      screen: 'PokerTableMain',
      params: { openTableIds: null, disableAnimation: true },
    })
    store.PokerTables.setJoinSimilarInProgress(false)
    setTimeout(() => navigation.dispatch(popAction), 100)
  }

  useFocusEffect(
    useCallback(() => {
      const activeTable = store.PokerTables.activeTable.c
      zoomGameBuyIn.current &&
        zoomGameBuyIn.current.show({
          smallBlind: activeTable.roomProperties.smallBlind,
          bigBlind: activeTable.roomProperties.bigBlind,
          tableId: 'random',
          minBuyIn,
          maxBuyIn,
          balance,
          gameId: activeTable.roomProperties.miniGameTypeId,
          alreadyJoined: true
        })
    }, []),
  )

  return (
    <>
      <CustomImageBackground
        source={assets.Background[store.PokerTables.pokerTableSettings.currentTheme?.backgroundType || 'classic']}
        style={styles.Container}
      >
        <CustomImage
          style={styles.TableBackground}
          source={assets.Desk[store.PokerTables.pokerTableSettings.currentTheme?.backgroundType || 'classic']}
          fadeDuration={0}
          resizeMode={'contain'}
        />
      </CustomImageBackground>
      <ZoomModalBuyIn ref={zoomGameBuyIn} onPress={onPressBuyIn} handleBuyInModal={handleBuyInModal} isLoading={isTableLoading} />
    </>
  )
}
