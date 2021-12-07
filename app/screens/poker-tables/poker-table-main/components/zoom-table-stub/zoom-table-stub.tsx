import React, { useCallback, useEffect, useRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomImage, CustomImageBackground } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { config } from '@config'

import { assets } from '../../../poker-table-view/poker-table-view.assets'

import { styles } from '../../poker-table-main.styles'
import { ZoomModalBuyIn } from '../../../../home-zoom-games/components/zoom-modal-buy-in/zoom-modal-buy-in'
import { StackActions, useFocusEffect } from '@react-navigation/native'
export interface ZoomTableStubProps {
  route: any,
}
export const ZoomTableStub: React.FunctionComponent<ZoomTableStubProps> = ({ route }) => {
  const store = useStores()
  const navigation = useNavigation()
  const zoomGameBuyIn = useRef(null)
  const navigateToTable = route?.params?.navigateToTable

  const onPressBuyIn = useRef(async (buyInAmount) => {
    const table = await store.PokerTables.joinZoomTable(buyInAmount)
    console.log(table)
    const popAction = StackActions.pop(1)
    navigation.navigate('SwitchTabs', { screen: 'PokerTableMain', params: { openTableIds: null, disableAnimation: true } })
    navigateToTable(table)
    setTimeout(() => navigation.dispatch(popAction), 100)
    // joinZoomGameRequest(buyInAmount)
  }).current
  const onHideBuyInModal = () => {
    const popAction = StackActions.pop(1)
    navigation.navigate('SwitchTabs', { screen: 'PokerTableMain', params: { openTableIds: null, disableAnimation: true } })
    setTimeout(() => navigation.dispatch(popAction), 100)

    // leaveZoomLobby(zoomLobbyName)
  }

  useFocusEffect(
    useCallback(() => {
      const activeTable = store.PokerTables.activeTable.c
      zoomGameBuyIn.current &&
        zoomGameBuyIn.current.show({
          smallBlind: activeTable.roomProperties.smallBlind,
          bigBlind: activeTable.roomProperties.bigBlind,
          tableId: 'random',
          minBuyIn: activeTable.roomProperties.minBuyIn,
          maxBuyIn: activeTable.roomProperties.maxBuyIn,
        })
    }, []),
  )
  // const onButtonPress = useRef(() => {
  //   navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
  // }).current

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
      {/* <View style={styles.TableContentContainer}> */}
      {/*  <Text style={styles.TableText}>{translate('pokerTable.noTableToShow')}</Text> */}
      {/*  <TouchableOpacity onPress={onButtonPress} style={styles.TableButton} activeOpacity={config.BUTTON_ACTIVE_OPACITY}> */}
      {/*    <Text style={styles.TableButtonText}>{translate('pokerTable.backToLobby')}</Text> */}
      {/*  </TouchableOpacity> */}
      {/* </View> */}
    </CustomImageBackground>
      <ZoomModalBuyIn ref={zoomGameBuyIn} onPress={onPressBuyIn} onHideBuyInModal={onHideBuyInModal} />
    </>
  )
}
