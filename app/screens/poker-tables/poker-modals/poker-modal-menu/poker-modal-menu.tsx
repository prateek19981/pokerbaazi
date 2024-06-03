import React, { forwardRef, memo, MutableRefObject, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomImageRef, CustomText, CustomTouchableOpacity, Divider, HeaderAddCashButton, HowToPlayTile, Icon, IconAvatar, ModalType, SwipeModal } from '@components'
import { AppHaptics, delay, Device, EVENT_INITIATIONS, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { GAME_LIST_TYPE } from '@constants'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { MODAL_WIDTH } from '../constants'
import { styles } from './poker-modal-menu.styles'
import { InfoType, PokerGameUtils } from '../../poker-table-main/utils'
import { topRanks } from '../'

const MODAL_CLOSING_DURATION = 200

interface PokerModalMenuComponentProps {
  activeTable: any
  hide: () => void
  settingsRef: MutableRefObject<{ show: () => void }>
  themeRef: MutableRefObject<{ show: (themeConfig: any) => void }>
  topUpRef: MutableRefObject<{ show: (arg?: any) => void }>
  commonModalRef: MutableRefObject<{ show: (arg?: any) => void; hide: () => void }>
  componentsRef: SharedComponentsRef
  gameState: any
}

const isOFC = false
const DEBOUNCE_DELAY = 1000

const PokerModalMenuComponent: React.FunctionComponent<PokerModalMenuComponentProps> = memo((props) => {
  const { activeTable, hide, settingsRef, themeRef, topUpRef, commonModalRef, componentsRef, gameState } = props

  const navigation = useNavigation()
  const store = useStores()
  const authDetails = store.AuthStore
  const [itemsList, setActiveItems] = useState<any[]>([])

  const { learnVideoConfig = {}, gameTableConfig = {}, splashThePotConfig = {} } = store.AppStaticConfigStore

  const sitOutImageRef = useRef<CustomImageRef>(null)
  const straddleImageRef = useRef<CustomImageRef>(null)
  const ritImageRef = useRef<CustomImageRef>(null)

  const tourneyOptionRef = useRef<Array<{view: View|null; image: CustomImageRef | null}>>(topRanks.map(() => ({ view: null, image: null }))).current

  const setAutoReBuy = (value: boolean, isDoubleReBuy: boolean) => {
    if (isDoubleReBuy) {
      gameState.setGameState({ gameOptionAutoDoubleReBuyChecked: value })
    } else {
      gameState.setGameState({ gameOptionAutoReBuyChecked: value })
    }

    activeTable.c.setAutoRebuy(value ? 1 : 0, isDoubleReBuy)
  }

  const setAutoAddOn = (value: boolean) => {
    gameState.setGameState({ gameOptionAutoAddOnChecked: !gameState?.gameOptionAutoAddOnChecked })
    activeTable.c.setAutoAddOn(value ? 1 : 0)
  }

  const tourneyOptionsListRef = [
    {
      name: 'Auto Re-buy',
      onPress: () => {
        const isActive = !gameState?.gameOptionAutoReBuyChecked
        store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
        tourneyOptionRef[0].image?.setNativeProps({ style: isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
        setAutoReBuy(isActive, false)
      }
    },
    {
      name: 'Auto 2x Re-buy',
      onPress: () => {
        const isActive = !gameState?.gameOptionAutoDoubleReBuyChecked
        store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
        tourneyOptionRef[1].image?.setNativeProps({ style: isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
        setAutoReBuy(isActive, true)
      }
    },
    {
      name: 'Auto Add-on',
      onPress: () => {
        const isActive = !gameState?.gameOptionAutoAddOnChecked
        store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
        tourneyOptionRef[2].image?.setNativeProps({ style: isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
        setAutoAddOn(isActive)
      }
    }
  ]

  const updateActiveItems = (index: number) => {
    const copyList: any[] = [...itemsList]
    copyList[index].isActive = !itemsList[index].isActive
    setActiveItems(copyList)
  }

  const onPressUserInfo = async () => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    PokerGameUtils.handleProfile()
  }

  const goBack = () => {
    PokerGameUtils.goBackFromTable(gameState)
  }

  const onThemeSettingsPress = async () => {
    hide()
    const themeConfig = {
      themeEnabled: !gameState?.isFinalGame && !gameState?.tableThemeId && !gameState?.isAllInFold && !gameState.isZoomGame,
      cardEnabled: true,
      cardBackEnabled: true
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
      }
    )
    await delay(MODAL_CLOSING_DURATION)
    themeRef.current?.show(themeConfig)
  }

  const hideCommonModal = () => {
    commonModalRef.current?.hide()
  }

  const onInfoIconPress = (messageKey: string, headerKey: string) => {
    commonModalRef.current?.show({
      message: translate(messageKey),
      header: translate(headerKey),
      buttons: [{ label: 'Okay', handler: hideCommonModal }]
    })
  }

  const leaveSeatHandler = () => {
    hideCommonModal()
    gameState.setGameState({
      sitOutNextHand: false,
      gameOptionAutoAddOnChecked: false,
      gameOptionAutoDoubleReBuyChecked: false,
      gameOptionAutoReBuyChecked: false,
      gameOptionRitChecked: false,
      gameOptionStraddleChecked: false
    })
    if (gameState?.isZoomGame) {
      activeTable?.exit()
    } else {
      activeTable?.c?.leaveSeat(gameState?.userSeatId)
    }
  }

  const onLeaveSeatPress = async () => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    commonModalRef.current?.show({
      message: translate('pokerTable.leaveSeatInfoMessage'),
      note: translate(gameState.isZoomGame ? 'pokerTable.leaveSeatInfoNoteSwitch' : 'pokerTable.leaveSeatInfoNote'),
      buttons: [
        { label: 'Leave Seat', handler: leaveSeatHandler, customStyle: { backgroundColor: colors.palette.green04 } },
        { label: 'Leave & Exit', handler: exitTableHandler, customStyle: { backgroundColor: colors.palette.redAE3 } },
        { label: 'Cancel', handler: hideCommonModal }
      ]
    })
  }

  const onTableSettingsPress = async () => {
    hide()
    trackEventCleverTap(TRACK_EVENTS.GAME_MENU_SETTINGS_CLICKED, store.AuthStore,
      {
        miniGameTypeId: activeTable?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney
      }
    )
    await delay(MODAL_CLOSING_DURATION)
    settingsRef.current?.show()
  }

  const onTopUpPress = async () => {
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
      }
    )
    await delay(MODAL_CLOSING_DURATION)
    topUpRef.current?.show(gameState)
  }

  const reBuy = () => {
    hide()
    activeTable?.c.reBuyAvailability(gameState?.userSeatId)
  }

  const exitTableHandler = () => {
    commonModalRef.current?.hide()
    if (activeTable === store.PokerTables.activeTable) {

      activeTable?.setTableExiting(true)

      if (store.PokerTables.openTables?.length <= 1) {
        goBack()
      }

      // Added setTimeout so that we navigate first and then exit the table
      setTimeout(() => {
        store.PokerTables.exitTable(activeTable, true)
      }, 60)
    }
  }

  const onGoBackToLobby = async () => {
    if (activeTable?.roomId.includes?.('Zoom-buy-in-')) {
      exitTableHandler()
    } else {
      hide()
      await delay(MODAL_CLOSING_DURATION)
      goBack()
    }
  }

  const onExitTablePress = async () => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    const userSeated = gameState?.userSeated
    if (userSeated) {
      commonModalRef.current?.show({
        message: translate('pokerTable.exitTableInfoMessage'),
        note: translate(gameState.isZoomGame ? 'pokerTable.leaveSeatInfoNoteSwitch' : 'pokerTable.leaveSeatInfoNote'),
        buttons: [
          { label: 'Okay', handler: exitTableHandler, debounceDelay: DEBOUNCE_DELAY, customStyle: { backgroundColor: colors.palette.green04 } },
          { label: 'Cancel', handler: hideCommonModal }
        ]
      })
    } else {
      exitTableHandler()
    }
  }

  const cashierHandler = async () => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    PokerGameUtils.handleCashier(EVENT_INITIATIONS.TABLE_MENU)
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
      }
    )
    navigation.navigate('Leaderboards', {
      screen: 'Cash',
      goBackRouteParams: { openTableIds: null },
      goBackRoute: 'PokerTableMain'
    })
  }

  useEffect(() => {
    const itemsForCheckboxList: any[] = []
    if (gameState?.userSeated) {
      if (isOFC) {
        itemsForCheckboxList.push({ name: 'Exit Next Hand', isActive: false }, { name: 'Auto Ready', isActive: false })
      }
      setActiveItems(itemsForCheckboxList)
    }
  }, [])

  const toggleRit = () => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    gameState.setGameState({ gameOptionRitChecked: !gameState?.gameOptionRitChecked })
    ritImageRef.current?.setNativeProps({ style: gameState?.gameOptionRitChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    activeTable.c.setRit(gameState?.gameOptionRitChecked)
  }

  const toggleStraddle = () => {
    if (gameState?.isSitOut || !gameState?.userInGame) return
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    gameState.setGameState({ gameOptionStraddleChecked: !gameState?.gameOptionStraddleChecked })
    straddleImageRef.current?.setNativeProps({ style: gameState?.gameOptionStraddleChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    activeTable.c.setStraddle(gameState?.gameOptionStraddleChecked, true)
  }

  const updateStepAwayData = () => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const sitOut = !gameState?.sitOutNextHand
    sitOutImageRef.current?.setNativeProps({ style: sitOut ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    const table = activeTable.newGameEngine ? activeTable : activeTable.c
    table.userSitOut(sitOut, activeTable.newGameEngine ? 2 : 1)
  }

  useEffect(() => {
    if (gameState?.userSeated && gameState?.isTourney) {
      if (gameState?.gameAutoReBuyAllowed) {
        tourneyOptionRef[0].view?.setNativeProps({ display: 'flex' })
        tourneyOptionRef[0].image?.setNativeProps({
          style: gameState?.gameOptionAutoReBuyChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage
        })
      } else {
        tourneyOptionRef[0].view && tourneyOptionRef[0].view.setNativeProps({ display: 'none' })
      }

      if (gameState?.gameAutoDoubleReBuyAllowed) {
        tourneyOptionRef[1].view?.setNativeProps({ display: 'flex' })
        tourneyOptionRef[1].image?.setNativeProps({
          style: gameState?.gameOptionAutoDoubleReBuyChecked
            ? styles.CheckBoxActiveImage
            : styles.CheckBoxImage
        })
      } else {
        tourneyOptionRef[1].view && tourneyOptionRef[1].view.setNativeProps({ display: 'none' })
      }

      if (gameState?.gameAutoAddOnAllowed) {
        tourneyOptionRef[2].view?.setNativeProps({ display: 'flex' })
        tourneyOptionRef[2].image?.setNativeProps({
          style: gameState?.gameOptionAutoAddOnChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage
        })
      } else {
        tourneyOptionRef[2].view?.setNativeProps({ display: 'none' })
      }
    }

    if (gameState?.userSeated) {
      sitOutImageRef.current?.setNativeProps({
        style: gameState?.sitOutNextHand ? styles.CheckBoxActiveImage : styles.CheckBoxImage
      })
    }

    if (gameState?.userSeated && gameState?.gameStraddleAllowed) {
      straddleImageRef.current?.setNativeProps({
        style:
          gameState?.gameOptionStraddleChecked && !gameState?.isSitOut
            ? styles.CheckBoxActiveImage
            : styles.CheckBoxImage
      })
      if (gameState?.gameOptionStraddleChecked && gameState?.isSitOut) {
        gameState.setGameState({ gameOptionStraddleChecked: false })
      }
    }

    if (!gameState?.isTourney && gameState?.userSeated && !gameState?.gameRitAllowed) {
      ritImageRef.current?.setNativeProps({
        style: gameState?.gameOptionRitChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage
      })
    }
  }, [JSON.stringify(gameState)])

  const handleOpenRemoveChipsModal = () => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    hide()
    activeTable.c?.fireAnimationEvent('table-show-remove-chips', { })
  }

  const onSplashThePotPress = () => {
    hide()
    PokerGameUtils.showInfoPopup(componentsRef, null, InfoType.SPLASH_THE_POT, store, gameState)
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

  const onPressAddCash = useRef(async () => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    PokerGameUtils.handleAddCash(EVENT_INITIATIONS.HEADER_ADD_CASH)
  }).current

  return (
    <View style={styles.Container}>
      <CustomTouchableOpacity style={styles.UserInfoContainer} onPress={onPressUserInfo}>
        <View style={styles.UserDetails}>
          <IconAvatar style={styles.AvatarImage} icon={authDetails.avatarImage} showRing={true} activeAvatar={authDetails.activeAvatar} avatarExternalImage={authDetails.avatarExternalImage}/>
          <CustomText style={styles.UserNickname}>{authDetails.userNickname}</CustomText>
        </View>
        <Icon name={'more-arrow'} color={colors.palette.white} size={16} />
      </CustomTouchableOpacity>

      <Divider style={styles.Divider} />

      <ScrollView {...props}>
        <CustomTouchableOpacity onPress={onGoBackToLobby} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
          <Icon name={'table-drawer-back-to-lobby'} color={colors.palette.white} size={20} />
          <CustomText style={styles.MenuItemText}>Back to Lobby</CustomText>
        </CustomTouchableOpacity>

        {gameState?.userSeated && !(gameState?.isTourney || gameState?.isZoomGame)
          ? (
            <CustomTouchableOpacity onPress={onLeaveSeatPress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
              <Icon name={'table-leave-seat'} color={colors.palette.white} size={20} />
              <CustomText style={styles.MenuItemText}>Leave Seat</CustomText>
            </CustomTouchableOpacity>
          )
          : null}
        {gameState?.userSeated &&
        !gameState?.isTourney &&
        !activeTable?.isTableAllInFold
          ? (
            <CustomTouchableOpacity testID='game-table-menu-top-up-button' onPress={onTopUpPress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
              <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
              <CustomText style={styles.MenuItemText}>Top up</CustomText>
            </CustomTouchableOpacity>
          )
          : null}

        {PokerGameUtils.showMenuLeaderboard(gameState)
          ? (
            <CustomTouchableOpacity onPress={onLeaderboardPress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
              <Icon name={'cash-leaderboard-outline'} color={colors.palette.white} size={20} />
              <CustomText style={styles.MenuItemText}>Leaderboards</CustomText>
            </CustomTouchableOpacity>
          )
          : null}

        {gameState?.userSeated && gameState?.isTourney && gameState?.gameReBuyAllowed
          ? (
            <CustomTouchableOpacity onPress={reBuy} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
              <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
              <CustomText style={styles.MenuItemText}>Rebuy</CustomText>
            </CustomTouchableOpacity>
          )
          : null}

        {gameState?.userSeated
          ? (
            <>
              <CustomTouchableOpacity onPress={updateStepAwayData} style={styles.DrawerRowContainer}>
                <View style={styles.RightRowContainer}>
                  <Icon name={'table-step-away'} color={colors.palette.white} size={20} />
                  <CustomText style={styles.MenuItemText}>Sitout Next Hand</CustomText>
                </View>
                <CustomImage ref={sitOutImageRef} style={styles.CheckBoxImage} source={images.image_checkbox} />
              </CustomTouchableOpacity>
            </>
          )
          : null}
        {store.PokerTables.openTables.length
          ? (
            <>
              <CustomTouchableOpacity testID='game-table-menu-table-settings-button' onPress={onTableSettingsPress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
                <Icon name={'table-drawer-table-settings'} color={colors.palette.white} size={20} />
                <CustomText style={styles.MenuItemText}>Table Settings</CustomText>
              </CustomTouchableOpacity>

              <CustomTouchableOpacity testID='game-table-menu-table-themes-button' onPress={onThemeSettingsPress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
                <Icon name={'table-drawer-table-themes'} color={colors.palette.white} size={20} />
                <CustomText style={styles.MenuItemText}>Table Themes</CustomText>
              </CustomTouchableOpacity>
            </>
          )
          : null}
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
              <CustomImage ref={ref => { tourneyOptionRef[index].image = ref }} style={styles.CheckBoxImage} source={images.image_checkbox} />
            </CustomTouchableOpacity>
          ))}

        {gameState?.userSeated &&
          itemsList.map((item, index) => (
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
                source={images.image_checkbox}
              />
            </CustomTouchableOpacity>
          ))}

        {gameTableConfig.showStraddleInMenu &&
          gameState?.userSeated &&
          gameState?.gameStraddleAllowed &&
          !gameState?.isSitOut &&
          gameState?.userInGame && (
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
            <CustomImage ref={straddleImageRef} style={styles.CheckBoxImage} source={images.image_checkbox} />
          </CustomTouchableOpacity>
        )}

        {!gameState?.isTourney && gameState?.userSeated && !gameState?.gameRitAllowed && !activeTable?.isTableAllInFold && (
          <CustomTouchableOpacity onPress={toggleRit} style={styles.DrawerRowContainer}>
            <View style={styles.RightRowContainer}>
              <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
              <CustomText style={styles.MenuItemText}>Run it Twice</CustomText>
            </View>
            <CustomImage ref={ritImageRef} style={styles.CheckBoxImage} source={images.image_checkbox} />
          </CustomTouchableOpacity>
        )}

        {gameState?.userSeated && activeTable?.isTableAllInFold && (
          <CustomTouchableOpacity onPress={handleOpenRemoveChipsModal} style={styles.DrawerRowContainer} debounceDelay={DEBOUNCE_DELAY}>
            <View style={styles.RightRowContainer}>
              <CustomImage source={images.image_remove_chips} style={styles.RemoveChipsImage} />
              <CustomText style={styles.MenuItemText}>Offload Chips</CustomText>
            </View>
          </CustomTouchableOpacity>
        )}

        <Divider style={styles.Divider} />

        {(gameState?.userSeated && activeTable?.newGameEngine && !activeTable?.isPracticeTable && !activeTable?.isPrivateTable && splashThePotConfig?.isSplashEnabled && !activeTable?.isTourney)
          ? (
            <CustomTouchableOpacity onPress={onSplashThePotPress} style={styles.DrawerRowContainer} debounceDelay={DEBOUNCE_DELAY}>
              <View style={styles.RightRowContainer}>
                <Icon name={'treasure-rupee'} color={colors.palette.white} size={20} />
                <CustomText style={styles.MenuItemText}>Splash the POT</CustomText>
              </View>
            </CustomTouchableOpacity>
          )
          : null}

        <Divider style={styles.Divider} />

        {store.PokerTables.openTables.length
          ? (
            <CustomTouchableOpacity onPress={onExitTablePress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
              <Icon name={'table-drawer-exit'} color={colors.palette.white} size={20} />
              <CustomText style={styles.MenuItemText}>{gameState?.isZoomGame ? 'Leave and Exit Table' : 'Exit Table'}</CustomText>
            </CustomTouchableOpacity>
          )
          : null}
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
          <CustomImage source={images.header_wallet} style={styles.CashierWalletIcon} />
          <CustomText style={styles.CashierText}>Wallet</CustomText>
          <View style={styles.ProfileArrow}>
            <HeaderAddCashButton
              showBalance
              addChipsButtonStyle={styles.AddCashButton}
              amountTextStyle={styles.AmountText}
              addCashTextStyle={styles.AddCashText}
              addIconWrapper={styles.AddIconWrapper}
              addIconSize={14}
              showWalletIcon={false}
              onPressAddCash={onPressAddCash}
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

interface MenuDataInterface {
  gameState: ObjectType
  activeTable: any
  isVisible: boolean
}

const InitialMenuData: MenuDataInterface = {
  gameState: {},
  activeTable: null,
  isVisible: false
}

export const PokerModalMenu = forwardRef((props: PokerModalMenuProps, ref) => {
  const store = useStores()
  const navigation = useNavigation()

  const { settings, theme, topUp, commonModal } = props.componentsRef || {}
  const gameMenuModalRef = useRef<any>(null)
  const [menuData, setMenuData] = useState<MenuDataInterface>(InitialMenuData)

  const show = useRef(() => {
    const currentlyActiveTable = store.PokerTables.activeTable
    store.CashierStore?.getCashierData(false, false)
    setMenuData({
      activeTable: currentlyActiveTable,
      gameState: currentlyActiveTable?.c?.gameState,
      isVisible: true
    })
  }).current

  const hide = useRef(() => {
    gameMenuModalRef.current?.hide()
  }).current

  const onModalHide = useRef(() => {
    setMenuData(InitialMenuData)
  }).current

  const exitZoomTable = useRef(() => {
    if (store.PokerTables.openTables?.length === 1) {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide, exitZoomTable }))

  if (!menuData.isVisible) {
    return null
  }

  return (
    <SwipeModal
      isVisible={true}
      renderContent={true}
      lazy={false}
      tag={'PokerModalMainMenu'}
      ref={gameMenuModalRef}
      onBackdropPress={hide}
      onModalHide={onModalHide}
      slideDirection={'left'}
      showHeader={false}
      modalStyle={styles.Modal}
      animationOffset={-200}
      animationDuration={MODAL_CLOSING_DURATION}
      containerStyle={styles.PokerMenuModal}
      animatedContainerStyle={styles.PokerMenuModal}
      modalType={ModalType.REANIMATED}
    >
      <PokerModalMenuComponent
        activeTable={menuData.activeTable}
        hide={hide}
        settingsRef={settings}
        themeRef={theme}
        topUpRef={topUp}
        commonModalRef={commonModal}
        componentsRef={props.componentsRef}
        gameState={menuData.gameState}
      />
    </SwipeModal>
  )
})
