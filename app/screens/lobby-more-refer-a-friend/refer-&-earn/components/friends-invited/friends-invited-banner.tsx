import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { useTheme } from '@theme'

import MaskGroupIcon from '../../assets/mask-group.svg'

import { makeStyles } from './friends-invited-banner.styles'

const FriendsInvitedBanner: React.FunctionComponent = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { referralCode } = store.ReferralStore

  return (
    <CardView>
      <View style={styles.InviteBanner}>
        <CustomImage source={images['image_refer_target']} contentFit={'cover'} style={styles.InviteBannerImage} />
        <View>
          <CustomText style={styles.MoreFriendsText}>{translate('inviteAndEarn.banners.friendsInvitedTitle')}</CustomText>
          <CustomText style={styles.InviteFriendsSubText}>{translate('inviteAndEarn.banners.friendsInvitedSubHeading')}</CustomText>

          <View style={styles.JourneySectionBlock}>
            <MaskGroupIcon width={'18'} height={'18'} style={styles.GroupIcon} />
            <CustomText style={styles.JourneySectionAmount}>{referralCode.friendsInvited}</CustomText>
          </View>
          <CustomText style={styles.JourneySectionText}>{translate('inviteAndEarn.banners.friendsInvited')}</CustomText>
        </View>
      </View>
    </CardView>
  )
})

export default FriendsInvitedBanner
