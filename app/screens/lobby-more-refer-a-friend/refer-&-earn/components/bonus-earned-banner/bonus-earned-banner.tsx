import React from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'

import { styles } from './bonus-earned-banner.styles'
import { translate } from '@translate'

const BonusEarnedBanner: React.FunctionComponent = observer(() => {
  const store = useStores()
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
          <Text style={styles.JourneySectionText}>{translate('inviteAndEarn.banners.bonusEarned')}</Text>
        </View>
      </View>
    </CardView>
  )
})

export default BonusEarnedBanner
