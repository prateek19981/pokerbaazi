import React, { useState } from 'react'
import { InteractionManager, Text, TouchableOpacity, View } from 'react-native'

import { LobbyHomeItemProps } from './lobby-home-item.props'
import { styles } from './lobby-home-item.styles'
import TopArrow from '../../assets/top-arrow.svg'
import { AppHaptics, deeplinkNavigate, Device } from '@utils'
import { MainCard } from '../../../../screens/lobby-home/components'
import BottomArrow from '../../assets/bottom-arrow.svg'
import CashierIcon from '../../assets/cashier-icon.svg'
import { useStores } from '@models'

const screenId = 'LobbyHomeTutorial'
const getMainCardInfo = () => {
  let showStats = false
  let showImage = false

  if (Device.screenHeight >= 678 + 60) {
    showStats = true
    showImage = true
  } else if (Device.screenHeight >= 596 + 40) {
    showImage = true
  } else if (Device.screenHeight >= 476 + 50) {
    showStats = true
  }

  return {
    showStats,
    showImage,
  }
}

export const LobbyHomeItem: React.FunctionComponent<LobbyHomeItemProps> = (props) => {
  const { appNavRef } = props
  const store = useStores()
  const { mainBanners } = store.AppStaticConfigStore
  const { setShowTutorial, setScreenTutorialDone, setCurrentScreen } = store.AuthStore
  const { totalPlayers, totalTournaments } = store.AuthStore
  const [showLobbyHome, setShowLobbyHome] = useState(false)

  const { showStats, showImage } = getMainCardInfo()
  const onCashierPressed = () => {
    setShowLobbyHome(false)
    setScreenTutorialDone('LobbyHome')
    // setCurrentScreen('Cashier')
    appNavRef.current.navigate('Cashier')
  }
  // TODO: NEED TO REMOVE cash-game KEY AFTER BACK END CORRECTION
  const totalPlayersStats = {
    'cash-game': { count: totalPlayers, label: 'Now Playing' },
    'cash-games': { count: totalPlayers, label: 'Now Playing' },
    'tournaments': { count: totalTournaments, label: 'Tournaments Running' },
    'freerolls': { count: totalTournaments, label: 'Tournaments Running' },
  }
  const navigateTo = (data) => {
    setShowLobbyHome(false)
    store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    InteractionManager.runAfterInteractions(() => {
      if (Device.isFree && data?.locked) {
        // showDialog()
      } else if (data?.onTap?.redirectionType) {
        setScreenTutorialDone('LobbyHome')
        deeplinkNavigate(appNavRef, data.onTap, store.AuthStore.isLoggedIn)
      }

    })
  }
  return (
    <TouchableOpacity style={styles.Base} onPress={() => {
      setShowTutorial(false)
      setScreenTutorialDone('LobbyHome')
    }}>
      <View style={styles.TopIndicatorContainer}>
        <View>
          <Text style={styles.ArrowText}>Tap On This Card To</Text>
          <Text style={styles.ArrowText}>Enter Cash Games</Text>
        </View>
        <TopArrow />
      </View>
      <View style={{ 'width': Device.screenWidth * 0.73, alignSelf: 'center', flex: 1 }}>
        <MainCard
          customProps={mainBanners[0]}
          preset={mainBanners[0].type}
          totalPlayersStats={totalPlayersStats[mainBanners[0].type]}
          onViewTapped={navigateTo}
          onSeatTapped={() => {}}
          showEyeButton={true}
          showImage={showImage}
          showStats={showStats}
          toolTip={mainBanners[0].toolTip}
        />
      </View>
      <View style={styles.TopIndicatorContainer}>
        <View>
          <Text style={styles.ArrowText}>Tap On The ‘Cashier’ Icon</Text>
          <Text style={styles.ArrowText}>To Add Or Withdraw</Text>
          <Text style={styles.ArrowText}>An Amount</Text>
        </View>
        <BottomArrow />
        <TouchableOpacity style={{ justifyContent: 'space-evenly' }} onPress={onCashierPressed}>
          <CashierIcon />
          <Text style={styles.CashierText}>Cashier</Text>
        </TouchableOpacity>
      </View>

    </TouchableOpacity>
  )
}
