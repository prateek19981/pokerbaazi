import { getImage, ImageType } from '@assets'
import { CustomImage, CustomLinearGradient, CustomText, CustomView, GameTypeBadge } from '@components'
import { useTheme } from '@theme'
import { translate } from '@translate'
import React from 'react'
import { makeStyles } from './cashier-transaction-list-item.styles'
import { BONUS_REWARD_SUB_TYPES } from '@constants'

interface CashierTransactionListItemProps {
  title: string
  transactionTime: string
  amountText: string
  amountSubText?: string
  amountType: string
  CustomIcon?: any
  containerStyle?: ObjectType
  isReward?: boolean
  leaderboardDetails?: ObjectType
  subTypeKey?: string
  amountBeforeDiscount?: number
  customImage?: ImageType
  detailContainerStyle?: ObjectType

}

export const CashierTransactionListItem = React.memo((props: CashierTransactionListItemProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { title, transactionTime, amountText, amountSubText, CustomIcon, containerStyle, isReward, amountType, leaderboardDetails, subTypeKey = '', amountBeforeDiscount = 0, customImage, detailContainerStyle } = props

  const isAicRakeback = subTypeKey === BONUS_REWARD_SUB_TYPES.AIC_RAKEBACK

  const GradientColors = [colors.palette.brown462, colors.palette.brown1842]
  const AicCashComponent: React.FC = () => (
    <CustomLinearGradient
      style={styles.AicGradient}
      colors={GradientColors}
      locations={[0.1172, .99]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      useAngle={true}
      angle={92}
    >
      <CustomImage source={getImage('image_aic_logo')} style={styles.AicIcon} />
      <CustomText style={[styles.AmountText, amountType === '+' && styles.BuyOutColor]}>
        {amountType}
        {translate('common.rupee')}
        {amountText || 0}
      </CustomText>
    </CustomLinearGradient>
  )

  return (
    <CustomView style={containerStyle}>
      <CustomView style={[styles.DetailsContainer, detailContainerStyle]}>
        {customImage ? <CustomImage source={getImage(customImage)} resizeMode="contain" style={styles.IconLarge} /> : (!!CustomIcon && <CustomIcon style={styles.CustomIcon} />) }
        <CustomView style={styles.Flex1}>
          <CustomView style={styles.Heading}>
            <CustomText style={styles.HeadingText}>{title}</CustomText>
            {leaderboardDetails
              ? (
                <>
                  <CustomImage source={getImage('blinds_icon')} style={styles.GameBlindsIcon} />
                  <CustomText style={styles.GameBlinds}>{leaderboardDetails.stakes}</CustomText>
                  <GameTypeBadge
                    gameId={leaderboardDetails.miniGameTypeId}
                    styles={styles}
                    miniGameTypeIds={leaderboardDetails.miniGameTypeIds}
                  />
                </>
              )
              : (
                <>
                  {!!amountSubText && ( isAicRakeback
                    ? <AicCashComponent/> :
                    <CustomText style={[styles.AmountText, amountType === '+' && styles.BuyOutColor]}>
                      {!!amountBeforeDiscount &&  <CustomText style={styles.StrikeAmount}>{`-${amountBeforeDiscount}`}</CustomText>}
                      {amountType}
                      {translate('common.rupee')}
                      {amountText || 0}
                    </CustomText>
                  )}
                  {isReward && (
                    <CustomView style={styles.RewardTag}>
                      <CustomText style={styles.RewardText}>{'Reward'}</CustomText>
                    </CustomView>
                  )}
                </>
              )}
          </CustomView>
          <CustomView style={styles.AmountDetails}>
            <CustomText style={styles.TransactionTimeText}>{transactionTime}</CustomText>
            {!!amountSubText && <CustomText style={styles.ProcessingFeeText}>{amountSubText}</CustomText>}
          </CustomView>
        </CustomView>
        {!amountSubText && (
          <CustomText style={[styles.AmountText, amountType === '+' && styles.BuyOutColor]}>
            {amountType}
            {translate('common.rupee')}
            {amountText}
          </CustomText>
        )}
      </CustomView>
    </CustomView>
  )
})
