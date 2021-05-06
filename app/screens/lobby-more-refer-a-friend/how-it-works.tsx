import * as React from 'react'
import { Text, View } from 'react-native'
import { styles } from './lobby-more-refer-a-friend.styles'
import { useStores } from '@models'
import { CustomImage } from '@components'
import FastImage from 'react-native-fast-image'
import { Device } from '@utils'
import { ScrollView } from 'react-native-gesture-handler'

const IMAGE_MAX_WIDTH = 500

export interface HowItWorksProps {
}

export const HowItWorks: React.FunctionComponent<HowItWorksProps> = props => {
  const store = useStores()
  const referFriendBanner = store?.AppConfigStore?.referFriendBanner?.howItWorks
  const IMAGE_ASPECT_RATIO = (referFriendBanner?.width || Device.screenWidth) / (referFriendBanner?.height || (Device.screenWidth / 0.68))
  const IMAGE_WIDTH = Device.screenWidth < IMAGE_MAX_WIDTH ? Device.screenWidth : IMAGE_MAX_WIDTH
  const IMAGE_HEIGHT = IMAGE_WIDTH / IMAGE_ASPECT_RATIO
  return (
    <View style={styles.HowItWorksContainer}>
      {referFriendBanner?.imageUri ? (
        <ScrollView>
          <CustomImage
            style={{
              width: IMAGE_WIDTH,
              height: IMAGE_HEIGHT
            }}
            resizeMode={FastImage.resizeMode.contain}
            source={{ uri: referFriendBanner?.imageUri }}
          />
        </ScrollView>
      ) : (
        <View style={styles.NoImageContainer}>
          <Text style={styles.NoImageText}>Something went wrong. Please try again later.</Text>
        </View>
      )}
    </View>
  )
}
