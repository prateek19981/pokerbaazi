import React, { useEffect, useRef, useState } from 'react'
import {
  CustomImage,
  CustomImageBackground,
  CustomPressable, CustomShimmerPlaceholder,
  CustomText,
  CustomView,
  GradientText,
  Icon,
  MissionsProgressBar, ShimmerType,
} from '@components'
import { makeStyles } from './table-missions-progress-view.styles'
import { colors, fonts } from '@theme'
import {
  convertNumberToCommasKLC,
  COUNTDOWN_FORMAT,
  getCountDownInDHMSFormat,
  images, TRACK_EVENTS,
  trackEventCleverTap,
} from '@utils'
import { translate } from '@translate'
import {
  defaultCashGameTableConfig,
  DefaultTextGradientColors, GameVariants, MissionsGameTableTimerShimmerColors,
  MissionsTableProgressBarColors,
  MoneyTextGradientColors,
} from '@constants'
import { useGameTableOpen } from '../../../../poker-table-main/utils/use-game-table-open'
import { ActivityIndicator } from 'react-native'
import { useStores } from '@models'
import { TimerService } from '@services'

interface TableMissionsProgressViewProps {
  cardVariant: 'progress' | 'earned' | 'congrats'
  missionData: ObjectType
  onCrossIconPress: FunctionType
}

interface TotalEarnedMoneyViewProps {
  totalReward: number
  isLoading: boolean
  onActionPress: FunctionType
  onCrossIconPress: FunctionType
  balance: number

}
interface CongratulationsViewProps {
  rewardAmount: number
  isLoading: boolean
  onActionPress: FunctionType
  onCrossIconPress: FunctionType
  rewardType: string

}

interface InProgressViewProps {
  id: number
  endTime: string
  targetValue: number
  currentProgress: number
  rewardsAmount: number
  title: string
  rewardType: string
  onCrossIconPress: FunctionType

}

const defaultCardVariant = 'progress'
const styles = makeStyles(colors)

const InProgressView = (props: InProgressViewProps) => {
  const { id, endTime, title, currentProgress, targetValue, rewardsAmount, rewardType, onCrossIconPress } = props
  const timerKey = useRef(null)
  const [countDown, setCountDown] = useState('')
  const getProgressPercentage = () => {
    return +Math.floor(((currentProgress / targetValue) * 100))
  }

  const onTimerProgress = useRef(() => {
    if (endTime) {
      const timeRemaining = new Date(endTime).getTime() - new Date().getTime()
      if (timeRemaining > 0) {
        const time = getCountDownInDHMSFormat(timeRemaining, COUNTDOWN_FORMAT.hms)
        setCountDown(time)
      } else {
        TimerService.removeListener(timerKey.current)
      }
    }
  }).current

  useEffect(() => {
    timerKey.current = TimerService.addListener(onTimerProgress, id)
    return () => {
      TimerService.removeListener(timerKey.current)
    }
  }, [endTime])
  return (
    <>
      <CustomImageBackground source={images['image_missions_ingress_bg']} resizeMode={'stretch'} style={styles.ProgressBackground}>
        <CustomView style={styles.NotchContainer }></CustomView>
        <CustomView style={[styles.CommonContainerStyle, styles.ProgressContentContainer]}>
            <CustomView style={styles.TimerContainer}>
            {
              countDown ? (
                <>
                  <CustomText style={styles.EndsIn}>{`${translate("missions.endsIn")}: `}</CustomText>
                  <GradientText useAngle={true} angle={180} gradientColors={DefaultTextGradientColors} style={styles.Timer}>{`${countDown}`}</GradientText>
                </>
              ) : <CustomShimmerPlaceholder shimmerColors={MissionsGameTableTimerShimmerColors} style={styles.Shimmer} shimmerType={ShimmerType.SHIMMER} />
            }
            </CustomView>
           <CustomView style={styles.TitleContainer}>
            <CustomText numberOfLines={1} style={styles.Title}>{title}</CustomText>
           </CustomView>
           <CustomView style={styles.ProgressContainer}>
            <CustomView style={styles.ProgressBar}>
              <MissionsProgressBar progressBackgroundColor={colors.palette.brown31} progressColors={MissionsTableProgressBarColors} progressPercentage={getProgressPercentage()} />
            </CustomView>
            <CustomView>
              <CustomText style={styles.Hands}>{`${currentProgress}/${targetValue}`}</CustomText>
            </CustomView>
           </CustomView>
           <CustomView style={styles.BottomContainer}>
            <CustomImage style={styles.TrophyIcon} resizeMode={'cover'} source={images['image_missions_trophy_icon']} />
            <CustomText style={styles.MoneyType}>{translate("missions.winText")}</CustomText>
            <GradientText gradientColors={MoneyTextGradientColors} style={styles.Money}>{` \u20B9${convertNumberToCommasKLC(rewardsAmount)} `}</GradientText>
            <CustomText style={[styles.MoneyType, styles.UpperCase]}>{rewardType}</CustomText>
           </CustomView>
        </CustomView>
        <Icon onPress={onCrossIconPress} style={styles.CloseIcon} name={'header-cross'} size={18} color={colors.palette.greyC9}/>
      </CustomImageBackground>
    </>
  )
}

