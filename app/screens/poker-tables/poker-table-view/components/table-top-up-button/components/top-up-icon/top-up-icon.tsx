import { ReanimatedIcon } from '@baazi-games/rn-icomoon'
import { Device } from '@baazi-games/rn-utils-device'
import { CustomFastText, CustomLottieView, CustomTouchableOpacity, Icon } from '@components'
import { GameVariants } from '@constants'
import { PokerTableType, useStores } from '@models'
import { colors } from '@theme'
import { AppHaptics, getGameListType, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import React, { FC, forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, {
  EntryAnimationsValues,
  interpolate,
  LayoutAnimation,
  SharedValue,
  StyleProps as ReanimatedStyleProps,
  useAnimatedStyle,
  withRepeat,
  withTiming
} from 'react-native-reanimated'
import { SharedComponentsRef } from '../../../../../poker-table-main/import/use-game-shared-components'
import topUpLottie from '../../assets/top-up-lottie.json'
import {
  CHIPS_OFFLOAD_INPUT_RANGE,
  TOP_UP_ICON_BORDER_RANGE,
  TOP_UP_ICON_OPACITY_CIRCLE_RANGE,
  TOP_UP_ICON_RANGE
} from '../../table-top-up-button.constants'
import { styles } from './top-up-icon.styles'

const OffloadTooltip: FC = () => (
  <View style={styles.TooltipContainer} pointerEvents="none">
    <View style={styles.Tooltip}>
      <CustomFastText style={styles.TooltipText}>Offload chips to wallet</CustomFastText>
    </View>
    <View style={styles.TooltipTail} />
  </View>
)

interface ITopupOffloadIcon {
  isOffload: boolean
}

const customEntering = (targetValues: EntryAnimationsValues): LayoutAnimation => {
  'worklet'
  return {
    initialValues: {
      originY: 22 * Device.tableScale
    } as ReanimatedStyleProps,
    animations: {
      originY: withRepeat(withTiming(targetValues.targetOriginY, { duration: 500 }), 5, true)
    } as ReanimatedStyleProps
  }
}

const TopupOffloadIcon: FC<ITopupOffloadIcon> = memo(({ isOffload }) =>
  isOffload
    ? (
      <ReanimatedIcon
        entering={customEntering}
        name={'topup-down-arrow'}
        style={styles.TopUpArrow}
        size={8 * Device.tableScale}
        color={colors.palette.orange1F}
      />
    )
    : (
      <Icon name={'addition'} style={styles.PlusIcon} size={13 * Device.tableScale} color={colors.palette.green22} />
    )
)

export interface TableTopUpIconRef {
  setOffloadTopup: (isShowOffload: boolean, stack: number) => void
  setShowOffloadAnimation: (value: boolean) => void
  topUpSuccess: () => void
}

export interface TableTopUpIconProps {
  table: PokerTableType
  sharedComponents: SharedComponentsRef
  chipsOffloadValue: SharedValue<number>
}

export const TopUpIcon = memo(forwardRef((props: TableTopUpIconProps, ref: Ref<TableTopUpIconRef>) => {
  const { sharedComponents, chipsOffloadValue, table } = props

  const store = useStores()

  const [isTooltipVisible, setIsTooltipVisible] = useState<boolean>(false)
  const [isOffload, setIsOffload] = useState<boolean>(false)
  const [showTopupSuccessAnimation, setShowTopupSuccessAnimation] = useState<boolean>(false)
  const [showOffloadAnimation, setShowOffloadAnimation] = useState<boolean>(false)

  const transferableStack = useRef<number>(0)

  const topUpIconAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(chipsOffloadValue.value, CHIPS_OFFLOAD_INPUT_RANGE, TOP_UP_ICON_RANGE)
    return {
      transform: [{ scale }]
    }
  })

  const topUpIconBorderAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(chipsOffloadValue.value, CHIPS_OFFLOAD_INPUT_RANGE, TOP_UP_ICON_BORDER_RANGE)
    const opacity = interpolate(chipsOffloadValue.value, CHIPS_OFFLOAD_INPUT_RANGE, TOP_UP_ICON_OPACITY_CIRCLE_RANGE)
    return {
      transform: [{ scale }],
      opacity
    }
  })

  const handleOpenTransferWinnings = useRef(() => {
    const { gameState } = table.c

    trackEventCleverTap(
      TRACK_EVENTS.TRANSFER_WINNINGS_CLICKED,
      store.AuthStore,
      {
        big_blind: gameState?.gameBigBlind,
        min_buyin: gameState?.gameMinBuyIn,
        game_type: GameVariants[gameState?.gameId],
        list_type: getGameListType(gameState),
        max_players: gameState?.gameNumberOfSeats,
        eligibility_limit: gameState?.gameTransferLimit,
        total_amount: transferableStack.current
      },
      true,
      true
    )

    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    if (table?.isZoom && table?.userKickedOut) {
      table.reJoinTable()
    } else {
      sharedComponents.transferWinnings.current?.show(transferableStack.current)
    }
  }).current

  const handleOpenTopUp = useRef(() => {
    const { gameState } = table.c

    trackCustomEventFirebase(TRACK_EVENTS.GAME_TOPUP_SHORTCUT_CLICKED, store.AuthStore, {
      miniGameTypeId: table?.gameId,
      bigBlind: gameState?.gameBigBlind,
      gameNumberOfSeats: gameState?.gameNumberOfSeats,
      isFreeRollTourney: gameState?.isFreeRollTourney,
      isPracticeGame: gameState?.isPracticeGame,
      isPrivateTable: gameState?.isPrivateTable,
      isSng: gameState?.isSng,
      isTournament: gameState?.isTourney
    })

    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    if (table?.isZoom && table?.userKickedOut) {
      table.reJoinTable()
    } else {
      sharedComponents?.topUp.current && sharedComponents?.topUp.current.show(table.c.gameState)
    }
  }).current

  const setOffloadTopup = (isShowOffload: boolean, stack: number): void => {
    setIsOffload(isShowOffload)
    transferableStack.current = stack
    if (isShowOffload && store.AppStaticConfigStore?.gameTableConfig?.chipsOffloadEnabled) {
      if (store.AppStateStore.showChipsOffloadInfoTooltip) {
        setIsTooltipVisible(true)
        store.AppStateStore.updateChipsOffloadInfoTooltipCount()
        setTimeout(() => {
          setIsTooltipVisible(false)
        }, 2000)

        const gameState = table.c.gameState
        trackEventCleverTap(
          TRACK_EVENTS.TRANSFER_WINNINGS_ENABLE,
          store.AuthStore,
          {
            big_blind: gameState?.gameBigBlind,
            min_buyin: gameState?.gameMinBuyIn,
            game_type: GameVariants[gameState?.gameId],
            list_type: getGameListType(gameState),
            max_players: gameState?.gameNumberOfSeats,
            eligibility_limit: gameState?.gameTransferLimit,
            total_amount: transferableStack.current,
            current_stack: gameState?.userStake
          },
          true,
          true
        )
      }
    }
  }

  const topUpSuccess = useCallback(() => {
    if (!isOffload) {
      setShowTopupSuccessAnimation(true)
    }
  }, [isOffload])

  const onTopupAnimationFinish = useRef(() => {
    setShowTopupSuccessAnimation(false)
  }).current

  useImperativeHandle(ref, () => ({ setOffloadTopup, topUpSuccess, setShowOffloadAnimation }))

  return (
    <>
      {isTooltipVisible && isOffload ? <OffloadTooltip /> : null}
      <CustomTouchableOpacity
        style={styles.TableTopUpButton}
        onPress={isOffload ? handleOpenTransferWinnings : handleOpenTopUp}
        testID="game-table-top-up-button"
      >
        {showTopupSuccessAnimation && !isOffload
          ? (
            <CustomLottieView
              source={topUpLottie}
              style={styles.TopUpLottie}
              autoPlay={true}
              loop={false}
              speed={1.5}
              onAnimationFinish={onTopupAnimationFinish}
            />
          )
          : null}
        <Reanimated.View style={[styles.TopUpIcon, topUpIconAnimatedStyle]}>
          <Icon name={'topup'} size={22 * Device.tableScale} color={colors.palette.whiteFF} />
          <TopupOffloadIcon isOffload={isOffload} />
        </Reanimated.View>
        {showOffloadAnimation ? <Reanimated.View style={[styles.TopUpIconBorder, topUpIconBorderAnimatedStyle]} /> : null}
      </CustomTouchableOpacity>
    </>
  )
}))
