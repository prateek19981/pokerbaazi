import React, { useRef } from 'react'
import { ActivityIndicator, Animated, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { AnimatedCustomImage, CustomAnimatedText, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { useTheme } from '@theme'
import { AudioPlayer, DATE_FORMAT, Device, formatDate, images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'

import LocationIcon from '../../assets/location.svg'
import TimeIcon from '../../assets/time.svg'
import MobileIcon from '../../assets/mobile.svg'

import { HeaderProps } from './header.props'
import { makeStyles } from './header.styles'
import { AppLanguage } from '../../../../models/app-state'

export const Header: React.FunctionComponent<HeaderProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const store = useStores()

  const {
    offset,
    headerHeight,
    headerMaxHeight: HEADER_MAX_HEIGHT,
    headerScrollDistance: HEADER_SCROLL_DISTANCE,
    userName,
    userId
  } = props

  const { winnersData, defaultWinnerData, isBasicUserDetailLoading } = store.WinnersStore
  const { location = '-', regDate = '', mobile = '-' } = winnersData[userId] || defaultWinnerData
  const { personalInformation } = store.UserStore
  const { myCareerConfig } = store.AppStaticConfigStore

  const imageOpacity = offset.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE],
    outputRange: [1, 0.8, 0],
    extrapolate: 'clamp',
  })

  const imageTranslate = offset.interpolate({
    inputRange: [0, HEADER_SCROLL_DISTANCE],
    outputRange: [0, 0],
    extrapolate: 'clamp',
  })

  let finalMobile = mobile
  if (userId === store.AuthStore.userId && personalInformation?.mobile) {
    finalMobile = personalInformation?.mobile
  }

  const onPressWhatAreStats = () => {
    const { uriEn, uriHi, videoWidthDeviceRatio = 0.95, videoAspectRatio = 1.25 } = myCareerConfig
    const { appLanguage } = store.AppStateStore
    const uri = appLanguage === AppLanguage.HINDI ? uriHi : uriEn

    const width = Device.windowWidth * videoWidthDeviceRatio
    const height = width / videoAspectRatio

    store.AppStateStore.showFloatingVideoPlayer(true, uri, width, height)

    trackEventCleverTap(TRACK_EVENTS.UNDERSTAND_STATS_CLICKED, store.AuthStore, { screen_name: 'Career' })
  }

  const onAvatarPress = useRef(async () => {
    AudioPlayer.playClickSound()
    navigation.goBack()
  }).current

  return (
    <>
      <CustomTouchableOpacity onPress={onAvatarPress} hitSlop={{ top: 40, left: 40, right: 40, bottom: 40 }} style={styles.IconBack}>
        <Icon name={'header-back'} size={34} color={colors.palette.white} />
      </CustomTouchableOpacity>
      {
        (myCareerConfig?.showWhatAreStats && myCareerConfig?.whatAreStatsLink && myCareerConfig?.whatAreStatsText)
          ? <CustomTouchableOpacity onPress={onPressWhatAreStats} style={styles.WhatAreStats}>
              <View style={styles.WhatAreStatsPlayContainer}>
                <Icon name='media-play' size={8} color={colors.palette.white} />
              </View>
              <CustomText style={styles.WhatAreStatsText}>{myCareerConfig?.whatAreStatsText}</CustomText>
              <Icon name='ios-arrow-forward' size={15} color={colors.palette.grey9A} />
            </CustomTouchableOpacity>
          : null
      }
      <CustomAnimatedText style={[styles.HeaderTitle, { opacity: Animated.add(0, Animated.multiply(offset, 0.005)) }]}>
        Game Career
      </CustomAnimatedText>
      <Animated.View style={[styles.HeaderUserDetails, { marginTop: headerHeight || 0 }]}>
        <Animated.View style={[styles.OverlayView, { opacity: Animated.add(0.5, Animated.multiply(offset, 0.1)) }]} />
        <View style={styles.UserNamePhoneDetails}>
          <CustomText style={styles.UserName}>{userName}</CustomText>
          <View style={styles.PhoneNoContainer}>
            <MobileIcon/>
            {
              isBasicUserDetailLoading
                ? <ActivityIndicator color={colors.palette.white} style={styles.LoadingDetails}/>
                : <CustomText style={styles.PhoneNo}>{finalMobile || "99xxxxxx71"}</CustomText>
            }
          </View>
        </View>
        <View style={styles.UserLocationPlayingStatus}>
          <View style={styles.LocationContainer}>
            <LocationIcon/>
            {
              isBasicUserDetailLoading
                ? <ActivityIndicator color={colors.palette.white} style={styles.LoadingDetails} />
                : <CustomText style={styles.Location}>{location || "-"}</CustomText>
            }
          </View>
          <View style={styles.PlayingStatusContainer}>
            <TimeIcon/>
            {
              isBasicUserDetailLoading
                ? <ActivityIndicator color={colors.palette.white} style={styles.LoadingDetails} />
                : <CustomText style={styles.PlayingStatus}>{`Playing Since ${formatDate(regDate, DATE_FORMAT.MMM_YYYY)}`}</CustomText>
            }
          </View>
        </View>
      </Animated.View>
      <AnimatedCustomImage
        resizeMode={'cover'}
        source={myCareerConfig?.headerImageUri ? { uri: myCareerConfig?.headerImageUri } : images['image_background_1']}
        style={[
          styles.BgImage,
          { height: Animated.subtract(HEADER_MAX_HEIGHT + 66, Animated.multiply(offset, 1)) },
          { opacity: imageOpacity, transform: [{ translateY: imageTranslate }] },
          { maxHeight: HEADER_MAX_HEIGHT + 66 }
        ]}
      />
    </>
  )
})
