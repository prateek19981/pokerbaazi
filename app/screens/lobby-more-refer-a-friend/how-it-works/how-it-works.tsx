import * as React from 'react'
import { Text, View } from 'react-native'
import { styles } from './how-it-works.styles'
import { useStores } from '@models'
import { CustomImage } from '@components'
import { Device, ScrollView } from '@utils'
import { HIW_IMAGE_MAX_WIDTH } from '@constants'
import { translate } from '@translate'
import InviteBanner from '../invite-banner/invite-banner'
import { ReferralTopNavigator } from '../../..//navigation/lobby-more-refer-a-friend-navigator'
import { HowItWorksProps } from './how-it-works.props'
import NotEligibleForInvite from '../components/not-eligible-for-invite/not-eligible-for-invite'

const HowItWorks: React.FunctionComponent<HowItWorksProps> = (props) => {
  const store = useStores()
  const { referralCode } = store.ReferralStore

  if (referralCode?.rafStatus !== 'active') {
    return <NotEligibleForInvite />
  }

  const { activeTab, setActiveTab } = props
  const referFriendBanner = store?.AppConfigStore?.referFriendBannerHowItWorks
  const IMAGE_ASPECT_RATIO =
    (referFriendBanner?.width || Device.screenWidth) / (referFriendBanner?.height || Device.screenWidth / 0.68)
  const IMAGE_WIDTH = Device.screenWidth < HIW_IMAGE_MAX_WIDTH ? Device.screenWidth : HIW_IMAGE_MAX_WIDTH
  const IMAGE_HEIGHT = IMAGE_WIDTH / IMAGE_ASPECT_RATIO

  return (
    <ScrollView stickyHeaderIndices={[1]}>
      <InviteBanner />
      <View>
        <ReferralTopNavigator {...props} setActiveTab={(tab) => setActiveTab(tab)} activeTab={activeTab} />
      </View>
      <View style={styles.HowItWorksContainer}>
        {referFriendBanner?.imageUri ? (
          <ScrollView>
            <CustomImage
              style={{
                width: IMAGE_WIDTH,
                height: IMAGE_HEIGHT,
              }}
              resizeMode={'contain'}
              source={{ uri: referFriendBanner?.imageUri }}
            />
          </ScrollView>
        ) : (
          <View style={styles.NoImageContainer}>
            <Text style={styles.NoImageText}>{translate('inviteAndEarn.howItWorks.somethingWentWrong')}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  )
}

export default HowItWorks
