import * as React from 'react'
import { RefreshControl, Text, View } from 'react-native'
import { styles } from './how-it-works.styles'
import { useStores } from '@models'
import { CustomImage } from '@components'
import { Device, ScrollView } from '@utils'
import { HIW_IMAGE_MAX_WIDTH } from '@constants'
import { translate } from '@translate'
import InviteBanner from '../invite-banner/invite-banner'
import { ReferralTopNavigator } from '../../..//navigation/lobby-more-refer-a-friend-navigator'
import { HowItWorksProps } from './how-it-works.props'

const HowItWorks: React.FunctionComponent<HowItWorksProps> = (props) => {
  const {
    activeTab,
    isRefreshing,
    onShare,
    isRAFLoader,
    setIsRAFLoader,
    setActiveTab,
    onRefresh,
  } = props
  const store = useStores()
  const referFriendBanner = store?.AppConfigStore?.referFriendBannerHowItWorks
  const IMAGE_ASPECT_RATIO =
    (referFriendBanner?.width || Device.screenWidth) / (referFriendBanner?.height || Device.screenWidth / 0.68)
  const IMAGE_WIDTH = Device.screenWidth < HIW_IMAGE_MAX_WIDTH ? Device.screenWidth : HIW_IMAGE_MAX_WIDTH
  const IMAGE_HEIGHT = IMAGE_WIDTH / IMAGE_ASPECT_RATIO
  return (
    <ScrollView
      stickyHeaderIndices={[1]}
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}
    >
      <InviteBanner onShare={onShare} />
      <View>
        <ReferralTopNavigator
          {...props}
          setActiveTab={tab => setActiveTab(tab)}
          activeTab={activeTab}
          isRAFLoader={isRAFLoader}
          setIsRAFLoader={setIsRAFLoader}
        />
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
