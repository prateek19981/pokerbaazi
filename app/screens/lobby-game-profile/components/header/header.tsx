import { CustomTouchableOpacity } from '@components'
import { Icon, useTheme } from '@theme'
import { DATE_FORMAT, formatDate, images } from '@utils'
import React, { useEffect } from 'react'
import { ActivityIndicator, Animated, Text, View } from 'react-native'
import { makeStyles } from './header.styles'
import LocationIcon from '../../assets/location.svg'
import TimeIcon from '../../assets/time.svg'
import MobileIcon from '../../assets/mobile.svg'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { HeaderProps } from './header.props'

export const Header: React.FunctionComponent<HeaderProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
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

  useEffect(() => {
    return () => {
      store.WinnersStore.resetWinnerUserData()
    }
  }, [])

  const { userData, isBasicUserDetailLoading } = store.WinnersStore
  const { location = '-', regDate = '', mobile = '-' } = userData
  const { personalInformation } = store.UserStore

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
  return (
    <>
      <CustomTouchableOpacity onPress={() => navigation && navigation.goBack()} hitSlop={{ top: 40, left: 40, right: 40, bottom: 40 }} style={styles.IconBack}>
        <Icon name={'header-cross'} size={28} color={colors.palette.white} />
      </CustomTouchableOpacity>
      <Animated.Text
        style={[
          styles.HeaderTitle,
          { opacity: Animated.add(0, Animated.multiply(offset, 0.005)) }
        ]}
      >Game Career</Animated.Text>
      <Animated.View style={[
        styles.HeaderUserDetails,
        { marginTop: headerHeight || 0, zIndex: 1 },
      ]}>
        <Animated.View style={[styles.OverlayView, {
          opacity: Animated.add(0.5, Animated.multiply(offset, 0.1))
        }]} />
        <View style={styles.UserNamePhoneDetails}>
          <Text style={styles.UserName}>{userName}</Text>
          <View style={styles.PhoneNoContainer}>
            <MobileIcon/>
            {
              isBasicUserDetailLoading
                ? <ActivityIndicator color={colors.palette.white} style={styles.LoadingDetails}/>
                : <Text style={styles.PhoneNo}>{finalMobile || "99xxxxxx71"}</Text>
            }
          </View>
        </View>
        <View style={styles.UserLocationPlayingStatus}>
          <View style={styles.LocationContainer}>
            <LocationIcon/>
            {
              isBasicUserDetailLoading
                ? <ActivityIndicator color={colors.palette.white} style={styles.LoadingDetails} />
                : <Text style={styles.Location}>{location || "-"}</Text>
            }
          </View>
          <View style={styles.PlayingStatusContainer}>
            <TimeIcon/>
            {
              isBasicUserDetailLoading
                ? <ActivityIndicator color={colors.palette.white} style={styles.LoadingDetails} />
                : <Text style={styles.PlayingStatus}>{`Playing Since ${formatDate(regDate, DATE_FORMAT.MMM_YYYY)}`}</Text>
            }
          </View>
        </View>
      </Animated.View>
      <Animated.Image
        resizeMode={'cover'}
        source={images['my_career_header_bg_image']}
        style={[
          styles.BgImage,
          { height: Animated.subtract(HEADER_MAX_HEIGHT + 66, Animated.multiply(offset, 1)), zIndex: -1 },
          { opacity: imageOpacity, transform: [{ translateY: imageTranslate }] },
          { maxHeight: HEADER_MAX_HEIGHT + 66 }
        ]}
      />
    </>
  )
})
