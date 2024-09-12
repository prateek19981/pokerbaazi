import React, { forwardRef, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomFastText, CustomLottieView, CustomLottieViewRef, CustomTouchableOpacity, Icon } from '@components'
import { AppHaptics, getGameListType, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-top-up-button.styles'
import topUpLottie from './assets/top-up-lottie.json'
import { colors } from '@theme'
import Animated, { cancelAnimation, interpolate, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated'
import { View } from 'react-native'
import { GameVariants } from '@constants'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

interface TableTopUpButtonProps {
  sharedComponents: SharedComponentsRef
}

export interface TableTopUpButtonRef {
  topUpSuccess?: () => void
}

export const TableTopUpButton = observer(forwardRef((props: TableTopUpButtonProps, ref: Ref<TableTopUpButtonRef>) => {
  const store = useStores()

  const table = store.PokerTables.activeTable as PokerTableView
  const { sharedComponents } = props

  const [lottieSource, setLottieSource] = useState<any>(undefined)
  const [isTooltipVisible, setIsTooltipVisible] = useState(false)
  const [arrowAnimation, setArrowAnimation] = useState<boolean>(false)
  const translateValue = useSharedValue(0, true)
  const transferableStack = useRef(0)
  const lottieRef = useRef<CustomLottieViewRef>(null)

  const containerStyle = useAnimatedStyle(() => {
    const translateY = interpolate(translateValue.value, [0, 1], [4, 0])
    return {
      transform: [{ translateY }]
    }
  })

  const handleOpenTopUp = useRef(() => {
    const { gameState } = table.c

    trackCustomEventFirebase(TRACK_EVENTS.GAME_TOPUP_SHORTCUT_CLICKED, store.AuthStore,
      {
        miniGameTypeId: table?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney
      }
    )

    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    if (table?.isZoom && table?.userKickedOut) {
      table.reJoinTable()
    } else {
      sharedComponents?.topUp.current && sharedComponents?.topUp.current.show(table.c.gameState)
    }

  }).current

  const handleOpenTransferWinnings = useRef(() => {
    const { gameState } = table.c

    trackEventCleverTap(TRACK_EVENTS.TRANSFER_WINNINGS_CLICKED, store.AuthStore,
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

  const topUpSuccess = useRef(() => {
    setLottieSource(topUpLottie)
  }).current

  const onAnimationFinish = useRef(() => {
    setLottieSource(undefined)
  }).current

  const chipsOffloadSuccess = useRef(() => {
    setLottieSource(topUpLottie)
  }).current

  const setArrow = (showAnimation: boolean, stack: number) => {
    if (showAnimation && store.AppStaticConfigStore?.gameTableConfig?.chipsOffloadEnabled) {
      setArrowAnimation(true)
      transferableStack.current = stack
      if (store.AppStateStore.showChipsOffloadInfoTooltip) {
        setIsTooltipVisible(true)
        store.AppStateStore.updateChipsOffloadInfoTooltipCount()
        setTimeout(() => {
          setIsTooltipVisible(false)
        }, 2000)

        const gameState = table.c.gameState
        trackEventCleverTap(TRACK_EVENTS.TRANSFER_WINNINGS_ENABLE, store.AuthStore,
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
    } else {
      setArrowAnimation(false)
      transferableStack.current = stack
    }

  }

  useEffect(() => {
    if (arrowAnimation) {
      translateValue.value = withRepeat(withTiming(arrowAnimation ? 1 : 0, { duration: 500 }), 5, true)
    } else {
      cancelAnimation(translateValue)
    }
  }, [arrowAnimation])

  useImperativeHandle(ref, () => ({ topUpSuccess, setArrow, chipsOffloadSuccess }))

  if (table?.isTableClosed || table?.isTourney || table?.isTutorial || !table?.userSeated || table?.isTableAllInFold) {
    return null
  }

  if (arrowAnimation) {
    return (
      <>
        {isTooltipVisible && (
          <View style={styles.TooltipContainer} pointerEvents="none">
            <View style={styles.Tooltip}>
              <CustomFastText style={styles.TooltipText}>Offload chips to wallet</CustomFastText>
            </View>
            <View style={styles.TooltipTail} />
          </View>
        )}
        <CustomTouchableOpacity style={styles.TableTopUpButton} onPress={handleOpenTransferWinnings} testID="game-table-top-up-button">
          {lottieSource
            ? (
              <CustomLottieView
                ref={lottieRef}
                source={lottieSource}
                style={styles.OffloadLottie}
                autoPlay={true}
                loop={false}
                speed={1.5}
                onAnimationFinish={onAnimationFinish}
              />
            )
            : null}
          <View style={styles.TopUpIcon}>
            <Icon name="topup" size={24} color={colors.palette.whiteFF} />
            <Animated.View style={containerStyle}>
              <Icon name="topup-down-arrow" style={styles.TopUpArrow} size={8} color={colors.palette.orange1F} />
            </Animated.View>
          </View>
        </CustomTouchableOpacity>
      </>
    )
  }

  return (
    <CustomTouchableOpacity style={styles.TableTopUpButton} onPress={handleOpenTopUp} testID='game-table-top-up-button'>
      {lottieSource ? <CustomLottieView ref={lottieRef} source={lottieSource} style={styles.TopUpLottie} autoPlay={true} loop={false} speed={1.5} onAnimationFinish={onAnimationFinish}/> : null}
      <View style={styles.TopUpIcon}>
        <Icon name='topup' size={24} color={colors.palette.whiteFF} />
        <Icon name='addition' style={styles.PlusIcon} size={12} color={colors.palette.green22} />
      </View>
    </CustomTouchableOpacity>
  )

}))
