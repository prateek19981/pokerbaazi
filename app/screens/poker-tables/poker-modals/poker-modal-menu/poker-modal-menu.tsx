import React, { forwardRef, memo, MutableRefObject, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomImageRef, CustomText, CustomTouchableOpacity, Divider, HeaderAddCashButton, HowToPlayTile, IconAvatar, Icon, SwipeModal } from '@components'
import { AppHaptics, Device, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { FREEROLL_PRACTICE_TABS, GAME_LIST_TYPE } from '@constants'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { MODAL_WIDTH } from '../constants'
import { styles } from './poker-modal-menu.styles'

interface PokerModalMenuComponentProps {
  isVisible: boolean
  activeTable: any
  hide: () => void
  settingsRef: MutableRefObject<{ show: () => void }>
  themeRef: MutableRefObject<{ show: (themeConfig) => void }>
  topUpRef: MutableRefObject<{ show: (arg?) => void }>
  commonModalRef: MutableRefObject<{ show: (arg?) => void; hide: () => void }>
  removeChipsRef: MutableRefObject<{ show: (arg?) => void; hide: () => void }>
  tabsRef: MutableRefObject<{ onTabPress: (arg) => void }>
}

const isOFC = false
const DEBOUNCE_DELAY = 2000

const PokerModalMenuComponent: React.FunctionComponent<PokerModalMenuComponentProps> = memo((props) => {
  const { activeTable, hide, settingsRef, themeRef, topUpRef, commonModalRef, removeChipsRef } = props

  const gameState = activeTable?.c?.gameState || {}
  const navigation = useNavigation()
  const store = useStores()
  const authDetails = store.AuthStore
  const [itemsList, setActiveItems] = useState([])

  const { learnVideoConfig } = store.AppStaticConfigStore

  const sitOutImageRef = useRef<CustomImageRef>(null)
  const straddleImageRef = useRef<CustomImageRef>(null)
  const ritImageRef = useRef<CustomImageRef>(null)

  const tourneyOptionRef = useRef<Array<{view: View, image: CustomImageRef}>>([1, 2, 3].map(() => ({
    view: null,
    image: null,
  }))).current

  const setAutoReBuy = (value: boolean, isDoubleReBuy: boolean) => {
    if (isDoubleReBuy) {
      activeTable?.c?.gameState.setGameState({ gameOptionAutoDoubleReBuyChecked: !!value })
    } else {
      activeTable?.c?.gameState.setGameState({ gameOptionAutoReBuyChecked: !!value })
    }

    activeTable.c.setAutoRebuy(value ? 1 : 0, isDoubleReBuy)
  }

  const setAutoAddOn = (value: boolean) => {
    activeTable?.c?.gameState.setGameState({ gameOptionAutoAddOnChecked: !gameState?.gameOptionAutoAddOnChecked })
    activeTable.c.setAutoAddOn(value ? 1 : 0)
  }

  const tourneyOptionsListRef = [
    {
      name: 'Auto Re-buy',
      onPress: () => {
        const isActive = !gameState?.gameOptionAutoReBuyChecked
        store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
        tourneyOptionRef[0].image.setNativeProps({ style: isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
        setAutoReBuy(isActive, false)
      },
    },
    {
      name: 'Auto 2x Re-buy',
      onPress: () => {
        const isActive = !gameState?.gameOptionAutoDoubleReBuyChecked
        store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
        tourneyOptionRef[1].image.setNativeProps({ style: isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
        setAutoReBuy(isActive, true)
      },
    },
    {
      name: 'Auto Add-on',
      onPress: () => {
        const isActive = !gameState?.gameOptionAutoAddOnChecked
        store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
        tourneyOptionRef[2].image.setNativeProps({ style: isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
        setAutoAddOn(isActive)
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
    const navigationParams: any = {
      from: 'PokerTable',
    }
    let screen = 'HomeCashGames'
    if (gameState?.isFreeRollTourney) {
      screen = 'HomePracticeGames'
    } else if (gameState?.isSng) {
      screen = 'HomeSitAndGo'
    } else if (gameState?.isTourney) {
      screen = 'HomeTourney'
    } else if (gameState?.isPrivateTable) {
      screen = 'HomePrivateGames'
    } else if (gameState?.isPracticeGame) {
      screen = 'HomePracticeGames'
      navigationParams.tab = FREEROLL_PRACTICE_TABS.practice.name
    } else if (gameState?.isAllInFold) {
      screen = 'HomeCashGames'
      navigationParams.gameListType = GAME_LIST_TYPE.All_IN_OR_FOLD
    } else {
      navigationParams.gameListType = GAME_LIST_TYPE.CASH_GAME
    }
    navigation.navigate('HomeNavigator', { screen, params: navigationParams, disableAnimation: true })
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
      themeEnabled: !gameState?.isFinalGame && !gameState?.tableThemeId && !gameState.isAllInFold && !gameState.isZoomGame,
      cardEnabled: true,
      cardBackEnabled: true,
    }
    trackCustomEventFirebase(TRACK_EVENTS.GAME_MENU_THEME_SETTINGS_CLICKED, store.AuthStore,
      {
        miniGameTypeId: activeTable?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney
      },
    )
    requestAnimationFrame(() => {
      themeRef.current?.show(themeConfig)
    })
  }

  const hideCommonModal = () => {
    commonModalRef.current?.hide()
  }

  const onInfoIconPress = (messageKey, headerKey) => {
    if (commonModalRef?.current) {
      commonModalRef.current.show({
        message: translate(messageKey),
        header: translate(headerKey),
        buttons: [
          { label: 'Okay', handler: hideCommonModal },
        ],
      })
    }
  }

  const leaveSeatHandler = () => {
    hideCommonModal()
    activeTable?.c?.gameState.setGameState({
      sitOutNextHand: false,
      gameOptionAutoAddOnChecked: false,
      gameOptionAutoDoubleReBuyChecked: false,
      gameOptionAutoReBuyChecked: false,
      gameOptionRitChecked: false,
      gameOptionStraddleChecked: false,
    })
    if (gameState?.isZoomGame) {
      activeTable?.exit()
    } else {
      activeTable?.c?.leaveSeat(gameState?.userSeatId)
    }
  }

  const onLeaveSeatPress = () => {
    hide()
    requestAnimationFrame(() => {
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
    trackCustomEventFirebase(TRACK_EVENTS.GAME_MENU_THEME_SETTINGS_CLICKED, store.AuthStore,
      {
        miniGameTypeId: activeTable?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney
      },
    )
    requestAnimationFrame(() => {
      if (settingsRef?.current) {
        settingsRef.current.show()
      }
    })
  }

  const onTopUpPress = () => {
    hide()
    trackCustomEventFirebase(TRACK_EVENTS.GAME_MENU_TOPUP_CLICKED, store.AuthStore,
      {
        miniGameTypeId: activeTable?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney
      },
    )
    requestAnimationFrame(() => {
      if (topUpRef?.current) {
        topUpRef.current.show(gameState)
      }
    })
  }

  const reBuy = () => {
    hide()
    activeTable?.c.reBuyAvailability(gameState?.userSeatId)
  }

  const exitTableHandler = () => {
    commonModalRef.current?.hide()
    const tableToExit = store.PokerTables.activeTable

    if (activeTable) {

      tableToExit?.setTableExiting(true)

      if (store.PokerTables?.openTables?.length <= 1) {
        goBack()
      }

      store.PokerTables.exitTable(tableToExit, true)
    }
  }

  const onGoBackToLobby = () => {
    if (activeTable?.roomId.includes?.('Zoom-buy-in-')) {
      exitTableHandler()
    } else {
      hide()
      goBack()
    }
  }

  const onExitTablePress = () => {
    hide()
    const userSeated = gameState?.userSeated
    if (userSeated) {
      if (commonModalRef?.current) {
        commonModalRef.current.show({
          message: translate('pokerTable.exitTableInfoMessage'),
          buttons: [
            { label: 'Okay', handler: exitTableHandler, debounceDelay: DEBOUNCE_DELAY },
            { label: 'Cancel', handler: hideCommonModal },
          ],
        })
      }
    } else {
      exitTableHandler()
    }
  }

  const cashierHandler = () => {
    hide()
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
    navigation.navigate('Cashier')
  }

  const onLeaderboardPress = () => {
    hide()
    trackCustomEventFirebase(TRACK_EVENTS.GAME_MENU_LEADERBOARD_CLICKED, store.AuthStore,
      {
        miniGameTypeId: activeTable?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney
      },
    )
    navigation.navigate('Leaderboards', {
      screen: 'Cash',
      goBackRouteParams: { openTableIds: null },
      goBackRoute: 'PokerTableMain',
    })
  }

  useEffect(() => {
    const itemsForCheckboxList = []
    if (gameState?.userSeated) {
      if (isOFC) {
        itemsForCheckboxList.push({ name: 'Exit Next Hand', isActive: false }, { name: 'Auto Ready', isActive: false })
      }
      setActiveItems(itemsForCheckboxList)
    }
  }, [])

  const toggleRit = () => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    activeTable?.c?.gameState.setGameState({ gameOptionRitChecked: !gameState?.gameOptionRitChecked })
    ritImageRef.current.setNativeProps({ style: gameState?.gameOptionRitChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage, })
    activeTable.c.setRit(gameState?.gameOptionRitChecked)
  }

  const toggleStraddle = () => {
    if (gameState?.isSitOut || !gameState?.userInGame) return
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    activeTable?.c?.gameState.setGameState({ gameOptionStraddleChecked: !gameState?.gameOptionStraddleChecked })
    straddleImageRef.current.setNativeProps({ style: gameState?.gameOptionStraddleChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    activeTable.c.setStraddle(gameState?.gameOptionStraddleChecked)
  }

  const updateStepAwayData = () => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const sitOut = !gameState?.sitOutNextHand
    sitOutImageRef.current.setNativeProps({ style: sitOut ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    const table = activeTable.newGameEngine ? activeTable : activeTable.c
    table.userSitOut(sitOut, activeTable.newGameEngine ? 2 : 1)
  }

  useEffect(() => {
    if (gameState?.userSeated && gameState?.isTourney) {
      if (gameState?.gameAutoReBuyAllowed) {
        tourneyOptionRef[0].view && tourneyOptionRef[0].view.setNativeProps({ display: 'flex' })
        tourneyOptionRef[0].image &&
          tourneyOptionRef[0].image.setNativeProps({
            style: gameState?.gameOptionAutoReBuyChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
          })
      } else {
        tourneyOptionRef[0].view && tourneyOptionRef[0].view.setNativeProps({ display: 'none' })
      }

      if (gameState?.gameAutoDoubleReBuyAllowed) {
        tourneyOptionRef[1].view && tourneyOptionRef[1].view.setNativeProps({ display: 'flex' })
        tourneyOptionRef[1].image &&
          tourneyOptionRef[1].image.setNativeProps({
            style: gameState?.gameOptionAutoDoubleReBuyChecked
              ? styles.CheckBoxActiveImage
              : styles.CheckBoxImage,
          })
      } else {
        tourneyOptionRef[1].view && tourneyOptionRef[1].view.setNativeProps({ display: 'none' })
      }

      if (gameState?.gameAutoAddOnAllowed) {
        tourneyOptionRef[2].view && tourneyOptionRef[2].view.setNativeProps({ display: 'flex' })
        tourneyOptionRef[2].image &&
          tourneyOptionRef[2].image.setNativeProps({
            style: gameState?.gameOptionAutoAddOnChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
          })
      } else {
        tourneyOptionRef[2].view && tourneyOptionRef[2].view.setNativeProps({ display: 'none' })
      }
    }

    if (gameState?.userSeated) {
      sitOutImageRef.current &&
        sitOutImageRef.current.setNativeProps({
          style: gameState?.sitOutNextHand ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
        })
    }

    if (gameState?.userSeated && gameState?.gameStraddleAllowed) {
      straddleImageRef.current &&
        straddleImageRef.current.setNativeProps({
          style:
            gameState?.gameOptionStraddleChecked && !gameState?.isSitOut
              ? styles.CheckBoxActiveImage
              : styles.CheckBoxImage,
        })
      if (gameState?.gameOptionStraddleChecked && gameState?.isSitOut) {
        activeTable?.c?.gameState.setGameState({ gameOptionStraddleChecked: false })
      }
    }

    if (!gameState?.isTourney && gameState?.userSeated && !gameState?.gameRitAllowed) {
      ritImageRef.current &&
        ritImageRef.current.setNativeProps({
          style: gameState?.gameOptionRitChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage,
        })
    }
  }, [JSON.stringify(gameState)])

  const handleOpenRemoveChipsModal = () => {
    hide()
    removeChipsRef?.current && removeChipsRef?.current.show(gameState)
  }

  const onHtpPress = useRef(() => {
    hide()
    trackCustomEventFirebase(TRACK_EVENTS.GAME_MENU_HOW_TO_PLAY_CLICKED, store.AuthStore, { })
    trackEventCleverTap(TRACK_EVENTS.GAME_MENU_HOW_TO_PLAY_CLICKED, store.AuthStore, { })
    if (learnVideoConfig?.videoUrlEn) {
      const width = 200
      const height = Math.round(width / (learnVideoConfig?.videoAspectRatio || 0.46))
      store.AppStateStore.showFloatingVideoPlayer(true, learnVideoConfig?.videoUrlEn, width, height)
    }
  }).current

  return (
    <View style={styles.Container}>
      <CustomTouchableOpacity style={styles.UserInfoContainer} onPress={onPressUserInfo}>
        <IconAvatar style={styles.AvatarImage} icon={authDetails.avatarImage} />
        <View style={styles.UserDetails}>
          <CustomText style={styles.UserNickname}>{authDetails.userNickname}</CustomText>
          {/* <View style={styles.UserLevel}> */}
          {/*  <CustomImage style={styles.UserLevelIcon} source={images['image_user_level']} /> */}
          {/*  <CustomText style={styles.UserLevelText}>{authDetails.userLevel}</CustomText> */}
          {/* </View> */}
        </View>
        <View style={styles.ProfileArrow}>
          <Icon name={'more-arrow'} color={colors.palette.white} size={16} />
        </View>
      </CustomTouchableOpacity>

      <Divider style={styles.Divider} />

      <ScrollView {...props}>
        <CustomTouchableOpacity onPress={onGoBackToLobby} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
          <Icon name={'table-drawer-back-to-lobby'} color={colors.palette.white} size={20} />
          <CustomText style={styles.MenuItemText}>Back to Lobby</CustomText>
        </CustomTouchableOpacity>

        {gameState?.userSeated && !gameState?.isTourney ? (
          <CustomTouchableOpacity onPress={onLeaveSeatPress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
            <Icon name={'table-leave-seat'} color={colors.palette.white} size={20} />
            <CustomText style={styles.MenuItemText}>Leave Seat</CustomText>
          </CustomTouchableOpacity>
        ) : null}
        {gameState?.userSeated &&
        !gameState?.isTourney &&
        !activeTable?.isTableAllInFold ? (
          <CustomTouchableOpacity onPress={onTopUpPress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
            <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
            <CustomText style={styles.MenuItemText}>Top up</CustomText>
          </CustomTouchableOpacity>
            ) : null}

        {Device.isFull && !gameState?.isTourney ? (
          <CustomTouchableOpacity onPress={onLeaderboardPress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
            <Icon name={'lobby-drawer-leaderboard'} color={colors.palette.white} size={20} />
            <CustomText style={styles.MenuItemText}>Leaderboards</CustomText>
          </CustomTouchableOpacity>
        ) : null}

        {gameState?.userSeated && gameState?.isTourney && gameState?.gameReBuyAllowed ? (
          <CustomTouchableOpacity onPress={reBuy} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
            <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
            <CustomText style={styles.MenuItemText}>Rebuy</CustomText>
          </CustomTouchableOpacity>
        ) : null}

        {gameState?.userSeated ? (
          <>
            <CustomTouchableOpacity onPress={updateStepAwayData} style={styles.DrawerRowContainer}>
              <View style={styles.RightRowContainer}>
                <Icon name={'table-step-away'} color={colors.palette.white} size={20} />
                <CustomText style={styles.MenuItemText}>Sitout Next Hand</CustomText>
              </View>
              <CustomImage ref={sitOutImageRef} style={styles.CheckBoxImage} source={images['image_checkbox']} />
            </CustomTouchableOpacity>
          </>
        ) : null}
        {store.PokerTables.openTables.length ? (
          <>
            <CustomTouchableOpacity onPress={onTableSettingsPress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
              <Icon name={'table-drawer-table-settings'} color={colors.palette.white} size={20} />
              <CustomText style={styles.MenuItemText}>Table Settings</CustomText>
            </CustomTouchableOpacity>

            <CustomTouchableOpacity onPress={onThemeSettingsPress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
              <Icon name={'table-drawer-table-themes'} color={colors.palette.white} size={20} />
              <CustomText style={styles.MenuItemText}>Table Themes</CustomText>
            </CustomTouchableOpacity>
          </>
        ) : null}
        <Divider style={styles.Divider} />

        {gameState?.userSeated &&
          gameState?.isTourney &&
          tourneyOptionsListRef.map((item, index) => (
            <CustomTouchableOpacity
              key={item.name}
              ref={ref => { tourneyOptionRef[index].view = ref }} onPress={item.onPress}
              style={styles.DrawerRowContainer}
            >
              <View style={styles.RightRowContainer}>
                <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
                <CustomText style={styles.MenuItemText}>{item.name}</CustomText>
              </View>
              <CustomImage ref={ref => { tourneyOptionRef[index].image = ref }} style={styles.CheckBoxImage} source={images['image_checkbox']} />
            </CustomTouchableOpacity>
          ))}

        {gameState?.userSeated &&
          itemsList.map((item, index) => {
            return (
              <CustomTouchableOpacity
                onPress={() => updateActiveItems(index)}
                key={`item-${index}`}
                style={styles.DrawerRowContainer}
              >
                <View style={styles.RightRowContainer}>
                  <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
                  <CustomText style={styles.MenuItemText}>{item.name}</CustomText>
                </View>
                <CustomImage
                  style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                  source={images['image_checkbox']}
                />
              </CustomTouchableOpacity>
            )
          })}

        {gameState?.userSeated &&
          gameState?.gameStraddleAllowed &&
          !gameState?.isSitOut &&
          gameState?.userInGame &&
          !activeTable?.isTableAllInFold && (
            <CustomTouchableOpacity onPress={toggleStraddle} style={styles.DrawerRowContainer}>
              <View style={styles.RightRowContainer}>
                <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
                <CustomText style={styles.MenuItemText}>Straddle</CustomText>
                <CustomTouchableOpacity
                  onPress={() => onInfoIconPress('pokerTable.straddleInfoMessage', 'pokerTable.straddleInfoHeader')}
                  style={styles.InfoIconContainer}
                  hitSlop={styles.InfoIconContainerHitSlop}
                >
                  <Icon name={'info-icon-big'} color={colors.palette.white} size={16} />
                </CustomTouchableOpacity>
              </View>
              <CustomImage ref={straddleImageRef} style={styles.CheckBoxImage} source={images['image_checkbox']} />
            </CustomTouchableOpacity>
        )}

        {!gameState?.isTourney && gameState?.userSeated && !gameState?.gameRitAllowed && !activeTable?.isTableAllInFold && (
          <CustomTouchableOpacity onPress={toggleRit} style={styles.DrawerRowContainer}>
            <View style={styles.RightRowContainer}>
              <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
              <CustomText style={styles.MenuItemText}>Run it Twice</CustomText>
            </View>
            <CustomImage ref={ritImageRef} style={styles.CheckBoxImage} source={images['image_checkbox']} />
          </CustomTouchableOpacity>
        )}

        {gameState?.userSeated && activeTable?.isTableAllInFold && (
          <CustomTouchableOpacity onPress={handleOpenRemoveChipsModal} style={styles.DrawerRowContainer} debounceDelay={DEBOUNCE_DELAY}>
            <View style={styles.RightRowContainer}>
              <Icon name={'table-drawer-remove-chip'} color={colors.palette.white} size={20} />
              <CustomText style={styles.MenuItemText}>Remove Chips</CustomText>
            </View>
          </CustomTouchableOpacity>
        )}

        <Divider style={styles.Divider} />

        {store.PokerTables.openTables.length ? (
          <CustomTouchableOpacity onPress={onExitTablePress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
            <Icon name={'table-drawer-exit'} color={colors.palette.white} size={20} />
            <CustomText style={styles.MenuItemText}>Exit Table</CustomText>
          </CustomTouchableOpacity>
        ) : null}
        <Divider style={styles.Divider} />
        {
          store?.AppStateStore?.isM0M3User
            ? <HowToPlayTile
                width={MODAL_WIDTH - 12}
                containerStyle={styles.HowToPlayTile}
                source={'POKER_TABLE'}
                onPress={onHtpPress}
              />
            : null
        }
      </ScrollView>
      <Divider style={styles.Divider} />
      {Device.isFull && (
        <CustomTouchableOpacity onPress={cashierHandler} style={styles.CashierButton} debounceDelay={DEBOUNCE_DELAY}>
          <Icon name={'table-cashier'} color={colors.palette.white} size={24} />
          <CustomText style={styles.CashierText}>Cashier</CustomText>
          <View style={styles.ProfileArrow}>
            <HeaderAddCashButton
              showBalance
              addChipsButtonStyle={styles.AddCashButton}
              amountTextStyle={styles.AmountText}
              addCashTextStyle={styles.AddCashText}
              addIconWrapper={styles.AddIconWrapper}
              addIconSize={14}
              onPressAddCash={() => {
                const params = { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } }
                navigation.navigate('CashierAddCash', params)
              }}
            />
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
  const store = useStores()
  const navigation = useNavigation()

  const { settings, theme, topUp, commonModal, removeChips, tabs } = props.componentsRef || {}
  const gameMenuModalRef = useRef(null)

  const [activeTable, setActiveTable] = useState<any>(null)
  const [isVisible, setVisible] = useState<any>(false)

  const show = useRef(() => {
    store.CashierStore.getCashierData(false, false)
    setActiveTable(store.PokerTables.activeTable)
    setVisible(true)
    gameMenuModalRef.current?.show()
  }).current

  const hide = useRef(() => {
    setVisible(false)
    gameMenuModalRef.current?.hide()
  }).current

  const exitZoomTable = useRef(() => {
    if (store.PokerTables?.openTables?.length === 1) {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide, exitZoomTable }))

  return (
    <SwipeModal
      tag={'PokerModalMainMenu'}
      ref={gameMenuModalRef}
      onBackdropPress={hide}
      slideDirection={'left'}
      showHeader={false}
      modalStyle={styles.Modal}
      animationOffset={-200}
      animationDuration={300}
      containerStyle={styles.PokerMenuModal}
      animatedContainerStyle={styles.PokerMenuModal}
    >
      <PokerModalMenuComponent
        activeTable={activeTable}
        isVisible={isVisible}
        hide={hide}
        settingsRef={settings}
        themeRef={theme}
        topUpRef={topUp}
        commonModalRef={commonModal}
        removeChipsRef={removeChips}
        tabsRef={tabs}
      />
    </SwipeModal>
  )
})
