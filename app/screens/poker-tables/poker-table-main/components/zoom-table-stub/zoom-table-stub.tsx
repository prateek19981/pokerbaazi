import React, { useCallback, useRef, useState } from 'react'
import { Alert } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomImage, CustomImageBackground } from '@components'
import { useStores } from '@models'

import { assets } from '../../../poker-table-view/poker-table-view.assets'

import { styles } from '../../poker-table-main.styles'
import { ZoomModalBuyIn } from '../../../../home-cash-games/components/zoom-modal-buy-in/zoom-modal-buy-in'
import { StackActions, useFocusEffect } from '@react-navigation/native'

export interface ZoomTableStubProps {
  route: any
}
export const ZoomTableStub: React.FunctionComponent<ZoomTableStubProps> = ({ route }) => {
  const store = useStores()
  const navigation = useNavigation()
  const zoomGameBuyIn = useRef(null)
  const blocker = route?.params?.blocker
  const minBuyIn = route?.params?.minBuyIn
  const maxBuyIn = route?.params?.maxBuyIn
  const balance = route?.params?.balance
  const [isTableLoading, setTableLoading] = useState(false)

  const handleTableLoading = () => {
    if (isTableLoading) {
      setTableLoading(false)
    }
  }

  const onPressBuyIn = useRef(async (buyInAmount) => {
    setTableLoading(true)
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
      if (blocker?.current) {
        await blocker.current.show(200, 'Joining a table...', 'cash')
      }
      store.PokerTables.setJoinSimilarInProgress(false)
      store.PokerTables.setActiveTable(table)
      navigation.navigate(table.id, { disableAnimation: true })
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
          gameId: activeTable.roomProperties.miniGameTypeId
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
