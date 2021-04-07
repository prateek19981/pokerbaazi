import React from 'react'
import { Pressable, Text, TouchableOpacity, View, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { deeplinkNavigate, Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { CustomImage, ScreenHeader } from '@components'
import { styles } from './info.style'
import { colors } from '@theme'
import FastImage from 'react-native-fast-image'
import { useStores } from '@models'
import CountDown from './components/countdown'
import { useNavigation } from '@react-navigation/core'

export interface SpecialSeriesInfoProps {}

export const Info: React.FunctionComponent<SpecialSeriesInfoProps> = observer(() => {
  const stores = useStores()
  const navigation = useNavigation()
  const { info } = stores.PokerSpecialSeriesStore.tabsInfo
  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
      <ScrollView>
        <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
        <CustomImage
          resizeMode={FastImage.resizeMode.contain}
          style={styles.MainBanner}
          source={{ uri: info.mainBannerUri }}
        />
        {info.countdownSection.countdownAvailable && (
          <View style={styles.CountDownContainer}>
            <Text style={styles.CountDownHeader}>{info.countdownSection.countdownTitle}</Text>
            <CountDown
              timeLeft={(Number(new Date(info.countdownSection.countdownEndTime)) - Date.now()) / 1000}
              onFinish={() => console.log('Finished')}
            />
          </View>
        )}
        {info.primaryCTA.primaryCTAAvailable && (
          <Pressable
            style={styles.PrimaryCTAButton}
            onPress={() => deeplinkNavigate(navigation, info.primaryCTA.deeplinkParams, true)}
          >
            <Text style={styles.PrimaryCTAText}>{info.primaryCTA.primaryCTATitle}</Text>
          </Pressable>
        )}
        {info.banners.map(banner => (
          <Pressable key={banner.imageUri} onPress={() => deeplinkNavigate(navigation, banner.deeplinkParams, true)}>
            <CustomImage
              resizeMode={FastImage.resizeMode.contain}
              style={styles.Banner}
              source={{ uri: banner.imageUri }}
            />
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  )
})
