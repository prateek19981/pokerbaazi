import { CustomImageBackground, CustomPressable, CustomText, CustomView, GradientText, Icon } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { DefaultTextGradientColors } from '@constants'
import { colors, fonts } from '@theme'
import { translate } from '@translate'
import { ActivityIndicator } from 'react-native'
import React from 'react'
import { makeStyles } from '../poker-modal-missions.styles'

interface TotalEarnedMoneyViewProps {
  isLoading: boolean
  onActionPress: FunctionType
  onCrossIconPress: FunctionType
  balance: number

}
const styles = makeStyles(colors)

export const TotalEarnedMoneyView = (props: TotalEarnedMoneyViewProps) => {
  const { onActionPress, isLoading, onCrossIconPress, balance } = props
  return (
    <>
      <CustomImageBackground resizeMode={'cover'} style={styles.EarnedMoneyBackground} source={images['image_missions_earned_bg']}>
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
