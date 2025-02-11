import React, { forwardRef, memo, RefObject, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { useNavigation } from '@react-navigation/native'

import {
  CustomFastText,
  CustomImage,
  CustomImageRef,
  CustomText,
  CustomTouchableOpacity,
  Divider,
  HeaderAddCashButton,
  Icon,
  IconAvatar,
  ModalType,
  SwipeModal,
  SwipeModalRef
} from '@components'
import { AppHaptics, delay, Device, EVENT_INITIATIONS, getGameListType, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { PokerTableType, useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { GAME_LIST_TYPE, GameVariants } from '@constants'

import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { styles } from './poker-modal-menu.styles'
import { InfoType, PokerGameUtils } from '../../poker-table-main/utils'
import { topRanks } from '../'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { GameState, Logger } from '@services'
import { CommonModalParamsData } from '../poker-modal-common/poker-modal-common'
import { tableDesks } from '../../poker-table-view/assets'
import { getImage } from '@assets'

const MODAL_CLOSING_DURATION = 200

interface ThemeConfig {
  themeEnabled: boolean
  cardEnabled: boolean
  cardBackEnabled: boolean
}

interface PokerModalMenuComponentProps {
  activeTable: PokerTableType
  hide: () => void
  settingsRef: RefObject<{ show: () => void }>
  themeRef: RefObject<{ show: (themeConfig: ThemeConfig) => void }>
  topUpRef: RefObject<{ show: (arg?: GameState) => void }>
  commonModalRef: RefObject<{ show: (arg?: CommonModalParamsData) => void; hide: () => void }>
  componentsRef: SharedComponentsRef
  gameState: GameState
}

interface ItemType {
  name: string
  isActive: boolean
}

const isOFC = false
const DEBOUNCE_DELAY = 1000

interface AllInClubData {
  aicActiveMember: boolean
  aicMember: boolean
  isPowerActive: boolean
  lastMonthBenefits: number
  membershipExpiryDate: string
  powerUpEndTime: string
  powerUpUsedCount: number
  totalBenefits: number
  totalPowerUpCount: number
}

export const PowerUpActivationContainer = ({ gameState, allInClubData, activatePowerUp }: { gameState: GameState; allInClubData: AllInClubData; activatePowerUp: () => void }) => {
  const { aicActiveMember, isPowerActive, powerUpUsedCount, totalPowerUpCount, powerUpEndTime } = allInClubData

  const getEndTime = useRef((powerUpEndTime: string): string => {
    if (!powerUpEndTime) return 'NA'

    const hoursRemaining = (new Date(powerUpEndTime).getTime() - new Date().getTime()) / (1000 * 60 * 60)
    const absoluteHours = Math.floor(hoursRemaining)
    if (absoluteHours < 0) return 'NA'

    const minutesRemaining = (hoursRemaining - absoluteHours) * 60
    const absoluteMinutes = Math.floor(minutesRemaining)
    if (absoluteMinutes < 0) return 'NA'

    const secondsRemaining = (minutesRemaining - absoluteMinutes) * 60
    const absoluteSeconds = Math.floor(secondsRemaining)
    if (absoluteSeconds < 0) return 'NA'

    if (hoursRemaining > 1) {
      return `${absoluteHours}h:${absoluteMinutes}m`
    } else if (minutesRemaining > 1) {
      return `${absoluteMinutes}m:${absoluteSeconds}s`
    } else {
      return `${absoluteSeconds}s`
    }
  }).current

  const isPowerActivated = isPowerActive && new Date(powerUpEndTime).getTime() > new Date().getTime()
  const remainingPowerUpCount = totalPowerUpCount - powerUpUsedCount
  return (
    gameState?.userSeated && !(gameState?.isPracticeGame || gameState?.isZoomGame || gameState?.isTourney) && (aicActiveMember || isPowerActivated) && <View style={styles.MenuOptionsContainer}>
      <View style={styles.PowerUpContainer}>
        <View style={styles.PowerUpInfoContainer}>
          <View style={styles.PowerUpHeaderContainer}>
            <CustomImage contentFit={'contain'} source={getImage('aic_member_icon')} style={styles.AICIcon} />
            <CustomFastText style={styles.PowerUpHeader}>Power-Up</CustomFastText>
          </View>
          <View style={styles.PowerUpInfo}>
            <CustomFastText style={styles.PowerUpInfoText}>{remainingPowerUpCount}/{totalPowerUpCount}</CustomFastText>
            <View style={styles.PowerUpBars}>
              {Array.from(Array(totalPowerUpCount).keys()).map(number => <View key={number} style={[styles.PowerUpBar, number < remainingPowerUpCount && styles.ActivePowerUpBar]} />)}
            </View>
          </View>
        </View>
        <CustomTouchableOpacity disabled={isPowerActivated || !remainingPowerUpCount} activeOpacity={1} onPress={activatePowerUp} style={[styles.PowerUpActionContainer, isPowerActivated && styles.RemainingTimeActionContainer]}>
          {!isPowerActivated
            ? <View style={styles.ActivateContainer}>
              <CustomImage source={getImage('aic_power_up_icon')} contentFit={'contain'} style={styles.PowerUpIcon} />
              <CustomFastText style={[styles.ActivateText, !remainingPowerUpCount && styles.DeactivateText]}>Activate</CustomFastText>
            </View>
            : <View style={styles.RemainingTimeContainer}>
              <CustomFastText style={styles.RemainingText}>Ends In</CustomFastText>
              <View style={styles.RemainingTimeBlock}>
                <Icon name={'clock-processing'} size={10} color={colors.palette.orangeE5B} />
                <CustomFastText style={styles.RemainingTime}>{getEndTime(powerUpEndTime)}</CustomFastText>
              </View>
            </View>}
        </CustomTouchableOpacity>
        <CustomImage style={styles.PowerUpContainerBackground} source={getImage('aic_power_up_info_background')} contentFit={'fill'} />
      </View>
    </View>
  )
}

export const ActivatePowerUpPopUp = ({ handleProceed, onCancel, powerUpHours }) => (
  <View style={styles.ParentContainer}>
    <CustomImage style={styles.AICInfoPopupBackground} resizeMode={'contain'} source={getImage('aic_info_popup_background')} />
    <View style={styles.HeaderContainer}>
      <CustomImage contentFit={'contain'} source={getImage('aic_power_up_icon')} style={styles.PowerUpInfoIcon} />
      <CustomFastText style={styles.PowerUpPopUpHeader}>{'Activate Power-Up'}</CustomFastText>
    </View>
    <View style={styles.PopUpContainer}>
      <CustomFastText style={styles.PowerUpSubHeader}>Are You Ready to Power-Up?</CustomFastText>
      <CustomFastText style={styles.PowerUpDescription}>Confirm to activate Power-up and enjoy boosted Cashback for the next {powerUpHours} hours</CustomFastText>
    </View>
    <View style={styles.Buttons}>
      <CustomTouchableOpacity style={styles.ConfirmButton} onPress={onCancel}>
        <CustomFastText style={styles.ButtonText}>Cancel</CustomFastText>
      </CustomTouchableOpacity>
      <CustomTouchableOpacity style={[styles.ConfirmButton, styles.Proceed]} onPress={handleProceed}>
        <CustomFastText style={styles.ButtonText}>Confirm</CustomFastText>
      </CustomTouchableOpacity>
    </View>
  </View>
)

const PokerModalMenuComponent: React.FunctionComponent<PokerModalMenuComponentProps> = memo((props) => {
  const { activeTable, hide, settingsRef, themeRef, topUpRef, commonModalRef, componentsRef, gameState } = props

  const navigation = useNavigation()
  const store = useStores()
  const authDetails = store.AuthStore
  const [itemsList, setActiveItems] = useState<ItemType[]>([])

  const {
    learnVideoConfig = { videoUrlEn: '', videoAspectRatio: 0.46 },
    gameTableConfig = { showStraddleInMenu: false, chipsOffloadEnabled: false },
    splashThePotConfig = { isSplashEnabled: false }
  } = store.AppStaticConfigStore

  const sitOutImageRef = useRef<CustomImageRef>(null)
  const straddleImageRef = useRef<CustomImageRef>(null)
  const ritImageRef = useRef<CustomImageRef>(null)
  const [autoOffloadChecked, setAutoOffloadChecked] = useState<boolean>(gameState?.removeChips)

  const tourneyOptionRef = useRef<Array<{ view: View | null; image: CustomImageRef | null }>>(
    topRanks.map(() => ({ view: null, image: null }))
  ).current

  const setAutoReBuy = (value: boolean, isDoubleReBuy: boolean): void => {
    if (isDoubleReBuy) {
      gameState.setGameState({ gameOptionAutoDoubleReBuyChecked: value })
    } else {
      gameState.setGameState({ gameOptionAutoReBuyChecked: value })
    }

    if (activeTable.newGameEngine)
      activeTable.c.autoReBuyUserChips(value && !isDoubleReBuy, value && isDoubleReBuy, true)
    else
      activeTable.c.setAutoRebuy(value ? 1 : 0, isDoubleReBuy)
  }

  const setAutoAddOn = (value: boolean): void => {
    gameState.setGameState({ gameOptionAutoAddOnChecked: !gameState?.gameOptionAutoAddOnChecked })
    activeTable.c.setAutoAddOn(value ? 1 : 0)
  }

  const tourneyOptionsListRef = [
    {
      name: 'Auto Re-buy',
      onPress: (): void => {
        const isActive = !gameState?.gameOptionAutoReBuyChecked
        store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
        tourneyOptionRef[0].image?.setNativeProps({ style: isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
        setAutoReBuy(isActive, false)
      }
    },
    {
      name: 'Auto 2x Re-buy',
      onPress: (): void => {
        const isActive = !gameState?.gameOptionAutoDoubleReBuyChecked
        store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
        tourneyOptionRef[1].image?.setNativeProps({ style: isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
        setAutoReBuy(isActive, true)
      }
    },
    {
      name: 'Auto Add-on',
      onPress: (): void => {
        const isActive = !gameState?.gameOptionAutoAddOnChecked
        store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
        tourneyOptionRef[2].image?.setNativeProps({ style: isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
        setAutoAddOn(isActive)
      }
    }
  ]

  const updateActiveItems = (index: number): void => {
    const copyList: ItemType[] = [...itemsList]
    copyList[index].isActive = !itemsList[index].isActive
    setActiveItems(copyList)
  }

  const onPressUserInfo = async (): Promise<void> => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    PokerGameUtils.handleProfile()
  }

  const goBack = (): void => {
    PokerGameUtils.goBackFromTable(gameState)
  }

  const onThemeSettingsPress = async (): Promise<void> => {
    hide()
    let customPreviewImageSource = null
    if (gameState?.isAllInFold) customPreviewImageSource = images.image_desk_tourney_aof
    else if (gameState?.isZoomGame) customPreviewImageSource = images.image_desk_tourney_zoom
    else if (gameState?.isFinalGame) customPreviewImageSource = tableDesks[`tourneyDesk${gameState?.finalTableThemeId || 0}`]
    else if (gameState?.tableThemeId) customPreviewImageSource = tableDesks[`tourneyDesk${gameState?.tableThemeId}`]

    const themeConfig = {
      themeEnabled: !gameState?.isFinalGame && !gameState?.tableThemeId && !gameState?.isAllInFold && !gameState.isZoomGame,
      cardEnabled: true,
      cardBackEnabled: true,
      customPreviewImageSource
    }
    trackCustomEventFirebase(TRACK_EVENTS.GAME_MENU_THEME_SETTINGS_CLICKED, store.AuthStore, {
      miniGameTypeId: activeTable?.gameId,
      bigBlind: gameState?.gameBigBlind,
      gameNumberOfSeats: gameState?.gameNumberOfSeats,
      isFreeRollTourney: gameState?.isFreeRollTourney,
      isPracticeGame: gameState?.isPracticeGame,
      isPrivateTable: gameState?.isPrivateTable,
      isSng: gameState?.isSng,
      isTournament: gameState?.isTourney
    })
    await delay(MODAL_CLOSING_DURATION)
    themeRef.current?.show(themeConfig)
  }

  const hideCommonModal = (): void => {
    commonModalRef.current?.hide()
  }

  const onInfoIconPress = (messageKey: string, headerKey: string): void => {
    commonModalRef.current?.show({
      message: translate(messageKey),
      header: translate(headerKey),
      buttons: [{ label: 'Okay', handler: hideCommonModal }]
    })
  }

  const leaveSeatHandler = (): void => {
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

  const exitTableHandler = (): void => {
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

  const onLeaveSeatPress = async (): Promise<void> => {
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

  const onTableSettingsPress = async (): Promise<void> => {
    hide()
    trackEventCleverTap(TRACK_EVENTS.GAME_MENU_SETTINGS_CLICKED, store.AuthStore, {
      miniGameTypeId: activeTable?.gameId,
      bigBlind: gameState?.gameBigBlind,
      gameNumberOfSeats: gameState?.gameNumberOfSeats,
      isFreeRollTourney: gameState?.isFreeRollTourney,
      isPracticeGame: gameState?.isPracticeGame,
      isPrivateTable: gameState?.isPrivateTable,
      isSng: gameState?.isSng,
      isTournament: gameState?.isTourney
    })
    await delay(MODAL_CLOSING_DURATION)
    settingsRef.current?.show()
  }

  const onTopUpPress = async (): Promise<void> => {
    hide()
    trackCustomEventFirebase(TRACK_EVENTS.GAME_MENU_TOPUP_CLICKED, store.AuthStore, {
      miniGameTypeId: activeTable?.gameId,
      bigBlind: gameState?.gameBigBlind,
      gameNumberOfSeats: gameState?.gameNumberOfSeats,
      isFreeRollTourney: gameState?.isFreeRollTourney,
      isPracticeGame: gameState?.isPracticeGame,
      isPrivateTable: gameState?.isPrivateTable,
      isSng: gameState?.isSng,
      isTournament: gameState?.isTourney
    })
    await delay(MODAL_CLOSING_DURATION)
    topUpRef.current?.show(gameState)
  }

  const reBuy = (): void => {
    hide()
    if (store.AppStateStore.shouldShowRGModal()) {
      store.AppStateStore.showRGModal(true, undefined, gameState.gameSmallBlind, gameState.gameBigBlind, gameState.gameId)
      return
    }
    activeTable?.c.reBuyAvailability(gameState?.userSeatId)
  }

  const onGoBackToLobby = async (): Promise<void> => {
    if (activeTable?.roomId.includes?.('Zoom-buy-in-')) {
      exitTableHandler()
    } else {
      hide()
      await delay(MODAL_CLOSING_DURATION)
      goBack()
    }
  }

  const onExitTablePress = async (): Promise<void> => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    try {
      Device.isFree && trackEventCleverTap(TRACK_EVENTS.EXIT_TABLE, store.AuthStore, {
        GameTypeId: activeTable?.gameId,
        GameType: activeTable?.gameType,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney
      }, true, true)
    } catch (error) {
      Logger.log(error)
    }
    const userSeated = gameState?.userSeated
    if (userSeated) {
      commonModalRef.current?.show({
        message: translate('pokerTable.exitTableInfoMessage'),
        note: translate(gameState.isZoomGame ? 'pokerTable.leaveSeatInfoNoteSwitch' : 'pokerTable.leaveSeatInfoNote'),
        buttons: [
          {
            label: 'Understood',
            handler: exitTableHandler,
            debounceDelay: DEBOUNCE_DELAY,
            customStyle: { backgroundColor: colors.palette.green04 }
          },
          { label: 'Cancel', handler: hideCommonModal }
        ]
      })
    } else {
      exitTableHandler()
    }
  }

  const cashierHandler = async (): Promise<void> => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    PokerGameUtils.handleCashier()
  }

  const onLeaderboardPress = (): void => {
    hide()
    trackCustomEventFirebase(TRACK_EVENTS.GAME_MENU_LEADERBOARD_CLICKED, store.AuthStore, {
      miniGameTypeId: activeTable?.gameId,
      bigBlind: gameState?.gameBigBlind,
      gameNumberOfSeats: gameState?.gameNumberOfSeats,
      isFreeRollTourney: gameState?.isFreeRollTourney,
      isPracticeGame: gameState?.isPracticeGame,
      isPrivateTable: gameState?.isPrivateTable,
      isSng: gameState?.isSng,
      isTournament: gameState?.isTourney
    })
    navigation.navigate('Leaderboards', {
      screen: 'Cash',
      goBackRouteParams: { openTableIds: null },
      goBackRoute: 'PokerTableMain'
    })
  }

  useEffect(() => {
    const itemsForCheckboxList: ItemType[] = []
    if (gameState?.userSeated) {
      if (isOFC) {
        itemsForCheckboxList.push({ name: 'Exit Next Hand', isActive: false }, { name: 'Auto Ready', isActive: false })
      }
      setActiveItems(itemsForCheckboxList)
    }
  }, [])

  const toggleRit = (): void => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    gameState.setGameState({ gameOptionRitChecked: !gameState?.gameOptionRitChecked })
    ritImageRef.current?.setNativeProps({ style: gameState?.gameOptionRitChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    activeTable.c.setRit(gameState?.gameOptionRitChecked)
  }

  const toggleStraddle = (): void => {
    if (gameState?.isSitOut || !gameState?.userInGame) return
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    gameState.setGameState({ gameOptionStraddleChecked: !gameState?.gameOptionStraddleChecked })
    straddleImageRef.current?.setNativeProps({
      style: gameState?.gameOptionStraddleChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage
    })
    activeTable.c.setStraddle(gameState?.gameOptionStraddleChecked, true)
  }

  const toggleAutoOffload = (): void => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    setAutoOffloadChecked(!autoOffloadChecked)
    activeTable.c.offloadUserChipsNew(!gameState?.removeChips, null)
    gameState.setGameState({ removeChips: !gameState?.removeChips })
  }

  const updateStepAwayData = (): void => {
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
          style: gameState?.gameOptionAutoDoubleReBuyChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage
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
        style: gameState?.gameOptionStraddleChecked && !gameState?.isSitOut ? styles.CheckBoxActiveImage : styles.CheckBoxImage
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

  const handleOpenRemoveChipsModal = (): void => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    hide()
    activeTable.c?.fireAnimationEvent('table-show-remove-chips', {})
  }

  const onSplashThePotPress = (): void => {
    hide()
    PokerGameUtils.showInfoPopup(componentsRef, null, store.PokerTables.activeTable as PokerTableType, InfoType.SPLASH_THE_POT)
  }

  const onRunOnMultipleTimesPress = (): void => {
    hide()
    PokerGameUtils.showInfoPopup(componentsRef, null, store, store.PokerTables.activeTable as PokerTableType, InfoType.RUN_IT_MULTIPLE_TIMES)
  }

  const onPressAddCash = useRef(async () => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    PokerGameUtils.handleAddCash(EVENT_INITIATIONS.HEADER_ADD_CASH)
  }).current

  const onTourneyItemPress = (item: { onPress: FunctionType }): void => {
    if (store.AppStateStore.shouldShowRGModal()) {
      store.AppStateStore.showRGModal(true, undefined, gameState.gameSmallBlind, gameState.gameBigBlind, gameState.gameId)
      hide()
      return
    }

    item?.onPress?.()
  }

  const activatePowerUp = (): void => {
    hide()

    const bottomSheetId = 'activate-power-up'

    const onCancel = () => {
      store.ToasterStore.removeBottomSheetDialog(bottomSheetId)
      trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_POWERUP_MODAL_CLICKED, store.AuthStore, {
        cta: 'cancel'
      })
    }

    const handleProceed = async () => {
      onCancel()
      trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_POWERUP_MODAL_CLICKED, store.AuthStore, {
        cta: 'proceed'
      })
      const data = await store.AICStore.postAicPowerUp()
      if (data?.isPowerActive) {
        activeTable.c?.fireAnimationEvent('table-aic-self-power-up', {})
      }
    }

    const bottomSheetData = {
      id: bottomSheetId,
      header: '',
      message: '',
      children: <ActivatePowerUpPopUp onCancel={onCancel} handleProceed={handleProceed} powerUpHours={store.AppStaticConfigStore?.aicConfig?.powerUpHours} />,
      snapPoints: [240],
      backgroundStyle: styles.BottomSheetBackgroundStyle,
      animationConfigs: { duration: 300 },
      containerStyle: styles.BottomSheetContainerStyle,
      handleComponent: null
    }
    store?.ToasterStore.showBottomSheetDialog(bottomSheetData)

    trackEventCleverTap(TRACK_EVENTS.GAME_MENU_POWERUP_ACTIVATE_CLICKED, store.AuthStore, {
      list_type: getGameListType(gameState),
      game_type: GameVariants[gameState?.gameId],
      big_blind: gameState?.gameBigBlind,
      min_buyin: gameState?.gameMinBuyIn,
      max_buyin: gameState?.gameMaxBuyIn
    })
  }

  return (
    <View style={styles.Container}>
      <CustomTouchableOpacity style={styles.UserInfoContainer} onPress={onPressUserInfo}>
        <View style={styles.UserDetails}>
          <IconAvatar
            style={styles.AvatarImage}
            icon={authDetails.avatarImage}
            showRing={true}
            activeAvatar={authDetails.activeAvatar}
            avatarExternalImage={authDetails.avatarExternalImage}
          />
          <CustomText style={styles.UserNickname}>{authDetails.userNickname}</CustomText>
        </View>
        <Icon name={'more-arrow'} color={colors.palette.gray} size={12} />
      </CustomTouchableOpacity>

      <ScrollView {...props}>
        {!!store.AppStaticConfigStore?.aicConfig?.isAicEnabledForTable && <PowerUpActivationContainer gameState={gameState} allInClubData={store.AICStore.aicMemberData} activatePowerUp={activatePowerUp} />}
        <View style={styles.MenuOptionsContainer}>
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
          {gameState?.userSeated && !gameState?.isTourney && !activeTable?.isTableAllInFold
            ? (
              <CustomTouchableOpacity
                testID="game-table-menu-top-up-button"
                onPress={onTopUpPress}
                style={styles.Button}
                debounceDelay={DEBOUNCE_DELAY}
              >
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

          {gameState?.isTourney && gameState?.gameReBuyAllowed
            ? (
              <CustomTouchableOpacity onPress={reBuy} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
                <Icon name={'table-rebuy'} color={colors.palette.white} size={20} />
                <CustomText style={styles.MenuItemText}>Rebuy</CustomText>
              </CustomTouchableOpacity>
            )
            : null}

          {store.PokerTables.openTables.length
            ? (
              <>
                <CustomTouchableOpacity
                  testID="game-table-menu-table-settings-button"
                  onPress={onTableSettingsPress}
                  style={styles.Button}
                  debounceDelay={DEBOUNCE_DELAY}
                >
                  <Icon name={'table-drawer-table-settings'} color={colors.palette.white} size={20} />
                  <CustomText style={styles.MenuItemText}>Table Settings</CustomText>
                </CustomTouchableOpacity>

                <CustomTouchableOpacity
                  testID="game-table-menu-table-themes-button"
                  onPress={onThemeSettingsPress}
                  style={styles.Button}
                  debounceDelay={DEBOUNCE_DELAY}
                >
                  <Icon name={'table-drawer-table-themes'} color={colors.palette.white} size={20} />
                  <CustomText style={styles.MenuItemText}>Table Themes</CustomText>
                </CustomTouchableOpacity>
              </>
            )
            : null}
        </View>
        {gameState?.userSeated
          ? (
            <View style={styles.MenuOptionsContainer}>
              <CustomTouchableOpacity onPress={updateStepAwayData} style={styles.DrawerRowContainer}>
                <View style={styles.RightRowContainer}>
                  <Icon name={'table-step-away'} color={colors.palette.white} size={20} />
                  <CustomText style={styles.MenuItemText}>Sitout Next Hand</CustomText>
                </View>
                <CustomImage ref={sitOutImageRef} style={styles.CheckBoxImage} source={images.image_checkbox} />
              </CustomTouchableOpacity>

              {gameTableConfig?.showStraddleInMenu && gameState?.gameStraddleAllowed && !gameState?.isSitOut && gameState?.userInGame && (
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

              {gameState?.isTourney
                ? tourneyOptionsListRef.map((item, index) => (
                  <CustomTouchableOpacity
                    key={item.name}
                    ref={(ref) => {
                      tourneyOptionRef[index].view = ref
                    }}
                    onPress={() => onTourneyItemPress(item)}
                    style={styles.DrawerRowContainer}
                  >
                    <View style={styles.RightRowContainer}>
                      <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
                      <CustomText style={styles.MenuItemText}>{item.name}</CustomText>
                    </View>
                    <CustomImage
                      ref={(ref) => {
                        tourneyOptionRef[index].image = ref
                      }}
                      style={styles.CheckBoxImage}
                      source={images.image_checkbox}
                    />
                  </CustomTouchableOpacity>
                ))
                : null}

              {!store?.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled && !gameState?.isTourney && !gameState?.gameRitAllowed && !activeTable?.isTableAllInFold && (
                <CustomTouchableOpacity onPress={toggleRit} style={styles.DrawerRowContainer}>
                  <View style={styles.RightRowContainer}>
                    <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
                    <CustomText style={styles.MenuItemText}>Run it Twice</CustomText>
                  </View>
                  <CustomImage ref={ritImageRef} style={styles.CheckBoxImage} source={images.image_checkbox} />
                </CustomTouchableOpacity>
              )}

              {itemsList.map((item, index) => (
                <CustomTouchableOpacity onPress={() => updateActiveItems(index)} key={`item-${index}`} style={styles.DrawerRowContainer}>
                  <View style={styles.RightRowContainer}>
                    <Icon name={'table-drawer-re-buy'} color={colors.palette.white} size={20} />
                    <CustomText style={styles.MenuItemText}>{item.name}</CustomText>
                  </View>
                  <CustomImage style={item.isActive ? styles.CheckBoxActiveImage : styles.CheckBoxImage} source={images.image_checkbox} />
                </CustomTouchableOpacity>
              ))}

              {activeTable?.isTableAllInFold && (
                <CustomTouchableOpacity onPress={handleOpenRemoveChipsModal} style={styles.DrawerRowContainer} debounceDelay={DEBOUNCE_DELAY}>
                  <View style={styles.RightRowContainer}>
                    <CustomImage source={images.image_remove_chips} style={styles.RemoveChipsImage} />
                    <CustomText style={styles.MenuItemText}>Offload Chips</CustomText>
                  </View>
                </CustomTouchableOpacity>
              )}

              {activeTable?.newGameEngine && !activeTable?.isPracticeTable && !activeTable?.isPrivateTable && gameTableConfig.chipsOffloadEnabled && !gameState?.isTourney && (
                <CustomTouchableOpacity onPress={toggleAutoOffload} style={styles.DrawerRowContainer}>
                  <View style={styles.RightRowContainer}>
                    <View style={styles.ChipsOffloadIconContainer}>
                      <Icon name="topup" size={24} color={colors.palette.whiteFF} />
                      <Icon name="topup-down-arrow" style={styles.TopUpArrow} size={8} color={colors.palette.whiteFF} />
                    </View>
                    <CustomText style={styles.MenuItemText}>Auto Offload</CustomText>
                  </View>
                  <CustomImage style={autoOffloadChecked ? styles.CheckBoxActiveImage : styles.CheckBoxImage} source={images.image_checkbox} />
                </CustomTouchableOpacity>
              )}
            </View>
          )
          : null}

        {gameState?.userSeated && !activeTable?.isTourney && activeTable?.newGameEngine && !activeTable?.isPracticeTable && !activeTable?.isPrivateTable && <View style={styles.MenuOptionsContainer}>
          {(store?.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled && !gameState?.isTourney && activeTable?.newGameEngine && gameState?.userSeated && !gameState.isPracticeGame && !activeTable?.isPrivateTable && !activeTable?.isTableAllInFold)
            ? (
              <CustomTouchableOpacity onPress={onRunOnMultipleTimesPress} style={styles.DrawerRowContainer} debounceDelay={DEBOUNCE_DELAY}>
                <View style={styles.RightRowContainer}>
                  <Icon name={'run-it-multiple-times'} color={colors.palette.white} size={20} />
                  <CustomText style={styles.MenuItemText}>Run It Multiple Times</CustomText>
                </View>
              </CustomTouchableOpacity>
            )
            : null}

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
        </View>}

        {store.PokerTables.openTables.length
          ? (
            <View style={styles.MenuOptionsContainer}>
              <CustomTouchableOpacity onPress={onExitTablePress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
                <Icon name={'table-drawer-exit'} color={colors.palette.white} size={20} />
                <CustomText style={styles.MenuItemText}>{gameState?.isZoomGame ? 'Leave and Exit Table' : 'Exit Table'}</CustomText>
              </CustomTouchableOpacity>
            </View>
          )
          : null}
      </ScrollView>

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
  gameState: GameState | ObjectType
  activeTable: PokerTableType | null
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
  const gameMenuModalRef = useRef<SwipeModalRef>(null)
  const [menuData, setMenuData] = useState<MenuDataInterface>(InitialMenuData)

  const show = useRef(() => {
    const currentlyActiveTable = store.PokerTables.activeTable as PokerTableView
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

PokerModalMenu.displayName = 'PokerModalMenu'
