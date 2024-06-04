import React from 'react'
import { styles } from './missions-progress-view.styles'
import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomView,
  Icon,
  Mission,
} from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { MissionsProgressBar, MissionsTimer } from '../../../../../../components/missions/missions-daily-task-card/components'
import { colors } from '@theme'
import { getMissionsRewardText } from '../../../../../../components/missions/missions-daily-task-card/missions-utils'
import { translate } from '@translate'
import { MissionsGameTableTimerShimmerColors } from '@constants'

interface MissionsProgressViewProps {
  mission: Mission
  onPressCrossIcon: FunctionType
}
export const MissionsProgressView = (props: MissionsProgressViewProps) => {
  const { mission, onPressCrossIcon } = props
  const {
    id,
    endTime,
    title,
    currentProgress,
    targetValue,
    rewardType,
    rewardAmount
  } = mission
  return (
      <CustomImageBackground style={styles.Background} source={images['image_missions_progress_card']}>
        <CustomView style={styles.MainContainer}>
          <CustomView style={styles.NotchGap}></CustomView>
            <Icon name={'header-cross'}
              size={18}
              style={styles.CrossIcon}
              color={colors.palette.whiteD3}
              onPress={onPressCrossIcon}
            />
          <CustomView style={styles.ContentContainer}>
            <CustomView style={styles.TimerContainer}>
             <MissionsTimer
               timerTextStyle={styles.Timer}
               endTime={endTime} timerId={id}
               showShimmerPlaceholder={true}
               shimmerPlaceholderColors={MissionsGameTableTimerShimmerColors}
               shimmerPlaceholderStyle={styles.Shimmer}
             />
            </CustomView>
            <CustomView style={styles.TitleContainer}>
              <CustomFastText ellipsizeMode={'tail'} numberOfLines={2} style={styles.Title}>{title}</CustomFastText>
            </CustomView>
            <MissionsProgressBar
              currentProgress={currentProgress}
              targetValue={targetValue}
              containerStyle={styles.ProgressContainer}
              progressTextStyle={styles.ProgressTextStyle}
            />
            <CustomView style={styles.BottomContainer}>
              <CustomImage source={images['image_missions_coin']} height={24} width={24} />
              <CustomFastText style={styles.RewardText}>{`Get ${getMissionsRewardText(rewardType)}`}</CustomFastText>
              <CustomFastText style={styles.Amount}>{translate('common.rupee')}{convertNumberToCommasKLC(rewardAmount, true, false, true, true)}</CustomFastText>
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomImageBackground>
  )
}
