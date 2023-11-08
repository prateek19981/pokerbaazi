import { CustomImageBackground, CustomPressable, CustomText, CustomView, GradientText, Icon } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { DefaultTextGradientColors } from '@constants'
import { ActivityIndicator } from 'react-native'
import { colors } from '@theme'
import { translate } from '@translate'
import React from 'react'
import { makeStyles } from '../poker-modal-missions.styles'

interface CongratulationsViewProps {
  isLoading: boolean
  onActionPress: FunctionType
  onCrossIconPress: FunctionType
  missionData: any
}

const styles = makeStyles(colors)

export const CongratulationsView = (props: CongratulationsViewProps) => {
  const { missionData, onCrossIconPress, isLoading, onActionPress } = props
  const { rewardsAmount = 0, rewardType } = missionData
  return (
    <>
      <CustomImageBackground resizeMode={'contain'} style={styles.CongratulationsBackground} source={images['image_missions_congrats_bg']} >
        <CustomView style={styles.NotchContainer}></CustomView>
        <CustomView style={[styles.CommonContainerStyle, styles.CongratsContentContainer]}>
          <CustomView style={styles.MiddleContainer}>
            <CustomView style={styles.RewardContainer}>
              <GradientText useAngle={true} angle={180} gradientColors={DefaultTextGradientColors} style={styles.TotalReward}>{`Won \u20B9${convertNumberToCommasKLC(rewardsAmount || 0)} `}</GradientText>
              <GradientText useAngle={true} angle={180} gradientColors={DefaultTextGradientColors} style={styles.RewardType}>{`${translate(rewardType === 'rcb' ? `missions.realCash` : `missions.${rewardType}`)}`}</GradientText>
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
