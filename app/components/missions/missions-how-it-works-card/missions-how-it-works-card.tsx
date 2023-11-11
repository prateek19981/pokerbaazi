import React from 'react'
import { CustomLinearGradient, CustomImage, CustomText, CustomView, Icon } from '@components'
import { makeStyles } from './missions-how-it-works-card.styles'
import { useTheme } from '@theme'
import { images } from '@utils'
import { translate } from '@translate'

export const MissionsHowItWorksCard = () => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.Header}>
        <CustomLinearGradient
          angle={90}
          useAngle={true}
          colors={[colors.palette.grey18, colors.palette.greyBC]}
          style={styles.Strike}
        />
        <CustomText style={styles.Heading}>{translate("missions.howItWorks")}</CustomText>
        <CustomLinearGradient
          angle={-90}
          useAngle={true}
          colors={[colors.palette.grey18, colors.palette.greyBC]}
          style={styles.Strike}
        />
      </CustomView>
      <CustomView style={styles.BottomContainer}>
        <CustomView style={styles.IconContainer}>
          <CustomView style={styles.Icon}>
            <CustomImage source={images['image_missions_target_icon']} style={styles.TargetIcon} />
          </CustomView>
          <CustomText style={styles.Text}>{ translate("missions.completeTask")}</CustomText>
        </CustomView>
        <CustomView style={styles.ArrowIcon}>
          <Icon name={'table-arrow-up'} size={20} color={colors.palette.grey635}/>
        </CustomView>
        <CustomView style={styles.IconContainer}>
          <CustomView style={styles.Icon}>
            <CustomImage source={images['image_missions_coins_icon']} style={styles.TargetIcon} />
          </CustomView>
          <CustomText style={styles.Text}>{translate("missions.earnRCB")}</CustomText>
        </CustomView>
      </CustomView>
    </CustomView>
  )
}
