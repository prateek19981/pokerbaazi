import React, { useRef } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomPressable, CustomReanimatedText, CustomText, CustomTouchableOpacity, Icon, ReanimatedCustomImage } from '@components'
import { useTheme } from '@theme'
import { AudioPlayer, DATE_FORMAT, Device, formatDate, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

import LocationIcon from '../../assets/location.svg'
import TimeIcon from '../../assets/time.svg'
import MobileIcon from '../../assets/mobile.svg'

import { HeaderProps } from './header.props'
import { makeStyles } from './header.styles'
import { AppLanguage } from '../../../../models/app-state'
import Animated, { Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated'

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

  const headerImageStyle = useAnimatedStyle(() => {
    const translateY = interpolate(offset.value, [0, HEADER_SCROLL_DISTANCE], [0, 0], Extrapolation.CLAMP)
    const opacity = interpolate(offset.value, [0, HEADER_SCROLL_DISTANCE / 2, HEADER_SCROLL_DISTANCE], [1, 0.8, 0], Extrapolation.CLAMP)
    const height = HEADER_MAX_HEIGHT + 66 - offset.value

    return {
      height,
      opacity,
      transform: [{ translateY }],
      maxHeight: HEADER_MAX_HEIGHT + 66,
    }
  })

  const headerUserDetailsStyle = useAnimatedStyle(() => {
    return {
      marginTop: headerHeight.value || 0
    }
  })

  const headerTitleStyle = useAnimatedStyle(() => {
    const opacity = offset.value * 0.005
    return {
      opacity,
    }
  })

  const whatAreStatsStyle = useAnimatedStyle(() => {
    const opacity = 1 - (offset.value * 0.005)
    return {
      opacity,
    }
  })

  const overlayViewStyle = useAnimatedStyle(() => {
    const opacity = 0.5 + (offset.value * 0.1)
    return {
      opacity,
    }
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
          ? <CustomPressable animated={true} useRn={false} onPress={onPressWhatAreStats} style={[styles.WhatAreStats, whatAreStatsStyle]}>
              <View style={styles.WhatAreStatsPlayContainer}>
                <Icon name='media-play' size={8} color={colors.palette.white} />
              </View>
              <CustomText style={styles.WhatAreStatsText}>{myCareerConfig?.whatAreStatsText}</CustomText>
              <Icon name='ios-arrow-forward' size={15} color={colors.palette.grey9A} />
            </CustomPressable>
          : null
      }
      <CustomReanimatedText style={[styles.HeaderTitle, headerTitleStyle]}>
        Game Career
      </CustomReanimatedText>
      <Animated.View style={[styles.HeaderUserDetails, headerUserDetailsStyle]}>
        <Animated.View style={[styles.OverlayView, overlayViewStyle]} />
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
      <ReanimatedCustomImage
        contentFit={'cover'}
        source={myCareerConfig?.headerImageUri ? { uri: myCareerConfig?.headerImageUri } : images['image_background_1']}
        style={[styles.BgImage, headerImageStyle]}
      />
    </>
  )
})
