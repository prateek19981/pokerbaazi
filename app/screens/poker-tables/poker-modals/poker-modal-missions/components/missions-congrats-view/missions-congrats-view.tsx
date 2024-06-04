import React from 'react'
import { CustomFastText, CustomImageBackground, CustomPressable, CustomText, CustomView, Icon, Mission } from '@components'
import { styles } from './missions-congrats-view.styles'
import { convertNumberToCommasKLC, images } from '@utils'
import { colors } from '@theme'
import { getMissionsRewardText } from '../../../../../../components/missions/missions-daily-task-card/missions-utils'
import { translate } from '@translate'
import { ActivityIndicator } from 'react-native'

interface MissionsCongratsViewProps {
  isLoading: boolean
  onActionPress: FunctionType
  onPressCrossIcon: FunctionType
  mission: Mission
}

export const MissionsCongratsView = (props: MissionsCongratsViewProps) => {
  const {
    isLoading,
    onActionPress,
    mission,
    onPressCrossIcon,
  } = props

  const { rewardAmount, rewardType } = mission
  return (
    <CustomImageBackground style={styles.Background} source={images['image_missions_congrats_card']}>
      <CustomView style={styles.MainContainer}>
        <CustomView style={styles.NotchGap}></CustomView>
        <Icon name={'header-cross'}
          size={18}
          style={styles.CrossIcon}
          color={colors.palette.whiteD3}
          onPress={onPressCrossIcon}
        />
        <CustomView style={styles.ContentContainer}>
          <CustomView style={styles.HeaderContainer}>
            <CustomFastText style={styles.Header}>{'Congratulations'}</CustomFastText>
          </CustomView>
          <CustomView style={styles.RewardContainer}>
            <CustomView>
              <CustomFastText style={styles.Amount}>{translate('common.rupee')}{convertNumberToCommasKLC(rewardAmount, true, false, true, true)}</CustomFastText>
              <CustomFastText style={styles.RewardText}>{`${getMissionsRewardText(rewardType)} Won`}</CustomFastText>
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
          <CustomView style={styles.BottomContainer}>
            <CustomFastText style={styles.CreditText}>{translate("missions.creditText")}</CustomFastText>
          </CustomView>
        </CustomView>
      </CustomView>
    </CustomImageBackground>
  )
}
