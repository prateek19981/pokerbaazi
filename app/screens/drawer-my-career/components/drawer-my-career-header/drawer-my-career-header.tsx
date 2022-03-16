import { IconHeader } from '@components'
import { useTheme } from '@theme'
import { DATE_FORMAT, formatDate, images } from '@utils'
import React from 'react'
import { View, Text, Animated } from 'react-native'
import { makeStyles } from './drawer-my-career-header.styles'
import LocationIcon from '../../assets/location.svg'
import TimeIcon from '../../assets/time.svg'
import MobileIcon from '../../assets/mobile.svg'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'

interface DrawerMyCareerHeaderProps {
  headerHeight?: any
  offset?: any
  headerMaxHeight?: any
  headerScrollDistance?: any
  userName: string
}

export const DrawerMyCareerHeader: React.FunctionComponent<DrawerMyCareerHeaderProps> = (props) => {
  const { offset, headerHeight, headerMaxHeight: HEADER_MAX_HEIGHT, headerScrollDistance: HEADER_SCROLL_DISTANCE, userName } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()
  const { userData } = store.WinnersStore
  const { location = '', regDate = '' } = userData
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

  return (
        <>
          <IconHeader
            onPress={() => navigation && navigation.goBack()}
            icon='header-back'
            size={34}
            color={'white'}
            style={styles.IconBack}
          />
          <Animated.Text style={[
            styles.HeaderTitle,
            { opacity: Animated.add(0, Animated.multiply(offset, 0.005)) }]}>
            My Game Profile
          </Animated.Text>
          <Animated.View style={[
            styles.HeaderUserDetails,
            { marginTop: headerHeight || 0, zIndex: 1 },
          ]}>
            <Animated.View style={[styles.OverlayView, {
              opacity: Animated.add(0.5, Animated.multiply(offset, 0.1))
            }]} />
            <View style={styles.UserNamePhoneDetails}>
              <Text style={styles.UserName}>{userName}</Text>
              <View style={styles.PhoneNoContainer}><MobileIcon/><Text style={styles.PhoneNo}>{personalInformation?.mobile}</Text></View>
            </View>
            <View style={styles.UserLocationPlayingStatus}>
              <View style={styles.LocationContainer}>
                {
                  location
                    ? <>
                      <LocationIcon/><Text style={styles.Location}>{location}</Text>
                    </>
                    : null
                }
              </View>
              <View style={styles.PlayingStatusContainer}><TimeIcon/><Text style={styles.PlayingStatus}>{`Playing Since ${formatDate(regDate, DATE_FORMAT.MMM_YY)}`}</Text></View>
            </View>
          </Animated.View>
          <Animated.Image
            resizeMode={'stretch'}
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
}
