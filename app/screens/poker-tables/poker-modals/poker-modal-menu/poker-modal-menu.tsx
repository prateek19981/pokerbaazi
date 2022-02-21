import React, { forwardRef, memo, MutableRefObject, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { InteractionManager, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import debounce from 'lodash/debounce'

import {
  CustomImage,
  CustomImageRef,
  CustomTouchableOpacity,
  Divider,
  HeaderAddCashButton,
  IconAvatar,
  SwipeModal,
} from '@components'
import { Device, AppHaptics, images, trackCustomEvent } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { translate } from '@translate'
import { GAME_LIST_TYPE } from '@constants'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { styles } from './poker-modal-menu.styles'

interface PokerModalMenuComponentProps {
  gameState
  hide: () => void
  settingsRef: MutableRefObject<{ show: () => void }>
  themeRef: MutableRefObject<{ show: (themeConfig) => void }>
  topUpRef: MutableRefObject<{ show: (arg?) => void }>
  commonModalRef: MutableRefObject<{ show: (arg?) => void; hide: () => void }>
  exitTable: () => void
}

const isOFC = false

const PokerModalMenuComponent: React.FunctionComponent<PokerModalMenuComponentProps> = memo((props) => {
  const { gameState, hide, settingsRef, themeRef, topUpRef, commonModalRef, exitTable } = props

  const navigation = useNavigation()
  const store = useStores()
  const authDetails = store.AuthStore
  const table = store.PokerTables

  const [itemsList, setActiveItems] = useState([])

  const sitOutImageRef = useRef<CustomImageRef>(null)
  const straddleImageRef = useRef<CustomImageRef>(null)
  const ritImageRef = useRef<CustomImageRef>(null)

  const tourneyOptionRef = useRef<Array<{ view: TouchableOpacity; image: CustomImageRef }>>(
    [1, 2, 3].map(() => ({
      view: null,
      image: null,
    })),
  ).current

  const setAutoReBuy = async (value: number, isDoubleReBuy: boolean) => {
    if (isDoubleReBuy) {
      gameState.setState(table.activeTable.roomId, {
        gameOptionAutoDoubleReBuyChecked: !gameState.state?.gameOptionAutoDoubleReBuyChecked,
      })
    } else {
      gameState.setState(table.activeTable.roomId, {
        gameOptionAutoReBuyChecked: !gameState.state?.gameOptionAutoReBuyChecked,
      })
    }

    await table.activeTable.c.setAutoRebuy(value, isDoubleReBuy)
  }

  const setAutoAddOn = async (value: number) => {
    gameState.setState(table.activeTable.roomId, {
      gameOptionAutoAddOnChecked: !gameState.state?.gameOptionAutoAddOnChecked,
    })
    await table.activeTable.c.setAutoAddOn(value)
  }

  const tourneyOptionsListRef = [
    {
      name: 'Auto Re-buy',
      onPress: async () => {
        const isActive = gameState.state?.gameOptionAutoReBuyChecked
        store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
        tourneyOptionRef[0].image.setNativeProps({
          style: !isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
        })
        await setAutoReBuy(!isActive ? 1 : 0, false)
      },
    },
    {
      name: 'Auto 2x Re-buy',
      onPress: async () => {
        const isActive = gameState.state?.gameOptionAutoDoubleReBuyChecked
        store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
        tourneyOptionRef[1].image.setNativeProps({
          style: !isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
        })
        await setAutoReBuy(!isActive ? 1 : 0, true)
      },
    },
    {
      name: 'Auto Add-on',
      onPress: async () => {
        const isActive = gameState.state?.gameOptionAutoAddOnChecked
        store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
        tourneyOptionRef[2].image.setNativeProps({
          style: !isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
        })
        await setAutoAddOn(!isActive ? 1 : 0)
      },
    },
  ]

  const updateActiveItems = (index) => {
    const copyList = [...itemsList]
    copyList[index].isActive = !itemsList[index].isActive
    setActiveItems(copyList)
  }

  const onPressUserInfo = () => {
    hide()
    requestAnimationFrame(() => {
      navigation.navigate('HomeNavigator', {
        screen: 'DrawerMyInfo',
        params: { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } },
      })
    })
  }

  const goBack = () => {
    if (gameState.state?.isZoomGame) {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })
    } else if (gameState.state?.isFreeRollTourney) {
      navigation.navigate('HomePracticeGames', { from: 'PokerTable' })
    } else if (gameState.state?.isSng) {
      navigation.navigate('HomeSitAndGo', { from: 'PokerTable' })
    } else if (gameState.state?.isTourney) {
      navigation.navigate('HomeTourney', { from: 'PokerTable' })
    } else if (gameState.state?.isPrivateTable) {
      navigation.navigate('HomePrivateGames')
    } else if (gameState.state?.isPracticeGame) {
      navigation.navigate('HomePracticeGames', { tab: 'TAB2', from: 'PokerTable' })
    } else {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })
    }
  }

  useEffect(
    () =>
      navigation.addListener('beforeRemove', (e) => {
        // Prevent default behavior of leaving the screen (if needed)
        e.preventDefault()
        goBack()
      }),
    [navigation],
  )

  const onThemeSettingsPress = () => {
    hide()
    const themeConfig = {
      themeEnabled: !gameState?.state?.isFinalGame && !gameState?.state?.tableThemeId,
      cardEnabled: true,
      cardBackEnabled: true,
    }
    trackCustomEvent(store.AuthStore, translate(`trackingEventNames.gameMenuThemeClicked`), {
      miniGameTypeId: table?.gameId,
      bigBlind: gameState.state?.gameBigBlind,
      gameNumberOfSeats: gameState.state?.gameNumberOfSeats,
      isFreeRollTourney: gameState.state?.isFreeRollTourney,
      isPracticeGame: gameState.state?.isPracticeGame,
      isPrivateTable: gameState.state?.isPrivateTable,
      isSng: gameState.state?.isSng,
      isTournament: gameState.state?.isTourney,
    })
    requestAnimationFrame(() => {
      if (themeRef?.current) {
        themeRef.current.show(themeConfig)
      }
    })
  }

  const hideCommonModal = () => {
    if (commonModalRef?.current) {
      commonModalRef.current.hide()
    }
  }

  const leaveSeatHandler = async () => {
    hideCommonModal()
    gameState.setState(table.activeTable.roomId, {
      sitOutNextHand: false,
      gameOptionAutoAddOnChecked: false,
      gameOptionAutoDoubleReBuyChecked: false,
      gameOptionAutoReBuyChecked: false,
      gameOptionRitChecked: false,
      gameOptionStraddleChecked: false,
    })
    await table.activeTable.c.leaveSeat(gameState.state?.userSeatId)
  }

  const onLeaveSeatPress = async () => {
    hide()
    requestAnimationFrame(async () => {
      if (commonModalRef?.current) {
        commonModalRef.current.show({
          message: translate('pokerTable.leaveSeatInfoMessage'),
          buttons: [
            { label: 'Okay', handler: leaveSeatHandler },
            { label: 'Cancel', handler: hideCommonModal },
          ],
        })
      }
    })
  }

  const onTableSettingsPress = () => {
    hide()
    trackCustomEvent(store.AuthStore, translate(`trackingEventNames.gameMenuSettingsClicked`), {
      miniGameTypeId: table?.gameId,
      bigBlind: gameState.state?.gameBigBlind,
      gameNumberOfSeats: gameState.state?.gameNumberOfSeats,
      isFreeRollTourney: gameState.state?.isFreeRollTourney,
      isPracticeGame: gameState.state?.isPracticeGame,
      isPrivateTable: gameState.state?.isPrivateTable,
      isSng: gameState.state?.isSng,
      isTournament: gameState.state?.isTourney,
    })
    requestAnimationFrame(() => {
      if (settingsRef?.current) {
        settingsRef.current.show()
      }
    })
  }

  const onTopUpPress = () => {
    hide()
    trackCustomEvent(store.AuthStore, translate(`trackingEventNames.gameMenuTopupClicked`), {
      miniGameTypeId: table?.gameId,
      bigBlind: gameState.state?.gameBigBlind,
      gameNumberOfSeats: gameState.state?.gameNumberOfSeats,
      isFreeRollTourney: gameState.state?.isFreeRollTourney,
      isPracticeGame: gameState.state?.isPracticeGame,
      isPrivateTable: gameState.state?.isPrivateTable,
      isSng: gameState.state?.isSng,
      isTournament: gameState.state?.isTourney,
    })
    requestAnimationFrame(() => {
      if (topUpRef?.current) {
        topUpRef.current.show(gameState)
      }
    })
  }

  const reBuy = async () => {
    hide()
    await table.activeTable.c.reBuyAvailability(gameState.state?.userSeatId)
  }

  const exitTableHandler = debounce(() => {
    const userSeated = gameState?.state?.userSeated
    if (commonModalRef?.current) {
      commonModalRef.current.hide()
    }

    if (store.PokerTables.activeTable) {
      store.PokerTables.activeTable.setExitInProgress(true)
      !userSeated && hide() // it has already been hidden in case of user seated
      userSeated && exitTable() // Removing table manually from MST instead of onModalHide
      if (store.PokerTables.openTables.length === 1) {
        goBack()
      }
    }
  }, 500)

  const onGoBackToLobby = () => {
    if (store.PokerTables.activeTable && typeof store.PokerTables.activeTable?.roomId === 'string' && store.PokerTables.activeTable.roomId.includes('Zoom-buy-in-')) {
      exitTableHandler()
    } else {
      hide()
      InteractionManager.runAfterInteractions(() => {
        goBack()
      })
    }
  }

  const onExitTablePress = async () => {
    const userSeated = gameState?.state?.userSeated
    if (userSeated) {
      hide()
      if (commonModalRef?.current) {
        commonModalRef.current.show({
          message: translate('pokerTable.exitTableInfoMessage'),
          buttons: [
            { label: 'Okay', handler: exitTableHandler },
            { label: 'Cancel', handler: hideCommonModal },
          ],
        })
      }
    } else {
      exitTableHandler()
    }
  }

  const cashierHandler = async () => {
    hide()
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
    navigation.navigate('Cashier')
  }

  const onLeaderboardPress = () => {
    hide()
    trackCustomEvent(store.AuthStore, translate(`trackingEventNames.gameMenuLeaderboardClicked`), {
      miniGameTypeId: table?.gameId,
      bigBlind: gameState.state?.gameBigBlind,
      gameNumberOfSeats: gameState.state?.gameNumberOfSeats,
      isFreeRollTourney: gameState.state?.isFreeRollTourney,
      isPracticeGame: gameState.state?.isPracticeGame,
      isPrivateTable: gameState.state?.isPrivateTable,
      isSng: gameState.state?.isSng,
      isTournament: gameState.state?.isTourney,
    })
    navigation.navigate('Leaderboards', {
      screen: 'Cash',
      goBackRouteParams: { openTableIds: null },
      goBackRoute: 'PokerTableMain',
    })
  }

  useEffect(() => {
    const itemsForCheckboxList = []
    if (gameState?.state?.userSeated) {
      if (isOFC) {
        itemsForCheckboxList.push({ name: 'Exit Next Hard', isActive: false }, { name: 'Auto Ready', isActive: false })
      }
      setActiveItems(itemsForCheckboxList)
    }
  }, [])

  const toggleRit = async () => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    gameState.setState(table.activeTable.roomId, { gameOptionRitChecked: !gameState.state?.gameOptionRitChecked })
    await table.activeTable.c.setRit(gameState.state?.gameOptionRitChecked)
    ritImageRef.current.setNativeProps({
      style: gameState.state?.gameOptionRitChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
    })
  }

  const toggleStraddle = async () => {
    if (gameState?.state?.isSitOut || !gameState?.state?.userInGame) return
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    gameState.setState(table.activeTable.roomId, {
      gameOptionStraddleChecked: !gameState.state?.gameOptionStraddleChecked,
    })
    await table.activeTable.c.setStraddle(gameState.state?.gameOptionStraddleChecked)
    straddleImageRef.current.setNativeProps({
      style: gameState.state?.gameOptionStraddleChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
    })
  }

  const updateStepAwayData = async () => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const sitOut = !gameState.state?.sitOutNextHand
    sitOutImageRef.current.setNativeProps({ style: sitOut ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    await table.activeTable.c.userSitOut(sitOut, 1)
  }

  useEffect(() => {
    if (gameState?.state?.userSeated && gameState.state?.isTourney) {
      if (gameState.state?.gameAutoReBuyAllowed) {
        tourneyOptionRef[0].view && tourneyOptionRef[0].view.setNativeProps({ display: 'flex' })
        tourneyOptionRef[0].image &&
          tourneyOptionRef[0].image.setNativeProps({
            style: gameState.state?.gameOptionAutoReBuyChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
          })
      } else {
        tourneyOptionRef[0].view && tourneyOptionRef[0].view.setNativeProps({ display: 'none' })
      }

      if (gameState.state?.gameAutoDoubleReBuyAllowed) {
        tourneyOptionRef[1].view && tourneyOptionRef[1].view.setNativeProps({ display: 'flex' })
        tourneyOptionRef[1].image &&
          tourneyOptionRef[1].image.setNativeProps({
            style: gameState.state?.gameOptionAutoDoubleReBuyChecked
              ? styles.CheckBoxActiveImage
              : styles.CheckBoxImage,
          })
      } else {
        tourneyOptionRef[1].view && tourneyOptionRef[1].view.setNativeProps({ display: 'none' })
      }

      if (gameState.state?.gameAutoAddOnAllowed) {
        tourneyOptionRef[2].view && tourneyOptionRef[2].view.setNativeProps({ display: 'flex' })
        tourneyOptionRef[2].image &&
          tourneyOptionRef[2].image.setNativeProps({
            style: gameState.state?.gameOptionAutoAddOnChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
          })
      } else {
        tourneyOptionRef[2].view && tourneyOptionRef[2].view.setNativeProps({ display: 'none' })
      }
    }

    if (gameState?.state?.userSeated) {
      sitOutImageRef.current &&
        sitOutImageRef.current.setNativeProps({
          style: gameState.state?.sitOutNextHand ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
        })
    }

    if (gameState?.state?.userSeated && gameState?.state?.gameStraddleAllowed) {
      straddleImageRef.current &&
        straddleImageRef.current.setNativeProps({
          style:
            gameState?.state?.gameOptionStraddleChecked && !gameState?.state?.isSitOut
              ? styles.CheckBoxActiveImage
              : styles.CheckBoxImage,
        })
      if (gameState?.state?.gameOptionStraddleChecked && gameState?.state?.isSitOut) {
        gameState.setState(table.activeTable.roomId, { gameOptionStraddleChecked: false })
      }
    }

    if (!gameState?.state?.isTourney && gameState?.state?.userSeated && !gameState?.state?.gameRitAllowed) {
      ritImageRef.current &&
        ritImageRef.current.setNativeProps({
          style: gameState?.state?.gameOptionRitChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
        })
    }
  }, [gameState])

  return (
    <View style={styles.Container}>
      <CustomTouchableOpacity style={styles.UserInfoContainer} onPress={onPressUserInfo}>
        <IconAvatar style={styles.AvatarImage} icon={authDetails.avatarImage} />
        <View style={styles.UserDetails}>
          <Text style={styles.UserNickname}>{authDetails.userNickname}</Text>
          {/* <View style={styles.UserLevel}> */}
          {/*  <CustomImage style={styles.UserLevelIcon} source={images['image_user_level']} /> */}
          {/*  <Text style={styles.UserLevelText}>{authDetails.userLevel}</Text> */}
          {/* </View> */}
        </View>
        <View style={styles.ProfileArrow}>
          <Icon name={'lobby-drawer-arrow'} color={colors.palette.white} size={16} />
        </View>
      </CustomTouchableOpacity>

      <Divider style={styles.Divider} />

      <ScrollView {...props}>
        <CustomTouchableOpacity onPress={onGoBackToLobby} style={styles.Button}>
          <Icon name={'table-drawer-back-to-lobby'} color={colors.palette.white} size={20} />
          <Text style={styles.MenuItemText}>Back to Lobby</Text>
        </CustomTouchableOpacity>

        {gameState?.state?.userSeated && !gameState?.state?.isTourney ? (
          <CustomTouchableOpacity onPress={onLeaveSeatPress} style={styles.Button}>
            <Icon name={'table-leave-seat'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Leave Seat</Text>
          </CustomTouchableOpacity>
        ) : null}

        {gameState?.state?.userSeated && !gameState?.state?.isTourney ? (
          <CustomTouchableOpacity onPress={onTopUpPress} style={styles.Button}>
            <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Top up</Text>
          </CustomTouchableOpacity>
        ) : null}

        {Device.isFull && !gameState?.state?.isTourney ? (
          <CustomTouchableOpacity onPress={onLeaderboardPress} style={styles.Button}>
            <Icon name={'lobby-drawer-leaderboard'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Leaderboards</Text>
          </CustomTouchableOpacity>
        ) : null}

        {gameState?.state?.userSeated && gameState?.state?.isTourney && gameState?.state?.gameReBuyAllowed ? (
          <CustomTouchableOpacity onPress={reBuy} style={styles.Button}>
            <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Rebuy</Text>
          </CustomTouchableOpacity>
        ) : null}

        {gameState?.state?.userSeated && !gameState?.state?.isZoomGame ? (
          <>
            <CustomTouchableOpacity onPress={updateStepAwayData} style={styles.DrawerRowContainer}>
              <View style={styles.RightRowContainer}>
                <Icon name={'table-step-away'} color={colors.palette.white} size={20} />
                <Text style={styles.MenuItemText}>Sitout Next Hand</Text>
              </View>
              <CustomImage ref={sitOutImageRef} style={styles.CheckBoxImage} source={images['image_checkbox']} />
            </CustomTouchableOpacity>
          </>
        ) : null}
        {store.PokerTables.openTables.length ? (
          <>
            <CustomTouchableOpacity onPress={onTableSettingsPress} style={styles.Button}>
              <Icon name={'table-drawer-table-settings'} color={colors.palette.white} size={20} />
              <Text style={styles.MenuItemText}>Table Settings</Text>
            </CustomTouchableOpacity>

            <CustomTouchableOpacity onPress={onThemeSettingsPress} style={styles.Button}>
              <Icon name={'table-drawer-table-themes'} color={colors.palette.white} size={20} />
              <Text style={styles.MenuItemText}>Table Themes</Text>
            </CustomTouchableOpacity>
          </>
        ) : null}
        <Divider style={styles.Divider} />

        {gameState?.state?.userSeated &&
          gameState?.state?.isTourney &&
          tourneyOptionsListRef.map((item, index) => (
            <CustomTouchableOpacity
              key={item.name}
              ref={(ref) => {
                tourneyOptionRef[index].view = ref
              }}
              onPress={item.onPress}
              style={styles.DrawerRowContainer}
            >
              <View style={styles.RightRowContainer}>
                <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
                <Text style={styles.MenuItemText}>{item.name}</Text>
              </View>
              <CustomImage
                ref={(ref) => {
                  tourneyOptionRef[index].image = ref
                }}
                style={styles.CheckBoxImage}
                source={images['image_checkbox']}
              />
            </CustomTouchableOpacity>
          ))}

        {gameState?.state?.userSeated &&
          itemsList.map((item, index) => {
            return (
              <CustomTouchableOpacity
                onPress={() => updateActiveItems(index)}
                key={`item-${index}`}
                style={styles.DrawerRowContainer}
              >
                <View style={styles.RightRowContainer}>
                  <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
                  <Text style={styles.MenuItemText}>{item.name}</Text>
                </View>
                <CustomImage
                  style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                  source={images['image_checkbox']}
                />
              </CustomTouchableOpacity>
            )
          })}

        {gameState?.state?.userSeated && gameState?.state?.gameStraddleAllowed && (
          <CustomTouchableOpacity onPress={toggleStraddle} style={styles.DrawerRowContainer}>
            <View style={styles.RightRowContainer}>
              <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
              <Text style={styles.MenuItemText}>Straddle</Text>
            </View>
            <CustomImage ref={straddleImageRef} style={styles.CheckBoxImage} source={images['image_checkbox']} />
          </CustomTouchableOpacity>
        )}

        {!gameState?.state?.isTourney && gameState?.state?.userSeated && !gameState?.state?.gameRitAllowed && (
          <CustomTouchableOpacity onPress={toggleRit} style={styles.DrawerRowContainer}>
            <View style={styles.RightRowContainer}>
              <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
              <Text style={styles.MenuItemText}>Run it Twice</Text>
            </View>
            <CustomImage ref={ritImageRef} style={styles.CheckBoxImage} source={images['image_checkbox']} />
          </CustomTouchableOpacity>
        )}

        <Divider style={styles.Divider} />

        {store.PokerTables.openTables.length ? (
          <CustomTouchableOpacity onPress={onExitTablePress} style={styles.Button}>
            <Icon name={'table-drawer-exit'} color={colors.palette.white} size={20} />
            <Text style={styles.MenuItemText}>Exit Table</Text>
          </CustomTouchableOpacity>
        ) : null}
      </ScrollView>
      <Divider style={styles.Divider} />
      {Device.isFull && (
        <CustomTouchableOpacity onPress={cashierHandler} style={styles.CashierButton}>
          <Icon name={'table-cashier'} color={colors.palette.white} size={24} />
          <Text style={styles.CashierText}>Cashier</Text>
          <View style={styles.ProfileArrow}>
            <Icon name={'lobby-drawer-arrow'} color={colors.palette.white} size={16} />
            {/* <HeaderAddCashButton */}
            {/*  showBalance */}
            {/*  addChipsButtonStyle={styles.AddCashButton} */}
            {/*  amountTextStyle={styles.AmountText} */}
            {/*  addCashTextStyle={styles.AddCashText} */}
            {/*  addIconWrapper={styles.AddIconWrapper} */}
            {/*  addIconSize={14} */}
            {/*  onPressAddCash={() => { */}
            {/*    const params = { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } } */}
            {/*    navigation.navigate('CashierAddCash', params) */}
            {/*  }} */}
            {/* /> */}
          </View>
        </CustomTouchableOpacity>
      )}
    </View>
  )
})

interface PokerModalMenuProps {
  componentsRef: SharedComponentsRef
}

export const PokerModalMenu = forwardRef((props: PokerModalMenuProps, ref) => {
  const navigation = useNavigation()
  const store = useStores()

  const { settings, theme, topUp, commonModal } = props.componentsRef || {}
  const gameMenuModalRef = useRef(null)

  const [gameState, setGameState] = useState<any>({})

  const exitTable = async () => {
    const tableToExit = store.PokerTables.openTables.find((table) => table.exitInProgress)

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

    setGameState({})
  }

  const onModalHide = async () => {
    // Preventing table removing from MST in case of user seated will do it manually from common modal
    if (!gameState?.state?.userSeated) {
      exitTable()
    }
  }

  const show = useRef((currGameState) => {
    // store.CashierStore.getCashierData('poker-modal-menu', false, false)
    setGameState(currGameState)
    if (gameMenuModalRef?.current) {
      gameMenuModalRef.current.show()
    }
  }).current

  const hide = useRef(() => {
    if (gameMenuModalRef?.current) {
      gameMenuModalRef.current.hide()
    }
  }).current

  const exitZoomTable = useRef(() => {
    InteractionManager.runAfterInteractions(() => {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })
    })
  }).current

  useImperativeHandle(ref, () => ({ show, hide, exitZoomTable }))

  return (
    <SwipeModal
      ref={gameMenuModalRef}
      onBackdropPress={hide}
      onModalHide={onModalHide}
      slideDirection={'left'}
      showHeader={false}
      modalStyle={styles.Modal}
      animationOffset={-200}
      animationDuration={300}
      containerStyle={styles.PokerMenuModal}
      animatedContainerStyle={styles.PokerMenuModal}
    >
      <PokerModalMenuComponent
        gameState={gameState}
        hide={hide}
        settingsRef={settings}
        themeRef={theme}
        topUpRef={topUp}
        commonModalRef={commonModal}
        exitTable={exitTable}
      />
    </SwipeModal>
  )
})
