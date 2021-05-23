import React from 'react'
import { Text, TouchableOpacity, View, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { converToLocalTimestamp, deeplinkNavigate, Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { CustomImage, LoadProgress, ScreenHeader, AudioPlayerComponent } from '@components'
import { styles } from './info.style'
import { colors } from '@theme'
import FastImage from 'react-native-fast-image'
import { useStores } from '@models'
import CountDown from './components/countdown'
import { useNavigation } from '@react-navigation/core'

import { prop } from 'ramda'

export interface SpecialSeriesInfoProps {
  specialSeriesId: string
}

export const Info: React.FunctionComponent<SpecialSeriesInfoProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { specialSeriesId } = props
  const { tabsInfo, isLoading, isNPS } = store.PokerSpecialSeriesStore
  const info = tabsInfo?.info

  if (!info && !isLoading) {
    return (
      <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
        <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      </SafeAreaView>
    )
  }
  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      {isNPS ? <AudioPlayerComponent playerType={'large'}/> : null}
      {isLoading ? (
        <LoadProgress visible />
      ) : (
        <ScrollView>
          {info.mainBannerUri && (
            <CustomImage
              resizeMode={FastImage.resizeMode.contain}
              style={styles.MainBanner}
              source={{ uri: info.mainBannerUri }}
            />
          )}
          {info.countdownSection?.countdownAvailable && (
            <View style={styles.CountDownContainer}>
              <Text style={styles.CountDownHeader}>{info.countdownSection.countdownTitle}</Text>
              <CountDown
                timeLeft={(converToLocalTimestamp(info.countdownSection.countdownEndTime).getTime() - Date.now()) / 1000}
                onFinish={() => console.log('Finished')}
              />
            </View>
          )}
          {info.primaryCTA?.primaryCTAAvailable && (
            <TouchableOpacity
              style={styles.PrimaryCTAButton}
              activeOpacity={0.6}
              onPress={() => deeplinkNavigate(navigation, info.primaryCTA.deeplinkParams, true)}
            >
              <Text style={styles.PrimaryCTAText}>{info.primaryCTA.primaryCTATitle}</Text>
            </TouchableOpacity>
          )}
          <View style={styles.BannerContainer}>
            {info.banners.map(banner => (
              <TouchableOpacity
                key={banner.imageUri}
                activeOpacity={0.6}
                onPress={() => deeplinkNavigate(navigation, banner.deeplinkParams, true)}
              >
                <CustomImage
                  resizeMode={FastImage.resizeMode.contain}
                  style={styles.SecondaryBanner}
                  source={{ uri: banner.imageUri }}
                />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  )
})
