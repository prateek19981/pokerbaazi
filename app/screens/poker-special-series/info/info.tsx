import React from 'react'
import { Text, View, ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomSafeAreaView, CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { convertToLocalTimestamp, deeplinkNavigate, Device } from '@utils'
import { useStores } from '@models'

import CountDown from './components/countdown'

import { styles, SECONDARY_BANNER_WIDTH, SECONDARY_BANNER_HORIZONTAL_WIDTH } from './info.style'

export interface SpecialSeriesInfoProps {
  specialSeriesId: string
}

export const Info: React.FunctionComponent<SpecialSeriesInfoProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { tabsInfo, isLoading } = store.PokerSpecialSeriesStore
  const info = tabsInfo?.info

  const MAIN_BANNER_WIDTH_ASPECT_RATIO = info?.mainBanner?.width / info?.mainBanner?.height
  const MAIN_BANNER_WIDTH = Device.screenWidth
  const MAIN_BANNER_HEIGHT = MAIN_BANNER_WIDTH / MAIN_BANNER_WIDTH_ASPECT_RATIO

  if (!info && !isLoading) {
    return (
      <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
        <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      </CustomSafeAreaView>
    )
  }
  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      {isLoading ? (
        <LoadProgress visible />
      ) : (
        <ScrollView>
          {info.mainBanner?.uri && (
            <CustomTouchableOpacity onPress={() => deeplinkNavigate(navigation, info.mainBanner?.deeplinkParams, store)}>
              <CustomImage
                resizeMode={'contain'}
                style={{ width: MAIN_BANNER_WIDTH, height: MAIN_BANNER_HEIGHT }}
                source={{ uri: info.mainBanner?.uri }}
              />
            </CustomTouchableOpacity>
          )}
          {info.countdownSection?.countdownAvailable && (
            <View style={styles.CountDownContainer}>
              <Text style={styles.CountDownHeader}>{info.countdownSection.countdownTitle}</Text>
              <CountDown
                timeLeft={(convertToLocalTimestamp(info.countdownSection.countdownEndTime).getTime() - Date.now()) / 1000}
                onFinish={() => {}}
              />
            </View>
          )}
          {info.primaryCTA?.primaryCTAAvailable && (
            <CustomTouchableOpacity
              style={styles.PrimaryCTAButton}
              onPress={() => deeplinkNavigate(navigation, info.primaryCTA.deeplinkParams, store)}
            >
              <Text style={styles.PrimaryCTAText}>{info.primaryCTA.primaryCTATitle}</Text>
            </CustomTouchableOpacity>
          )}
          <View style={styles.BannerContainer}>
            {info.bannersGroup.map(bannerGroup => (
              <View key={bannerGroup.key} style={styles.BannerScrollableContainer}>
                {!(bannerGroup.mainTitle === "") && <Text style={styles.BannerMainTitle}>{bannerGroup.mainTitle}</Text>}
                {!(bannerGroup.subTitle === "") && <Text style={styles.BannerSubTitle}>{bannerGroup.subTitle}</Text>}
                <ScrollView style={styles.BannerScrollableView} horizontal={bannerGroup.scrollType === 'horizontal'}>
                  {bannerGroup.banners.map(banner => (
                    <CustomTouchableOpacity key={banner.imageUri} onPress={() => deeplinkNavigate(navigation, banner.deeplinkParams, store)}>
                      <CustomImage
                        resizeMode={'contain'}
                        style={[
                          bannerGroup.scrollType === 'horizontal'
                            ? styles.SecondaryBannerHorizontal
                            : styles.SecondaryBanner,
                          bannerGroup.scrollType === 'horizontal'
                            ? { width: SECONDARY_BANNER_HORIZONTAL_WIDTH, height: SECONDARY_BANNER_HORIZONTAL_WIDTH / (bannerGroup.width / bannerGroup.height) }
                            : { width: SECONDARY_BANNER_WIDTH, height: SECONDARY_BANNER_WIDTH / (bannerGroup.width / bannerGroup.height) }
                        ]}
                        source={{ uri: banner.imageUri }}
                      />
                    </CustomTouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </CustomSafeAreaView>
  )
})