const TotalEarnedMoneyView = (props: TotalEarnedMoneyViewProps) => {
  const { onActionPress, isLoading, onCrossIconPress, balance } = props
  return (
    <>
      <CustomImageBackground resizeMode={'stretch'} style={styles.EarnedMoneyBackground} source={images['image_missions_earned_bg']}>
        <CustomView style={styles.NotchContainer}></CustomView>
        <CustomView style={[styles.CommonContainerStyle, styles.EarnedContentContainer]}>
            <CustomView>
              <GradientText useAngle={true} angle={180} gradientColors={DefaultTextGradientColors} style={styles.TotalReward}>{`\u20B9${convertNumberToCommasKLC(balance)} `}</GradientText>
              <CustomText style={[styles.EarnedText, { fontFamily: fonts.regular }]}>{translate("missions.totalBalance")}</CustomText>
            </CustomView>
            {
            isLoading ? (
              <CustomView style={styles.Button}>
                <ActivityIndicator size={'small'} color={colors.palette.white} />
              </CustomView>
            ) : (
              <CustomPressable onPress={onActionPress} style={styles.Button}>
                <CustomText style={styles.ButtonText}>{translate("missions.playCashGame")}</CustomText>
              </CustomPressable>
            )
          }
        </CustomView>
        <Icon onPress={onCrossIconPress} style={[styles.CloseIcon, styles.EarnedMoneyCloseIcon]} name={'header-cross'} size={18} color={colors.palette.greyC9}/>
      </CustomImageBackground>
    </>
  )
}

const CongratulationsView = (props: CongratulationsViewProps) => {
  const { rewardAmount, isLoading, onActionPress, onCrossIconPress, rewardType } = props
  return (
    <>
      <CustomImageBackground resizeMode={'contain'} style={styles.CongratulationsBackground} source={images['image_missions_congrats_bg']} >
        <CustomView style={styles.NotchContainer}></CustomView>
        <CustomView style={[styles.CommonContainerStyle, styles.CongratsContentContainer]}>
          <CustomView style={styles.MiddleContainer}>
            <CustomView style={styles.RewardContainer}>
              <GradientText useAngle={true} angle={180} gradientColors={DefaultTextGradientColors} style={styles.TotalReward}>{`\u20B9${convertNumberToCommasKLC(rewardAmount)} `}</GradientText>
              <GradientText useAngle={true} angle={180} gradientColors={DefaultTextGradientColors} style={styles.RewardType}>{`${rewardType.toUpperCase()} Won`}</GradientText>
            </CustomView>
            {
              isLoading ? (
                <CustomView style={styles.Button}>
                  <ActivityIndicator size={'small'} color={colors.palette.white} />
                </CustomView>
              ) : (
                <CustomPressable onPress={onActionPress} style={styles.Button}>
                  <CustomText style={styles.ButtonText}>{translate("missions.playCashGame")}</CustomText>
                </CustomPressable>
              )
            }
          </CustomView>
          <CustomView style={styles.CreditTextContainer}>
            <CustomText style={styles.CreditText}>{translate(`missions.creditText`)}</CustomText>
          </CustomView>
          </CustomView>
        <Icon onPress={onCrossIconPress} style={styles.CloseIcon} name={'header-cross'} size={18} color={colors.palette.greyC9}/>
      </CustomImageBackground>
    </>
  )
}

export const TableMissionsProgressView: React.FunctionComponent<TableMissionsProgressViewProps> = (props) => {
  const { missionData, onCrossIconPress, cardVariant = defaultCardVariant } = props
  const { totalReward = 0, title = '', currentProgress = 0, targetValue = 0, rewardsAmount = 0, rewardType = '', endTime = '' } = missionData || {}
  const { navigateToGameTable } = useGameTableOpen()
  const { coinType, bigBlind, miniGamesTypeId } = defaultCashGameTableConfig
  const [isLoading, setIsLoading] = useState(false)
  const store = useStores()
  const totalBalance = store.CashierStore.totalBalance

  const navigateToTable = async () => {
    setIsLoading(true)
    if (cardVariant === 'congrats') {
      trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_MILESTONE_COMPLETED, store.AuthStore, {
        button_name: 'Play Cash Game',
        milestone_name: missionData?.title,
        game_type: missionData?.cashGameTypeId === 1 ? 'cash' : 'practice',
        mini_game_type: GameVariants[missionData?.miniGamesTypeId]
      }, true)
    }
    await navigateToGameTable(coinType, bigBlind, miniGamesTypeId)
    setIsLoading(false)
  }

  const getTableCard = () => {
    switch (cardVariant) {
      case 'progress':
        return <InProgressView id={missionData?.id} onCrossIconPress={onCrossIconPress} title={title} rewardsAmount={rewardsAmount} currentProgress={currentProgress} targetValue={targetValue} rewardType={rewardType} endTime={endTime} />
      case 'earned':
        return <TotalEarnedMoneyView balance={totalBalance} onCrossIconPress={onCrossIconPress} totalReward={totalReward} isLoading={isLoading} onActionPress={navigateToTable} />
      case 'congrats':
        return <CongratulationsView rewardType={rewardType} onCrossIconPress={onCrossIconPress} rewardAmount={rewardsAmount} isLoading={isLoading} onActionPress={navigateToTable} />
      default:
        return <></>
    }
  }
  return (
    getTableCard()
  )
}
