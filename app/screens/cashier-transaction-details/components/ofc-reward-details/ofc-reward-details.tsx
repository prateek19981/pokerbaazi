import { getImage } from '@assets'
import { CustomImage, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './ofc-reward-details.styles'
import { addCommasToNumber } from '@baazi-games/js-common-utils'

export const OfcRewardDetails = ({ data }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { ofcCoins, cashbackPercentage, category, ofcBlinds } = data || {}

  return (
    <CustomView>
        <CustomView style={styles.OfcDetailsRow1}>
            <CustomView style={styles.CoinsUsedContainer}>
                <CustomImage source={getImage('coin_balance')} style={styles.CoinsIcon} />
                <CustomView>
                    <CustomText style={styles.CoinsValue}>{addCommasToNumber(ofcCoins)}</CustomText>
                    <CustomText style={styles.CoinsText}>{'Coin used'}</CustomText>
                </CustomView>
            </CustomView>
            <CustomView style={styles.FirstRowGap} />
            <CustomView style={styles.CashbackContainer}>
                <CustomImage source={getImage('money_double')} style={styles.CoinsIcon} />
                <CustomView>
                    <CustomText style={styles.CoinsValue}>{cashbackPercentage}{'%'}</CustomText>
                    <CustomText style={styles.CoinsText}>{'Cashback'}</CustomText>
                </CustomView>
            </CustomView>
        </CustomView>
        <CustomView style={styles.StakesContainer}>
            <CustomImage source={getImage('blinds_icon')} style={styles.CoinsIcon} />
            <CustomView>
                <CustomText style={styles.CoinsValue}>
                    {`${category} `}
                    <CustomText style={styles.FontRegular}>{`(${ofcBlinds})`}</CustomText>
                </CustomText>
                <CustomText style={styles.CoinsText}>{'Stakes'}</CustomText>
            </CustomView>
        </CustomView>
        <CustomView style={styles.Separator} />
    </CustomView>
  )
}
