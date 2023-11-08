import React, { useEffect, useRef, useState } from 'react'
import { convertNumberToCommasKLC, COUNTDOWN_FORMAT, getCountDownInDHMSFormat, images } from '@utils'
import { TimerService } from '@services'
import {
  CustomImage,
  CustomImageBackground,
  CustomShimmerPlaceholder,
  CustomText,
  CustomView,
  GradientText,
  Icon,
  MissionsProgressBar,
  ShimmerType,
} from '@components'
import { translate } from '@translate'
import { DefaultTextGradientColors, MissionsGameTableTimerShimmerColors, MissionsTableProgressBarColors, MoneyTextGradientColors } from '@constants'
import { colors } from '@theme'
import { makeStyles } from '../poker-modal-missions.styles'

const styles = makeStyles(colors)

interface InProgressViewProps {
  missionData: any
  onCrossIconPress: FunctionType
}

export const InProgressView = (props: InProgressViewProps) => {
  const { missionData, onCrossIconPress } = props
  const { id = 0, endTime = '', title = '', currentProgress = 0, targetValue = 0, rewardsAmount = 0, rewardType = 'rcc' } = missionData
  const timerKey = useRef(null)
  const [countDown, setCountDown] = useState('')
  const getProgressPercentage = () => {
    return +Math.floor(((currentProgress / targetValue) * 100))
  }

  const onTimerProgress = () => {
    try {
      if (endTime) {
        const timeRemaining = new Date(endTime).getTime() - new Date().getTime()
        if (timeRemaining > 0) {
          const time = getCountDownInDHMSFormat(timeRemaining, COUNTDOWN_FORMAT.hms)
          setCountDown(time)
        } else {
          TimerService.removeListener(timerKey?.current)
        }
      }
    } catch (error) {
      console.log('Timer error: ', error)
    }
  }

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
              ) : <CustomShimmerPlaceholder style={styles.Shimmer} shimmerType={ShimmerType.SHIMMER} shimmerColors={MissionsGameTableTimerShimmerColors} />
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
            <CustomText style={[styles.MoneyType, styles.UpperCase]}>{`${translate(rewardType === 'rcb' ? `missions.realCash` : `missions.${rewardType}`)}`}</CustomText>
          </CustomView>
         </CustomView>
         <Icon onPress={onCrossIconPress} style={styles.CloseIcon} name={'header-cross'} size={18} color={colors.palette.greyC9}/>
      </CustomImageBackground>
    </>
  )
}
