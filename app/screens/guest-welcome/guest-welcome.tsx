import * as React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { styles } from './guest-welcome.styles'
import { Device, images } from '@utils'
import { StatusBar, ScreenHeader } from '../../components'
import { colors, Icon } from '@theme'
import { config } from '@config'
import { CustomImage, CustomImageBackground } from '@components'
import FastImage from 'react-native-fast-image'
import Carousel, { Pagination } from 'react-native-snap-carousel'
import { useCallback, useState } from 'react'

const pokerBaaziLogo = images['image_pokerbaazi_logo']
const welcomeBackground = images['image_welcome_background']
const welcomeBanner = images['welcome_banner']

export interface LoginWelcomeScreenProps {
}

const testID = 'StartScreen'

const BUTTON_ACTIVE_OPACITY = 0.6

const carouselItems = [
  {
    index: welcomeBanner,
    title: "Welcome to PokerBaazi",
    text: "Ready to start winning? Swipe left to learn the basics of online poker",
  },
  {
    image: '1',
    title: "Chose your game",
    text: "Ready to start winning? Swipe left to learn the basics of online poker",
  },
  {
    image: '2',
    title: "Customize your poker table",
    text: "Ready to start winning? Swipe left to learn the basics of online poker",
  },
  {
    image: '3',
    title: "Express yourself",
    text: "Ready to start winning? Swipe left to learn the basics of online poker",
  }
]

export const GuestWelcome: React.FunctionComponent<LoginWelcomeScreenProps> = () => {
  const navigation = useNavigation()
  const [activeSlide, setActiveSlide] = useState(0)

  const getImageSource = useCallback((index) => {
    let imageSrc = welcomeBanner
    switch (index) {
      case 0:
        imageSrc = welcomeBanner
        break
      case 1:
        imageSrc = welcomeBanner
        break
      case 2:
        imageSrc = welcomeBanner
        break
      case 3:
        imageSrc = welcomeBanner
        break
    }
    return imageSrc
  }, [])

  const renderWelcomeCarousel = useCallback(({ item }) =>
    <View style={styles.CarouselContainer}>
      <View style={styles.CarouselImageContainer}>
        <CustomImage resizeMode={FastImage.resizeMode.contain} style={styles.CarouselImage} source={getImageSource(item.index)}/>
      </View>
      {/* <View style={styles.CarouselTextContainer}> */}
      {/*  <Text style={styles.CarouselTextHeading}>{item.title}</Text> */}
      {/*  <Text style={styles.CarouselTextDetail}>{item.text}</Text> */}
      {/* </View> */}
    </View>
  , [])

  const displayPagination = () => (
    <Pagination
      dotsLength={carouselItems.length}
      activeDotIndex={activeSlide}
      containerStyle={styles.PaginationContainer}
      dotStyle={styles.PaginationDotActive}
      inactiveDotStyle={styles.PaginationDotInactive}
      inactiveDotOpacity={0.4}
      inactiveDotScale={0.6}
    />
  )

  return (
    <CustomImageBackground style={styles.BackgroundImageContainer} source={welcomeBackground}>
      <SafeAreaView
        accessibilityLabel={testID}
        testID={testID}
        style={styles.Container}
        edges={Device.isIOS ? ['bottom'] : []}
      >
        {!Device.isRelease && <ScreenHeader title={'Register'} showBackButton={true} containerStyle={styles.ScreenHeader}/>}
        <StatusBar barStyle={'light-content'} translucent={true}/>
        <View style={styles.Container}>
          <View style={styles.TopContainer}>
            <View style={styles.LogoContainer}>
              <CustomImage style={styles.PokerBaaziImage} source={pokerBaaziLogo}/>
              <Icon name={'pokerbaazi-text'} size={18} color={colors.palette.white} />
            </View>
            <Text style={styles.IndiaKhelgaText}>#RaiseYourGame</Text>
          </View>
          <View style={styles.MiddleContainer}>
            <View style={styles.CarouselOuterContainer}>
              <Carousel
                layout={'default'}
                data={carouselItems}
                sliderWidth={Device.screenWidth}
                itemWidth={Device.screenWidth}
                renderItem={renderWelcomeCarousel}
                vertical={false}
                autoplay={true}
                autoplayDelay={5000}
                autoplayInterval={5000}
                inactiveSlideOpacity={0}
                inactiveSlideScale={0.8}
                onScrollIndexChanged={ index => setActiveSlide(index) }
                loop={false}
              />
              { displayPagination() }
            </View>
          </View>
          <View style={styles.BottomContainer}>
            <TouchableOpacity
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={styles.ButtonStyle}
              onPress={() => navigation.navigate('GuestRegister')}
            >
              <Text style={styles.RegisterText}>REGISTER</Text>
            </TouchableOpacity>
            <View style={styles.LoginContainer}>
              <TouchableOpacity
                hitSlop={styles.HitSlop}
                activeOpacity={BUTTON_ACTIVE_OPACITY}
                onPress={() => navigation.navigate('GuestRegisterInvite')}
              >
                <Text style={styles.LoginTextOne}>Invited by a friend?</Text>
                <Text style={styles.LoginTextTwo}>Enter Code</Text>
              </TouchableOpacity>
              <TouchableOpacity
                hitSlop={styles.HitSlop}
                activeOpacity={BUTTON_ACTIVE_OPACITY}
                onPress={() => navigation.navigate('GuestLoginCredentials')}
              >
                <Text style={styles.LoginTextOne}>Already a user?</Text>
                <Text style={[styles.LoginTextTwo, styles.LoginTextPosition]}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </CustomImageBackground>
  )
}
