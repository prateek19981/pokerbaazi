import React from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomTouchableOpacity } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'

import { makeStyles } from './bonus-earned-banner.styles'
import { translate } from '@translate'
import { useTheme, Icon } from '@theme'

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
          <Text style={styles.MoreFriendsText}>{translate('inviteAndEarn.banners.bonusEarnedTitle')}</Text>
          <Text style={styles.BannerSubHeading}>{translate('inviteAndEarn.banners.bonusEarnedSubHeading')}</Text>
          <View style={styles.JourneySectionBlock}>
            <CustomImage source={images['image_money']} style={styles.MoneyImage} />
            <Text style={styles.JourneySectionAmount}>{convertNumberToCommasKLC(referralCode.bonusEarned)}</Text>
          </View>
          <CustomTouchableOpacity style={styles.InfoIconContainer} onPress={props.onPressBonusInfoIcon}>
            <Text style={styles.JourneySectionText}>{translate('inviteAndEarn.banners.bonusEarned')}</Text>
            <Icon
              name="info-icon-big"
              color={colors.palette.gray8C}
              size={8}
              style={styles.InfoIcon}
            />
          </CustomTouchableOpacity>
        </View>
      </View>
    </CardView>
  )
})

export default BonusEarnedBanner
