import React from 'react'

import { CustomImage, CustomLinearGradient, CustomText, CustomView } from '@components'
import { colors } from '@theme'
import { addCommasToNumber, DATE_FORMAT, getFormattedDate } from '@utils'

import { getImage } from '@assets'
import { makeStyles } from './aic-subscription-card.styles'

interface AicCardProps {
  membershipPrice: number
  validTillDate: string
  packageName: string
  walletAmount: number
}
export const AicSubscriptionCard: React.FC<AicCardProps> = (props: AicCardProps) => {
  const styles = makeStyles(colors)
  const { membershipPrice, validTillDate, packageName, walletAmount } = props
  const gradientColors = [colors.palette.whiteT56, colors.palette.white54]
  return (
    <CustomView>
      <CustomView style={styles.AicContainer}>
        <CustomImage source={getImage('image_aic_card_low_lines_bg')} style={styles.LinesBg} />
        <CustomView style={[styles.RowInBetween, styles.MarginBottom]}>
          <CustomLinearGradient colors={gradientColors} useAngle={true} angle={94} style={styles.AicLogoContainer}>
            <CustomImage source={getImage('image_aic_logo')} style={styles.AicIcon} />
            <CustomText style={styles.AicText}>
              ALL-IN <CustomText>CLUB</CustomText>
            </CustomText>
          </CustomLinearGradient>
          <CustomText style={styles.AicAmountText}>{`₹${addCommasToNumber(membershipPrice)}`}</CustomText>
        </CustomView>
        <CustomView style={styles.RowInBetween}>
          <CustomText style={styles.PrimaryText}>{`${packageName} membership`}</CustomText>
          <CustomText style={styles.ValidDateText}>{`Valid till ${getFormattedDate(validTillDate, DATE_FORMAT.Do_MMM_YYYY_2)}`}</CustomText>
        </CustomView>
      </CustomView>
      {walletAmount > 0 && (
        <CustomView style={styles.WalletContainer}>
          <CustomText style={styles.PrimaryText}>Deposit Amount</CustomText>
          <CustomText style={styles.AicAmountText}>{`₹${addCommasToNumber(walletAmount)}`}</CustomText>
        </CustomView>
      )}
    </CustomView>
  )
}
