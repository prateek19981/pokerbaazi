import { getImage } from '@assets'
import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { AicBenefitsModalType } from '@constants'
import { AicBenefitsResponse } from '@screens'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './aic-benefits-card.styles'

interface AICInfoCardsProps {
  type: AicBenefitsModalType
  containerStyle?: ObjectType
  onInfoIconPress?: FunctionType
  benefitsData?: AicBenefitsResponse
}

const aicBenefitsMapping = {
  [AicBenefitsModalType.POWER_UP]: {
    title: 'Power-Ups',
    subTitle: '__RAKEBACK_POWERUP_RATIO__X Cashback',
    info: 'Get __POWER_UP_COUNT__ Power-Ups & Boost Cashback up to __POWERUP_RAKEBACK_PERCENTAGE__%',
    bgIconSource: 'images_power_up_card_bg',
    absoluteIcon: 'image_boost_icon'
  },
  [AicBenefitsModalType.DISCOUNTED_TICKETS]: {
    title: 'Discounted',
    subTitle: 'Tournaments',
    info: 'Big Discounts,\nMore Action',
    icon: 'images_tickets_icon'
  },
  [AicBenefitsModalType.WITHDRAWALS]: {
    title: 'FREE',
    subTitle: 'Withdrawals',
    info: 'No fees on your wins',
    icon: 'image_withdraw_icon'
  },
  [AicBenefitsModalType.RAKEBACK]: {
    title: '__RAKEBACK_PERCENTAGE__%',
    subTitle: 'Cashback',
    info: 'More Gameplay,\nMore Savings',
    icon: 'image_rakeback_icon'
  },
  [AicBenefitsModalType.SUPPORT]: {
    title: 'Premium',
    subTitle: 'Support',
    info: 'Priority support\nat all times',
    icon: 'images_support_icon'
  }
}

export const AICInfoCards = (props: AICInfoCardsProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { type, containerStyle = {}, onInfoIconPress, benefitsData } = props

  const { title = '', subTitle = '', info = '', bgIconSource = 'images_benefits_card_bg', icon, absoluteIcon } = aicBenefitsMapping[type] || {}

  return (
    <CustomTouchableOpacity style={styles.Flex} onPress={onInfoIconPress}>
      <CustomImageBackground source={getImage(bgIconSource)} style={[styles.InfoCardContainer, containerStyle]} resizeMode={'stretch'}>
        <CustomView style={styles.TextContainer}>
          <CustomView>
            <CustomText style={styles.TitleText}>{title?.replace('__RAKEBACK_PERCENTAGE__', benefitsData?.rakebackPercentage)}</CustomText>
            <CustomView style={styles.SubTitleContainer}>
              <CustomText style={styles.SubTitleText}>{subTitle?.replace('__RAKEBACK_POWERUP_RATIO__', benefitsData?.rakebackRatioOnPowerUp)}</CustomText>
              <CustomTouchableOpacity onPress={onInfoIconPress}>
                <Icon name={'info-icon-cashier'} size={16} color={colors.palette.gre7A7} />
              </CustomTouchableOpacity>
            </CustomView>
          </CustomView>
          <CustomView style={styles.DetailContainer}>
            <CustomText style={styles.InfoText}>{info?.replace('__POWER_UP_COUNT__', benefitsData?.powerUpCount)?.replace('__POWERUP_RAKEBACK_PERCENTAGE__', ((benefitsData?.rakebackRatioOnPowerUp || 1) * (benefitsData?.rakebackPercentage || 0)))}</CustomText>
            {icon ? <CustomImage source={getImage(icon)} style={styles.CardIconStyle} /> : <CustomView style={styles.EmptySpaceStyle} />}
          </CustomView>
        </CustomView>
        {!!absoluteIcon && <CustomImage source={getImage(absoluteIcon)} style={styles.AbsoluteIconStyle} />}
      </CustomImageBackground>
    </CustomTouchableOpacity>
  )
}
