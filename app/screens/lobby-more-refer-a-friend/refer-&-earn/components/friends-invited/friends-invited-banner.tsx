import React from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import MaskGroupIcon from '../../assets/mask-group.svg'

import { makeStyles } from './friends-invited-banner.styles'
import { translate } from '@translate'
import { useTheme } from '@theme'

const FriendsInvitedBanner: React.FunctionComponent = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { referralCode } = store.ReferralStore

  return (
    <CardView>
      <View style={styles.InviteBanner}>
        <CustomImage source={images['image_refer_target']} resizeMode="cover" style={styles.InviteBannerImage} />
        <View>
          <Text style={styles.MoreFriendsText}>{translate('inviteAndEarn.banners.friendsInvitedTitle')}</Text>
          <Text style={styles.InviteFriendsSubText}>{translate('inviteAndEarn.banners.friendsInvitedSubHeading')}</Text>

          <View style={styles.JourneySectionBlock}>
            <MaskGroupIcon width={'18'} height={'18'} style={styles.GroupIcon} />
            <Text style={styles.JourneySectionAmount}>{referralCode.friendsInvited}</Text>
          </View>
          <Text style={styles.JourneySectionText}>{translate('inviteAndEarn.banners.friendsInvited')}</Text>
        </View>
      </View>
    </CardView>
  )
})

export default FriendsInvitedBanner
