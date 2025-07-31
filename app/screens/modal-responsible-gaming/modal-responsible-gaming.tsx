import { SVGS } from '@assets'
import { CustomFastText, CustomPressable, CustomText, ModalAnimation, ModalType, SwipeModal } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { deeplinkNavigate, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useState } from 'react'
import { BackHandler, Keyboard, View } from 'react-native'
import { makeStyles } from './modal-responsible-gaming-styles'
import { GameVariants } from '@constants'

enum RGErrorType {
  BLOCKED_USER = 'BLOCKED_USER',
  POKER_BREAK = 'POKER_BREAK',
  STAKE_LIMIT = 'STAKE_LIMIT'
}

export const ModalResponsibleGaming = observer(() => {
  const store = useStores()
  const { colors } = useTheme()
  const navigation = useNavigation()
  const { isDark, isVisible, bigBlind, smallBlind, miniGameType, modalType, animate = true } = store.AppStateStore?.rgConfig ?? {}
  const styles = makeStyles(colors, isDark)

  const [showModalConfig, setShowModalConfig] = useState<{ visible: boolean; animation?: ModalAnimation }>({ visible: false })

  useEffect(() => {
    const handleBackPress = (): boolean => {
      if (isVisible) {
        store?.AppStateStore?.hideRGModal()
        return true
      }
      return false
    }

    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress)

    if (isVisible) {
      setShowModalConfig({ visible: true, animation: animate ? ModalAnimation.SLIDE : ModalAnimation.NONE })
    }

    return (): void => backHandler.remove()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate, isVisible])

  if (!showModalConfig.visible) return null

  const onRevertPokerBreak = (): void => {
    navigation.navigate('PokerBreak', {
      tabName: 'Self Exclusion',
      goBackRoute: 'LobbyNavigator'
    })
    store.AppStateStore.hideRGModal()
  }

  const navigateToSetLimit = (): void => {
    navigation.navigate('RgGameLimits', {
      tabName: 'Cash Limits',
      goBackRoute: 'LobbyNavigator',
      goBackRouteParams: { openTableIds: null }
    })

    trackEventCleverTap(TRACK_EVENTS.RG_CASH_GAME_ADJUST_LIMITS_CLICKED, store.AuthStore)
    store.AppStateStore.hideRGModal()
  }

  const onChatPress = (): void => {
    deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })
  }

  const PokerBreakView = (): React.JSX.Element => {
    const isRevertDisabled = !store.AppStateStore.isRevertAllowed && store.AppStateStore.pokerBreakCount < 2
    const shouldShowButton = store.AppStateStore.isRevertAllowed || isRevertDisabled

    return (
      <View style={styles.PokerBreakContainer}>
        <SVGS.PokerBreakClock />
        <CustomText style={styles.PokerBreakTagline}>{'You\'re on a Poker Break'}</CustomText>
        <CustomText style={styles.PokerBreakTime}>{store?.AppStateStore?.pokerBreakDate}</CustomText>
        <CustomText style={styles.GamePlayDisabledTagline}>{translate('pokerTable.gameplayDisabledTagline')}</CustomText>

        <CustomPressable
          testID="revert-poker-break-button"
          disabled={isRevertDisabled}
          animated={true}
          style={[styles.BuyInButton, isRevertDisabled ? styles.BuyInButtonDisable : {}]}
          onPress={shouldShowButton ? onRevertPokerBreak : store.AppStateStore.hideRGModal}
        >
          <CustomFastText style={styles.BuyInButtonText}>
            {shouldShowButton ? translate('pokerTable.revertPokerBreak') : translate('pokerTable.ok')}
          </CustomFastText>
        </CustomPressable>
      </View>
    )
  }

  const BlockedUserView = (): React.JSX.Element => (
    <View style={styles.PokerBreakContainer}>
      <SVGS.AccountBreak />
      <CustomText style={styles.PokerBreakTagline}>{'You\'re account is blocked'} </CustomText>

      <CustomPressable testID="chat-with-support-button" animated={true} style={styles.BuyInButton} onPress={onChatPress}>
        <CustomFastText style={styles.BuyInButtonText}>{translate('pokerTable.chatWithSupport')}</CustomFastText>
      </CustomPressable>
    </View>
  )

  const StakeLimitView = (): React.JSX.Element => (
    <View style={styles.PokerBreakContainer}>
      <SVGS.AccountBreak />
      <CustomText style={styles.StakePreferencesHeader}>Responsible Gaming Alert!</CustomText>
      <CustomText style={styles.StakePreferencesSubText}>{translate('pokerTable.highStake')}</CustomText>
      <CustomPressable useRn={true} style={styles.BuyInButton} onPress={navigateToSetLimit}>
        <CustomText style={styles.BuyInButtonText}>Adjust Limits</CustomText>
      </CustomPressable>
    </View>
  )

  const renderErrorView = (errorCase: RGErrorType | null): React.JSX.Element | null => {
    switch (errorCase) {
      case RGErrorType.BLOCKED_USER:
        return <BlockedUserView />
      case RGErrorType.POKER_BREAK:
        return <PokerBreakView />
      case RGErrorType.STAKE_LIMIT:
        return <StakeLimitView />
      default:
        return null
    }
  }

  const hideModal = (): void => {
    setShowModalConfig({ visible: false })
  }

  return (
    <SwipeModal
      showHeader={false}
      isVisible={isVisible}
      animationOffset={-500}
      containerStyle={styles.ModalContainer}
      modalStyle={styles.Modal}
      onModalHide={hideModal}
      onBackdropPress={store.AppStateStore.hideRGModal}
      modalType={ModalType.REANIMATED}
      inOutAnimation={showModalConfig.animation}
      animationInDuration={300}
      animationOutDuration={100}
      loaderContainerStyle={styles.LoaderContainer}
    >
      <View style={styles.Container} onResponderRelease={() => Keyboard.dismiss()} onStartShouldSetResponder={() => true}>
        <View style={[styles.ContentContainer, !animate && styles.FullSizeContainer]}>
          {smallBlind && bigBlind && miniGameType
            ? (
              <CustomFastText style={styles.HeaderTextWithGame}>{`${smallBlind}/${bigBlind} ${GameVariants[miniGameType]}`}</CustomFastText>
            )
            : (
              <>
                <CustomFastText style={styles.HeaderText}>Table Info</CustomFastText>
              </>
            )}

          {renderErrorView(modalType)}
        </View>
      </View>
    </SwipeModal>
  )
})
