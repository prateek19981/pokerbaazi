import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { useTheme } from '@theme'

import { makeStyles } from './bonus-earned-banner.styles'

interface BonusEarnedBannerProps{
  onPressBonusInfoIcon: () => void
}

const BonusEarnedBanner = observer((props:BonusEarnedBannerProps) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { referralCode } = store.ReferralStore

  return (
    <CardView>
      <View style={styles.MoreFriendsBanner}>
        <CustomImage source={images['image_more_merrier']} style={styles.BannerImage} />
        <View>
          <CustomText style={styles.MoreFriendsText}>{translate('inviteAndEarn.banners.bonusEarnedTitle')}</CustomText>
          <CustomText style={styles.BannerSubHeading}>{translate('inviteAndEarn.banners.bonusEarnedSubHeading')}</CustomText>
          <View style={styles.JourneySectionBlock}>
            <CustomImage source={images['image_money']} style={styles.MoneyImage} />
            <CustomText style={styles.JourneySectionAmount}>{convertNumberToCommasKLC(referralCode.bonusEarned)}</CustomText>
          </View>
          <CustomTouchableOpacity style={styles.InfoIconContainer} onPress={props.onPressBonusInfoIcon}>
            <CustomText style={styles.JourneySectionText}>{translate('inviteAndEarn.banners.referralEarnings')}</CustomText>
            <Icon name="info-icon-big" color={colors.palette.gray8C} size={8} style={styles.InfoIcon} />
          </CustomTouchableOpacity>
        </View>
      </View>
    </CardView>
  )
})

export default BonusEarnedBanner
