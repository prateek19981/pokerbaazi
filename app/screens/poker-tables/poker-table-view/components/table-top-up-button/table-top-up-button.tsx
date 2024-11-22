import { ReanimatedIcon } from '@baazi-games/rn-icomoon/src/icon.tsx'
import { Device } from '@baazi-games/rn-utils-device'

import { CustomFastText, CustomLottieSource, CustomLottieView, CustomLottieViewRef, CustomTouchableOpacity, Icon } from '@components'
import { GameVariants } from '@constants'
import { useStores } from '@models'
import { colors } from '@theme'
import { AppHaptics, getGameListType, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, forwardRef, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { cancelAnimation, interpolate, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import topUpLottie from './assets/top-up-lottie.json'

import { styles } from './table-top-up-button.styles'

const OffloadTooltip: FC = () => (
  <View style={styles.TooltipContainer} pointerEvents="none">
    <View style={styles.Tooltip}>
      <CustomFastText style={styles.TooltipText}>Offload chips to wallet</CustomFastText>
    </View>
    <View style={styles.TooltipTail} />
  </View>
)

interface TableTopUpButtonProps {
  sharedComponents: SharedComponentsRef
}

export interface TableTopUpButtonRef {
  topUpSuccess?: () => void
}

export const TableTopUpButton = observer(forwardRef((props: TableTopUpButtonProps, ref: Ref<TableTopUpButtonRef>) => {
  const store = useStores()

  const { sharedComponents } = props
  const table = store.PokerTables.activeTable as PokerTableView

  const [lottieSource, setLottieSource] = useState<CustomLottieSource | undefined>(undefined)
  const [isTooltipVisible, setIsTooltipVisible] = useState(false)
  const [arrowAnimation, setArrowAnimation] = useState<boolean>(false)
  const translateValue = useSharedValue(0, true)
  const transferableStack = useRef(0)
  const lottieRef = useRef<CustomLottieViewRef>(null)

  const containerStyle = useAnimatedStyle(() => {
    const translateY = interpolate(translateValue.value, [0, 1], [4 * Device.tableScale, 0])
    return {
      transform: [{ translateY }]
    }
  })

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

  const topUpSuccess = useRef(() => {
    setLottieSource(topUpLottie)
  }).current

  const onAnimationFinish = useRef(() => {
    setLottieSource(undefined)
  }).current

  const chipsOffloadSuccess = useRef(() => {
    setLottieSource(topUpLottie)
  }).current

  const setArrow = useRef((showAnimation: boolean, stack: number) => {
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
    } else {
      setArrowAnimation(false)
      transferableStack.current = stack
    }
  }).current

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

  return (
    <>
      {(isTooltipVisible && arrowAnimation) ? <OffloadTooltip /> : null}
      <CustomTouchableOpacity
        style={styles.TableTopUpButton}
        onPress={arrowAnimation ? handleOpenTransferWinnings : handleOpenTopUp}
        testID="game-table-top-up-button"
      >
        {lottieSource
          ? (
            <CustomLottieView
              ref={lottieRef}
              source={lottieSource}
              style={arrowAnimation ? styles.OffloadLottie : styles.TopUpLottie}
              autoPlay={true}
              loop={false}
              speed={1.5}
              onAnimationFinish={onAnimationFinish}
            />
          )
          : null}
        <View style={styles.TopUpIcon}>
          <Icon name="topup" size={22 * Device.tableScale} color={colors.palette.whiteFF} />
          <ReanimatedIcon
            name={arrowAnimation ? 'topup-down-arrow' : 'addition'}
            style={[arrowAnimation ? styles.TopUpArrow : styles.PlusIcon, arrowAnimation ? containerStyle : {}]}
            size={(arrowAnimation ? 8 : 13) * Device.tableScale}
            color={arrowAnimation ? colors.palette.orange1F : colors.palette.green22}
          />
        </View>
      </CustomTouchableOpacity>
    </>
  )
}))
