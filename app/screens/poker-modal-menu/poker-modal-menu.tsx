import React, { useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { CustomImage, CustomImageRef, IconAvatar, SwipeModal } from '@components'
import { TabActions, useNavigation } from '@react-navigation/native'
import { styles } from './poker-modal-menu.styles'
import { images } from '@utils'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { InteractionManager, ScrollView, Text, TouchableOpacity, View, BackHandler } from 'react-native'
import * as Haptics from 'expo-haptics'
import { colors, Icon } from '@theme'
import { Divider } from 'react-native-elements'
import { GameListType } from '../../models/constants'

const userLevel = images['image_user_level']
const checkboxIcon = images['image_checkbox']

interface PokerModalMenuComponentProps { }

const isOFC = false

const PokerModalMenuComponent: React.FunctionComponent<PokerModalMenuComponentProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()
  const authDetails = store.AuthDetails
  const table = store.PokerTables
  const isMenuOpen = store.PokerTables.showPokerMenu.isVisible

  const [itemsList, setActiveItems] = useState([])
  const gameState = useGameState(table?.activeTable?.roomId)

  const sitOutImageRef = useRef<CustomImageRef>(null)
  const straddleImageRef = useRef<CustomImageRef>(null)
  const ritImageRef = useRef<CustomImageRef>(null)

  const tourneyOptionRef = useRef<Array<{view: TouchableOpacity, image: CustomImageRef}>>([1, 2, 3].map(ele => ({
    view: null,
    image: null,
  }))).current

  const setAutoReBuy = async (value: number, isDoubleReBuy: boolean) => {
    if (isDoubleReBuy) {
      gameState.setState(table.activeTable.roomId, { gameOptionAutoDoubleReBuyChecked: !gameState.state?.gameOptionAutoDoubleReBuyChecked })
    } else {
      gameState.setState(table.activeTable.roomId, { gameOptionAutoReBuyChecked: !gameState.state?.gameOptionAutoReBuyChecked })
    }

    await table.activeTable.c.setAutoRebuy(value, isDoubleReBuy)
  }

  const setAutoAddOn = async (value: number) => {
    gameState.setState(table.activeTable.roomId, { gameOptionAutoAddOnChecked: !gameState.state?.gameOptionAutoAddOnChecked })
    await table.activeTable.c.setAutoAddOn(value)
  }

  const tourneyOptionsListRef = useRef([{
    name: 'Auto Re-buy',
    isActive: gameState.state?.gameOptionAutoReBuyChecked,
    onPress: async () => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
      const isActive = tourneyOptionsListRef[0].isActive
      tourneyOptionsListRef[0].isActive = !isActive
      tourneyOptionRef[0].image.setNativeProps({ style: !isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
      await setAutoReBuy(!isActive ? 1 : 0, false)
    }
  }, {
    name: 'Auto 2x Re-buy',
    isActive: gameState.state?.gameOptionAutoDoubleReBuyChecked,
    onPress: async () => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
      const isActive = tourneyOptionsListRef[1].isActive
      tourneyOptionsListRef[1].isActive = !tourneyOptionsListRef[1].isActive
      tourneyOptionRef[1].image.setNativeProps({ style: !isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
      await setAutoReBuy(!isActive ? 1 : 0, true)
    }
  }, {
    name: 'Auto Add-on',
    isActive: gameState.state?.gameOptionAutoAddOnChecked,
    onPress: async () => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
      const isActive = tourneyOptionsListRef[2].isActive
      tourneyOptionsListRef[2].isActive = !tourneyOptionsListRef[2].isActive
      tourneyOptionRef[2].image.setNativeProps({ style: !isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
      await setAutoAddOn(!isActive ? 1 : 0)
    }
  }]).current

  const updateActiveItems = index => {
    const copyList = [...itemsList]
    copyList[index].isActive = !itemsList[index].isActive
    setActiveItems(copyList)
  }

  const onPressNavigateToScreen = (screen = null, params = {}) => {
    store.PokerTables.setShowPokerMenu(false)
    requestAnimationFrame(() => {
      if (screen && screen === 'goBack') {
        navigation.goBack()
      } else {
        screen && navigation.navigate(screen, params)
      }
    })
  }

  const goBack = () => {
    if (gameState.state?.isTourney) {
      navigation.navigate('HomeTourney')
    } else if (gameState.state?.isPrivateTable) {
      navigation.navigate('HomePrivateGames')
    } else {
      navigation.navigate('HomeCashGames', { gameListType: GameListType.cashGame })
    }
  }

  useEffect(() => (
    navigation.addListener('beforeRemove', (e) => {
      // Prevent default behavior of leaving the screen (if needed)
      e.preventDefault()
      goBack()
    })
  ), [navigation])

  const onGoBackToLobby = useCallback(() => {
    // console.log(Date.now(), 'Navigating to BackToLobby')
    store.PokerTables.setShowPokerMenu(false)
    InteractionManager.runAfterInteractions(() => {
      // console.log(Date.now(), 'Navigating to BackToLobby - calling navigate')
      goBack()
    })
  }, [gameState.state?.isTourney])

  const onThemeSettingsPress = () => {
    store.PokerTables.setShowPokerMenu(false)
    requestAnimationFrame(() => {
      store.PokerTables.setShowThemeSettings(true)
    })
  }

  const leaveSeatHandler = async () => {
    store.PokerTables.setShowPokerMenu(false)
    requestAnimationFrame(async () => {
      await table.activeTable.c.leaveSeat(gameState.state?.userSeatId)
    })
  }

  const onTableSettingsPress = () => {
    store.PokerTables.setShowPokerMenu(false)
    requestAnimationFrame(() => {
      store.PokerTables.setShowTableSettings(true)
    })

  }

  const onTopUpPress = () => {
    store.PokerTables.setShowPokerMenu(false)
    requestAnimationFrame(() => {
      store.PokerTables.setShowTopup(true)
    })
  }

  const reBuy = async () => {
    store.PokerTables.setShowPokerMenu(false)
    await table.activeTable.c.reBuyAvailability(gameState.state?.userSeatId)
  }

  const exitTableHandler = async () => {
    store.PokerTables.activeTable.setExitInProgress(true)
    store.PokerTables.setShowPokerMenu(false)
    if (store.PokerTables.openTables.length === 1) {
      goBack()
      // navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
    }
  }

  const jumpToCashier = TabActions.jumpTo('Cashier')
  const cashierHandler = async () => {
    store.PokerTables.setShowPokerMenu(false)
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
    navigation.dispatch(jumpToCashier)
  }

  useEffect(() => {
    const itemsForCheckboxList = []
    if (gameState.state?.userSeated) {
      if (isOFC) {
        itemsForCheckboxList.push({ name: 'Exit Next Hard', isActive: false }, { name: 'Auto Ready', isActive: false })
      }
      setActiveItems(itemsForCheckboxList)
    }
  }, [isOFC, gameState.state?.userSeated])

  const toggleRit = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
    gameState.setState(table.activeTable.roomId, { gameOptionRitChecked: !gameState.state?.gameOptionRitChecked })
    await table.activeTable.c.setRit(gameState.state?.gameOptionRitChecked)
    ritImageRef.current.setNativeProps({ style: gameState.state?.gameOptionRitChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
  }

  const toggleStraddle = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
    gameState.setState(table.activeTable.roomId, { gameOptionStraddleChecked: !gameState.state?.gameOptionStraddleChecked })
    await table.activeTable.c.setStraddle(gameState.state?.gameOptionStraddleChecked)
    straddleImageRef.current.setNativeProps({ style: gameState.state?.gameOptionStraddleChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage })

  }

  const updateStepAwayData = async (type: number, sitOut: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
    sitOutImageRef.current.setNativeProps({ style: sitOut ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    await table.activeTable.c.userSitOut(sitOut, type)
  }
  useEffect(() => {
    if (gameState.state?.userSeated && gameState.state?.isTourney) {
      if (gameState.state?.gameAutoReBuyAllowed) {
        tourneyOptionRef[0].view && tourneyOptionRef[0].view.setNativeProps({ display: 'flex' })
        tourneyOptionRef[0].image && tourneyOptionRef[0].image.setNativeProps({
          style: gameState.state?.gameOptionAutoReBuyChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage
        })
      } else {
        tourneyOptionRef[0].view && tourneyOptionRef[0].view.setNativeProps({ display: 'none' })
      }

      if (gameState.state?.gameAutoDoubleReBuyAllowed) {
        tourneyOptionRef[1].view && tourneyOptionRef[1].view.setNativeProps({ display: 'flex' })
        tourneyOptionRef[1].image && tourneyOptionRef[1].image.setNativeProps({
          style: gameState.state?.gameOptionAutoDoubleReBuyChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage
        })
      } else {
        tourneyOptionRef[1].view && tourneyOptionRef[1].view.setNativeProps({ display: 'none' })
      }

      if (gameState.state?.gameAutoAddOnAllowed) {
        tourneyOptionRef[2].view && tourneyOptionRef[2].view.setNativeProps({ display: 'flex' })
        tourneyOptionRef[2].image && tourneyOptionRef[2].image.setNativeProps({
          style: gameState.state?.gameOptionAutoAddOnChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage
        })
      } else {
        tourneyOptionRef[2].view && tourneyOptionRef[2].view.setNativeProps({ display: 'none' })
      }
    }
  }, [gameState.state?.userSeated, gameState.state?.isTourney, gameState.state?.gameAutoReBuyAllowed, gameState.state?.gameAutoDoubleReBuyAllowed, gameState.state?.gameAutoAddOnAllowed])

  return (
    <View style={styles.Container}>
      <TouchableOpacity style={styles.UserInfoContainer} activeOpacity={0.6} onPress={() => onPressNavigateToScreen('DrawerMyInfo')}>
        <IconAvatar style={styles.AvatarImage} icon={authDetails.avatarImage} />
        <View style={styles.UserDetails}>
          <Text style={styles.UserNickname}>{authDetails.userNickname}</Text>
          <View style={styles.UserLevel}>
            <CustomImage style={styles.UserLevelIcon} source={userLevel} />
            <Text style={styles.UserLevelText}>{authDetails.userLevel}</Text>
          </View>
        </View>
        <View style={styles.ProfileArrow}>
          <Icon name={'lobby-drawer-arrow'} color={colors.palette.white} size={16} />
        </View>
      </TouchableOpacity>

      <Divider style={styles.Divider} />

      <ScrollView {...props}>

        <TouchableOpacity onPress={onGoBackToLobby} style={styles.Button} activeOpacity={0.6}>
          <Icon name={'table-drawer-back-to-lobby'} color={colors.palette.white} size={20} />
          <Text style={styles.MenuItemText}>Back to Lobby</Text>
        </TouchableOpacity>

        {gameState.state?.userSeated && !gameState.state?.isTourney ? (
          <TouchableOpacity onPress={leaveSeatHandler} style={styles.Button} activeOpacity={0.6}>
            <Icon name={'table-leave-seat'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Leave Seat</Text>
          </TouchableOpacity>
        ) : null}

        {gameState.state?.userSeated && !gameState.state?.isTourney ? (
          <TouchableOpacity onPress={onTopUpPress} style={styles.Button} activeOpacity={0.6}>
            <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Top up</Text>
          </TouchableOpacity>
        ) : null}

        {gameState.state?.userSeated && gameState.state?.isTourney && gameState.state?.gameReBuyAllowed ? (
          <TouchableOpacity onPress={reBuy} style={styles.Button} activeOpacity={0.6}>
            <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Rebuy</Text>
          </TouchableOpacity>
        ) : null}

        {gameState.state?.userSeated ? (
          <>
            <TouchableOpacity
              onPress={() => { updateStepAwayData(1, !gameState.state?.sitOutNextHand).then() } }
              style={styles.DrawerRowContainer}
              activeOpacity={0.6}
            >
              <View style={styles.RightRowContainer} >
                <Icon name={'table-step-away'} color={colors.palette.white} size={20} />
                <Text style={styles.MenuItemText}>Sitout Next Hand</Text>
              </View>
              <CustomImage
                ref={sitOutImageRef}
                style={gameState.state?.sitOutNextHand ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                source={checkboxIcon}
              />
            </TouchableOpacity>
          </>
        ) : null}

        <TouchableOpacity onPress={onTableSettingsPress} style={styles.Button} activeOpacity={0.6}>
          <Icon name={'table-drawer-table-settings'} color={colors.palette.white} size={20} />
          <Text style={styles.MenuItemText}>Table Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onThemeSettingsPress} style={styles.Button} activeOpacity={0.6}>
          <Icon name={'table-drawer-table-themes'} color={colors.palette.white} size={20} />
          <Text style={styles.MenuItemText}>Table Themes</Text>
        </TouchableOpacity>

        <Divider style={styles.Divider} />

        {gameState.state?.userSeated && gameState.state?.isTourney &&
        (tourneyOptionsListRef.map((item, index) => (
          <TouchableOpacity
            key={item.name}
            ref={ref => { tourneyOptionRef[index].view = ref }}
            onPress={item.onPress}
            style={[styles.DrawerRowContainer, { display: 'flex' }]}
            activeOpacity={0.6}>
            <View style={styles.RightRowContainer}>
              <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
              <Text style={styles.MenuItemText}>{item.name}</Text>
            </View>
            <CustomImage
              ref={ref => { tourneyOptionRef[index].image = ref }}
              style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
              source={checkboxIcon}
            />

          </TouchableOpacity>
        ))) }

        {gameState.state?.userSeated &&
        itemsList.map((item, index) => {
          return (
            <TouchableOpacity
              onPress={() => updateActiveItems(index)}
              key={`item-${index}`}
              style={styles.DrawerRowContainer}
              activeOpacity={0.6}>
              <View style={styles.RightRowContainer}>
                <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
                <Text style={styles.MenuItemText}>{item.name}</Text>
              </View>
              <CustomImage
                style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                source={checkboxIcon}
              />

            </TouchableOpacity>
          )
        })}

        {gameState.state?.userSeated && gameState.state?.gameStraddleAllowed && (
          <TouchableOpacity onPress={toggleStraddle} style={styles.DrawerRowContainer} activeOpacity={0.6}>
            <View style={styles.RightRowContainer}>
              <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
              <Text style={styles.MenuItemText}>Straddle</Text>
            </View>
            <CustomImage
              ref={straddleImageRef}
              style={gameState.state?.gameOptionStraddleChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
              source={checkboxIcon}
            />
          </TouchableOpacity>
        )}

        {!gameState.state?.isTourney && gameState.state?.userSeated && !gameState.state?.gameRitAllowed && (
          <TouchableOpacity onPress={toggleRit} style={styles.DrawerRowContainer} activeOpacity={0.6}>
            <View style={styles.RightRowContainer}>
              <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
              <Text style={styles.MenuItemText}>Run it Twice</Text>
            </View>
            <CustomImage
              ref={ritImageRef}
              style={gameState.state?.gameOptionRitChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
              source={checkboxIcon}
            />

          </TouchableOpacity>
        )}

        <Divider style={styles.Divider} />

        <TouchableOpacity onPress={exitTableHandler} style={styles.Button} activeOpacity={0.6}>
          <Icon name={'table-drawer-exit'} color={colors.palette.white} size={20} />
          <Text style={styles.MenuItemText}>Exit</Text>
        </TouchableOpacity>

      </ScrollView>
      <Divider style={styles.Divider} />
      <TouchableOpacity onPress={cashierHandler} style={styles.CashierButton} activeOpacity={0.6}>
        <Icon name={'table-cashier'} color={colors.palette.green8B} size={24} />
        <Text style={styles.CashierText}>Cashier</Text>
        <View style={styles.ProfileArrow}>
          <Icon name={'lobby-drawer-arrow'} color={colors.palette.green8B} size={16} />
        </View>
      </TouchableOpacity>
    </View>
  )
})

interface PokerModalMenuProps { }

export const PokerModalMenu: React.FunctionComponent<PokerModalMenuProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()

  const onModalHide = async () => {

    const tableToExit = store.PokerTables.openTables.find(table => table.exitInProgress)

    if (tableToExit) {
      // Precalculate nextActiveTable, which is a
      // table that will automatically activate after
      // exiting currently active table.
      const nextActiveTable = store.PokerTables.getNextActiveTable(tableToExit)

      // Navigate!
      if (nextActiveTable) {
        navigation.navigate(nextActiveTable.id, { disableAnimation: true })
      }
      // Remove table from MST
      await store.PokerTables.exitTable(tableToExit, true)
    }
  }

  return (
    <SwipeModal
      isVisible={store.PokerTables.showPokerMenu.isVisible}
      onBackdropPress={() => store.PokerTables.setShowPokerMenu(false)}
      onModalHide={onModalHide}
      slideDirection={'left'}
      showHeader={false}
      animationOffset={-200}
      animationDuration={300}
      containerStyle={styles.PokerMenuModal}
      animatedContainerStyle={styles.PokerMenuModal}
    >
      <PokerModalMenuComponent/>
    </SwipeModal>
  )
})
