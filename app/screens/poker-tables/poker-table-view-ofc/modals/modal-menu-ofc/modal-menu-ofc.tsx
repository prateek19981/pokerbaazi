import React, { forwardRef, memo, MutableRefObject, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { Logger } from '@services'
import {
  CustomFastText,
  CustomImage,
  CustomImageRef,
  CustomTouchableOpacity,
  Divider,
  GestureScrollView,
  HeaderAddCashButton,
  Icon,
  IconAvatar,
  ModalType,
  SwipeModal
} from '@components'
import { PokerTableType, useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { AppHaptics, delay, Device, EVENT_INITIATIONS, getGameListType, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { ActivatePowerUpPopUp, PowerUpActivationContainer, SettingsRef, ThemeConfigData } from '../../../poker-modals'
import { PokerGameUtils } from '../../../poker-table-main/utils'
import { styles } from './modal-menu-ofc.styles'
import { getImage } from '@assets'
import { GameVariants } from '@constants'

const MODAL_CLOSING_DURATION = 200

interface ModalMenuOFCComponentProps {
  activeTable: any
  hide: () => void
  settingsRef: MutableRefObject<SettingsRef>
  themeRef: MutableRefObject<{ show: (themeConfig: any) => void }>
  commonModalRef: MutableRefObject<{ show: (arg?: any) => void; hide: () => void }>
  ofcHandHistoryRef: any
  ofcRulesRef: any
  gameState: any
}

const DEBOUNCE_DELAY = 1000

const ModalMenuOFCComponent: React.FunctionComponent<ModalMenuOFCComponentProps> = memo((props) => {
  const { activeTable, hide, settingsRef, themeRef, commonModalRef, ofcHandHistoryRef, ofcRulesRef, gameState } = props

  const store = useStores()
  const authDetails = store.AuthStore

  const sitOutImageRef = useRef<CustomImageRef>(null)
  const exitNextHandImageRef = useRef<CustomImageRef>(null)
  const autoReadyImageRef = useRef<CustomImageRef>(null)
  const { ofcHowToPlayVideoUrl } = store.AppStaticConfigStore.ofcGameConfig || {}

  const handleExitNextHand = () => {
    const checked = !gameState.exitNextHand
    const success = activeTable.c?.quit?.(false, checked)

    if (success) {
      exitNextHandImageRef.current?.setNativeProps({
        style: checked ? styles.CheckBoxActiveImage : styles.CheckBoxImage
      })
    }
  }

  const handleAutoReady = () => {
    const checked = !gameState.autoReady
    const success = activeTable.c?.autoReadyToggleRequest?.(checked, gameState.userSeatId)
    if (success) {
      autoReadyImageRef.current?.setNativeProps({
        style: checked ? styles.CheckBoxActiveImage : styles.CheckBoxImage
      })
    }
  }

  const onPressUserInfo = useRef(async () => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    PokerGameUtils.handleProfile()
  }).current

  const goBack = (): void => {
    PokerGameUtils.goBackFromTable(gameState)
  }

  const onThemeSettingsPress = async (): Promise<void> => {
    hide()
    const themeConfig: ThemeConfigData = {
      themeEnabled: false,
      cardEnabled: true,
      cardBackEnabled: false,
      customPreviewImageSource: getImage('background_ofc_1'),
      isOFC: true
    }
    trackCustomEventFirebase(TRACK_EVENTS.GAME_MENU_THEME_SETTINGS_CLICKED, store.AuthStore, {
      gameType: gameState.gameType,
      buyIn: gameState.gameMaxBuyIn,
      isOFC: true
    })
    await delay(MODAL_CLOSING_DURATION)
    themeRef.current?.show(themeConfig)
  }

  const hideCommonModal = (): void => {
    commonModalRef.current?.hide()
  }

  const onTableSettingsPress = async (): Promise<void> => {
    hide()
    trackEventCleverTap(TRACK_EVENTS.GAME_MENU_SETTINGS_CLICKED, store.AuthStore, {
      gameType: gameState.gameType,
      buyIn: gameState.gameMaxBuyIn,
      isOFC: true
    })
    await delay(MODAL_CLOSING_DURATION)
    if (settingsRef?.current) {
      settingsRef.current.show(store.PokerTables?.activeTable as PokerTableType)
    }
  }

  const exitTableHandler = async (): Promise<void> => {
    hideCommonModal()
    await delay(MODAL_CLOSING_DURATION)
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

  const onGoBackToLobby = async (): Promise<void> => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    goBack()
  }

  const onExitTablePress = async (): Promise<void> => {
    hide()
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
    await delay(MODAL_CLOSING_DURATION)
    const userSeated = gameState?.userSeated
    if (userSeated) {
      if (commonModalRef?.current) {
        commonModalRef.current.show({
          message: translate('pokerTable.exitTableInfoMessage'),
          note: translate('pokerTable.leaveSeatInfoNote'),
          buttons: [
            {
              label: 'Okay',
              handler: exitTableHandler,
              debounceDelay: DEBOUNCE_DELAY,
              customStyle: { backgroundColor: colors.palette.green04 }
            },
            { label: 'Cancel', handler: hideCommonModal }
          ]
        })
      }
    } else {
      exitTableHandler()
    }
  }

  const cashierHandler = async (): Promise<void> => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    PokerGameUtils.handleCashier()
  }

  const handleSitoutNextHand = (): void => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const sitOut = !gameState?.sitOutNextHand
    sitOutImageRef.current?.setNativeProps({ style: sitOut ? styles.CheckBoxActiveImage : styles.CheckBoxImage })
    activeTable?.connector?.sitOut?.(gameState.userSeatId, sitOut, false) //fix for NGEB-6031
  }

  const onPressAddCash = useRef(async () => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    PokerGameUtils.handleAddCash(EVENT_INITIATIONS.HEADER_ADD_CASH)
  }).current

  const onOFPRewardsPress = useRef(async () => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    PokerGameUtils.handleOFPRewards(EVENT_INITIATIONS.TABLE_MENU)
  }).current

  const onPressHowToPlay = useRef(async () => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    PokerGameUtils.handleOFPHowToPlay(EVENT_INITIATIONS.TABLE_MENU, ofcHowToPlayVideoUrl)
  }).current

  const onOFPHandHistoryPress = useRef(async () => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    ofcHandHistoryRef?.current?.show()
  }).current

  const onOFPRulesPress = useRef(async () => {
    hide()
    await delay(MODAL_CLOSING_DURATION)
    ofcRulesRef?.current?.show()
  }).current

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
      if (data) {
        activeTable.c?.fireAnimationEvent('table-aic-self-power-up', {})
      }
    }

    const bottomSheetData = {
      id: bottomSheetId,
      header: '',
      message: '',
      children: <ActivatePowerUpPopUp onCancel={onCancel} handleProceed={handleProceed} powerUpHours={store.AppStaticConfigStore?.aicConfig?.table?.powerUpHours} />,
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
        <IconAvatar style={styles.AvatarImage} icon={authDetails.avatarImage} showRing={true} />
        <View style={styles.UserDetails}>
          <CustomFastText style={styles.UserNickname}>{authDetails.userNickname}</CustomFastText>
        </View>
        <View style={styles.ProfileArrow}>
          <Icon name={'more-arrow'} color={colors.palette.white} size={16} />
        </View>
      </CustomTouchableOpacity>

      <Divider style={styles.Divider} />

      <GestureScrollView>
        {store.AppStaticConfigStore?.aicConfig?.table?.enabled &&
          (store.AICStore.aicMemberData.aicActiveMember ||
            (store.AICStore.aicMemberData?.isPowerActive &&
              new Date(store.AICStore.aicMemberData?.powerUpEndTime).getTime() > Date.now()
            )) &&
            gameState?.userSeated &&
            !gameState?.isPracticeGame && <>
          <View style={styles.PowerUpContainer}>
            <PowerUpActivationContainer gameState={gameState} allInClubData={store.AICStore.aicMemberData} activatePowerUp={activatePowerUp} />
          </View>
          <Divider style={styles.Divider} />
        </>}

        <CustomTouchableOpacity onPress={onGoBackToLobby} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
          <Icon name={'table-drawer-back-to-lobby'} color={colors.palette.white} size={20} />
          <CustomFastText style={styles.MenuItemText}>Back to Lobby</CustomFastText>
        </CustomTouchableOpacity>

        {gameState?.userSeated
          ? (
            <>
              <CustomTouchableOpacity onPress={handleSitoutNextHand} style={styles.DrawerRowContainer}>
                <View style={styles.RightRowContainer}>
                  <Icon name={'sitout-next-hand'} color={colors.palette.white} size={20} />
                  <CustomFastText style={styles.MenuItemText}>Sitout Next Hand</CustomFastText>
                </View>
                <CustomImage
                  ref={sitOutImageRef}
                  style={gameState?.sitOutNextHand ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                  source={images.image_checkbox}
                />
              </CustomTouchableOpacity>
              <CustomTouchableOpacity onPress={handleExitNextHand} key="item-exit-next-hand" style={styles.DrawerRowContainer}>
                <View style={styles.RightRowContainer}>
                  <Icon name="exit-next-hand" color={colors.palette.white} size={21} />
                  <CustomFastText style={styles.MenuItemText}>Exit Next Hand</CustomFastText>
                </View>
                <CustomImage
                  ref={exitNextHandImageRef}
                  style={gameState.exitNextHand ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                  source={images.image_checkbox}
                />
              </CustomTouchableOpacity>
              <CustomTouchableOpacity onPress={handleAutoReady} key="item-auto-ready" style={styles.DrawerRowContainer}>
                <View style={styles.RightRowContainer}>
                  <Icon name="tick-icon" color={colors.palette.white} size={20} />
                  <CustomFastText style={styles.MenuItemText}>Auto Ready</CustomFastText>
                </View>
                <CustomImage
                  ref={autoReadyImageRef}
                  style={gameState.autoReady ? styles.CheckBoxActiveImage : styles.CheckBoxImage}
                  source={images.image_checkbox}
                />
              </CustomTouchableOpacity>
            </>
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
                <CustomFastText style={styles.MenuItemText}>Table Settings</CustomFastText>
              </CustomTouchableOpacity>

              <CustomTouchableOpacity
                testID="game-table-menu-table-themes-button"
                onPress={onThemeSettingsPress}
                style={styles.Button}
                debounceDelay={DEBOUNCE_DELAY}
              >
                <Icon name={'table-drawer-table-themes'} color={colors.palette.white} size={20} />
                <CustomFastText style={styles.MenuItemText}>Table Themes</CustomFastText>
              </CustomTouchableOpacity>
            </>
          )
          : null}
        <CustomTouchableOpacity testID="game-table-how-to-play-ofp" onPress={onOFPHandHistoryPress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
          <CustomImage style={styles.IconImage} source={getImage('hand_history_white_outline')} />
          <CustomFastText style={styles.MenuItemText}>Hand History</CustomFastText>
        </CustomTouchableOpacity>

        {PokerGameUtils.showMenuRewardsOFC(gameState)
          ? (
            <CustomTouchableOpacity onPress={onOFPRewardsPress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
              <CustomImage style={styles.IconImage} source={getImage('gift_white_outline')} />
              <CustomFastText style={styles.MenuItemText}>OFP Rewards</CustomFastText>
            </CustomTouchableOpacity>
          )
          : null}

        <CustomTouchableOpacity
          testID="game-table-how-to-play-ofp"
          onPress={onPressHowToPlay}
          style={styles.Button}
          debounceDelay={DEBOUNCE_DELAY}
        >
          <CustomImage style={styles.IconImage} source={getImage('play_white_outline')} />
          <CustomFastText style={styles.MenuItemText}>Video Tutorial</CustomFastText>
        </CustomTouchableOpacity>

        <CustomTouchableOpacity
          testID="game-table-rules-ofp"
          onPress={onOFPRulesPress}
          style={styles.Button}
          debounceDelay={DEBOUNCE_DELAY}
        >
          <CustomImage style={styles.IconImage} source={getImage('info_white_outline')} />
          <CustomFastText style={styles.MenuItemText}>OFP Rules</CustomFastText>
        </CustomTouchableOpacity>

        <Divider style={styles.Divider} />

        {store.PokerTables.openTables.length
          ? (
            <CustomTouchableOpacity onPress={onExitTablePress} style={styles.Button} debounceDelay={DEBOUNCE_DELAY}>
              <Icon name={'table-drawer-exit'} color={colors.palette.white} size={20} />
              <CustomFastText style={styles.MenuItemText}>Exit Table</CustomFastText>
            </CustomTouchableOpacity>
          )
          : null}
        <Divider style={styles.Divider} />
      </GestureScrollView>
      <Divider style={styles.Divider} />
      <Divider style={styles.Divider} />
      {Device.isFull && (
        <CustomTouchableOpacity onPress={cashierHandler} style={styles.CashierButton} debounceDelay={DEBOUNCE_DELAY}>
          <CustomImage source={images.header_wallet} style={styles.CashierWalletIcon} />
          <CustomFastText style={styles.CashierText}>Wallet</CustomFastText>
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

interface ModalMenuOFCProps {
  componentsRef: SharedComponentsRef
}

interface OFCMenuDataInterface {
  isVisible: boolean
  gameState: ObjectType
  activeTable: any
}

const InitialOFCMenuData: OFCMenuDataInterface = {
  isVisible: false,
  gameState: null,
  activeTable: null
}

export const ModalMenuOFC = forwardRef((props: ModalMenuOFCProps, ref) => {
  const store = useStores()

  const { settings, theme, commonModal, ofcHandHistory, ofcRules } = props.componentsRef || {}
  const gameMenuModalRef = useRef(null)
  const [ofcMenuData, setOfcMenuData] = useState<OFCMenuDataInterface>(InitialOFCMenuData)

  const show = useRef(() => {
    store.CashierStore?.getCashierData(false, false)
    const putData: OFCMenuDataInterface = {
      isVisible: true,
      gameState: store.PokerTables.activeTable?.c?.gameState,
      activeTable: store.PokerTables.activeTable
    }
    setOfcMenuData(putData)
    gameMenuModalRef.current?.show()
  }).current

  const hide = useRef(() => {
    gameMenuModalRef.current?.hide()
  }).current

  const onModalHide = useRef(() => {
    setOfcMenuData(InitialOFCMenuData)
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!ofcMenuData.isVisible) {
    return null
  }

  return (
    <SwipeModal
      isVisible={true}
      renderContent={true}
      lazy={false}
      tag={'PokerModalOFCMainMenu'}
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
      <ModalMenuOFCComponent
        activeTable={ofcMenuData.activeTable}
        hide={hide}
        settingsRef={settings}
        themeRef={theme}
        ofcHandHistoryRef={ofcHandHistory}
        ofcRulesRef={ofcRules}
        commonModalRef={commonModal}
        gameState={ofcMenuData.gameState}
      />
    </SwipeModal>
  )
})
