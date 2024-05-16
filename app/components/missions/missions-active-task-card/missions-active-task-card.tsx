import React, { useMemo, useState, useRef, memo } from 'react'
import { ActivityIndicator } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { CustomLinearGradient, CustomLottieView, CustomPressable, CustomFastText, CustomView } from '@components'
import { convertNumberToCommasKLC, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import {
  DefaultGradientColors,
  MISSIONS_REDIRECTION_FROM,
  MISSIONS_REWARD_TYPES,
  MISSIONS_TASK_TYPES,
  MISSIONS_TOOLTIP_POPOVER_TYPES,
  MISSIONS_TOOLTIP_VARIANTS,
} from '@constants'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'
import { Lotties } from '@assets'
import { MissionsTimer, MissionsTooltip } from './components'
import { useGameTableOpen } from '../../../screens/poker-tables/poker-table-main/utils/use-game-table-open'
import { MissionsProgressBar } from '../missions-progress-bar'
import { makeStyles } from './missions-active-task-card.styles'

export interface MissionsActiveTaskCardProps {
  id: number
  taskType: string
  endTime: string
  title: string
  rewardsAmount: number
  bigBlind: number
  rewardType: string
  targetValue: number
  currentProgress: number
  cashGameTypeId: number
  miniGamesTypeId: number
  description: string
  onActionComplete?: FunctionType
}

export const MissionsActiveTaskCard = memo((props: MissionsActiveTaskCardProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const [isLoading, setIsLoading] = useState(false)
  const { navigateToGameTable } = useGameTableOpen()
  const store = useStores()
  const {
    id,
    taskType,
    endTime,
    title,
    rewardsAmount,
    bigBlind,
    targetValue,
    currentProgress,
    cashGameTypeId,
    onActionComplete,
    miniGamesTypeId,
    description,
    rewardType,
  } = props

  const isFTD = taskType === MISSIONS_TASK_TYPES.FTD
  const hideActionButton = taskType !== MISSIONS_TASK_TYPES.HAND && !isFTD

  const progressPercentage = useMemo(() => {
    return Math.floor((currentProgress / targetValue) * 100)
  }, [currentProgress, targetValue])

  const onActionPress = useRef(async () => {
    setIsLoading(true)
    trackEventCleverTap(TRACK_EVENTS.MILESTONE_BUTTON_CLICKED, store.AuthStore,
      {
        milestone_name: title,
        task_level: taskType,
        screen_name: onActionComplete ? MISSIONS_REDIRECTION_FROM.MODAL : MISSIONS_REDIRECTION_FROM.SCREEN,
      },
      true,
    )
    if (isFTD) {
      navigation.navigate('CashierAddCash')
    } else if (taskType === MISSIONS_TASK_TYPES.HAND) {
      await navigateToGameTable(cashGameTypeId, bigBlind, miniGamesTypeId)
    }
    setIsLoading(false)
    if (onActionComplete) onActionComplete()
  }).current

  return (
    <>
      <CustomView style={styles.Container}>
        <CustomView style={styles.CardHeader}>
        <MissionsTooltip
          toolTipType={MISSIONS_TOOLTIP_VARIANTS.TnC}
          popOverType={MISSIONS_TOOLTIP_POPOVER_TYPES.DEFAULT}
          rewardType={rewardType}
          description={description}
        />
        <MissionsTimer timerId={id} endTime={endTime} />
        </CustomView>
        <CustomView style={styles.CardMiddle}>
          <CustomFastText numberOfLines={2} style={styles.TaskTitle}>{title}</CustomFastText>
          {isFTD ? null : (
            <CustomView style={styles.ProgressContainer}>
              <CustomView style={styles.ProgressBar}>
                <MissionsProgressBar progressPercentage={progressPercentage} />
              </CustomView>
              <CustomView>
                <CustomFastText style={styles.Hands}>{`${currentProgress}/${targetValue}`}</CustomFastText>
              </CustomView>
            </CustomView>
          )}
        </CustomView>
        <CustomLinearGradient angle={90} useAngle={true} style={styles.CardBottom} colors={DefaultGradientColors}>
          <CustomView style={styles.InnerContainer}>
            <CustomLottieView source={Lotties.CoinRupee} style={styles.CoinRupeeLottie} autoPlay={true} loop={true} />
            <CustomView>
              <CustomFastText style={styles.EarnText}>{`${translate(isFTD ? `missions.getTextFTD` : `missions.getText`)}`}
                {` ${translate(rewardType === MISSIONS_REWARD_TYPES.RCB ? `missions.realCash` : `missions.${rewardType}`)}`}</CustomFastText>
              <CustomView style={styles.InnerContainer}>
                <CustomFastText style={styles.Money}>{`\u20B9${convertNumberToCommasKLC(rewardsAmount)}`}</CustomFastText>
                <CustomView style={styles.ToolTipIcon}>
                  <MissionsTooltip
                    toolTipType={MISSIONS_TOOLTIP_VARIANTS.ICON}
                    popOverType={MISSIONS_TOOLTIP_POPOVER_TYPES.COIN}
                    rewardType={rewardType} />
                </CustomView>
              </CustomView>
            </CustomView>
          </CustomView>
          {
            hideActionButton ? null : (
              <CustomPressable disabled={isLoading} onPress={onActionPress} style={styles.Button}>
                {
                  isLoading
                    ? <ActivityIndicator size={'small'} color={colors.palette.white} />
                    : (
                      <CustomFastText style={styles.ButtonText}>
                        {translate(isFTD ? 'missions.depositNow' : 'missions.playNow')}
                      </CustomFastText>
                      )
                }
              </CustomPressable>
            )
          }
        </CustomLinearGradient>
      </CustomView>
    </>
  )
})
