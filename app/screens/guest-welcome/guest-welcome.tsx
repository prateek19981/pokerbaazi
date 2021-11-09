import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomImageBackground, CustomSafeAreaView, ScreenHeader, StatusBar, RNSnapCarousel } from '@components'
import { Device, images, initBranch } from '@utils'
import { colors, Icon } from '@theme'
import { config } from '@config'

import { styles } from './guest-welcome.styles'

const { Carousel, Pagination } = RNSnapCarousel

export interface LoginWelcomeScreenProps {
}

const testID = 'StartScreen'

const carouselItems = [
  {
    image: images['welcome_carousel_banner_1'],
  },
  {
    image: images['welcome_carousel_banner_2'],
  },
  {
    image: images['welcome_carousel_banner_3'],
  },
  {
    image: images['welcome_carousel_banner_4'],
  }
]

const freeCarouselItems = [
  {
    image: images['welcome_carousel_banner_1'],
  },
  {
    image: images['welcome_carousel_banner_2'],
  },
  {
    image: images['welcome_carousel_banner_3'],
  }
]

const schoolCarouselItems = [
  {
    image: images['welcome_carousel_banner_1'],
  }
]

const finalCarouselItems = Device.isFree ? freeCarouselItems : Device.isSchool ? schoolCarouselItems : carouselItems

export const GuestWelcome: React.FunctionComponent<LoginWelcomeScreenProps> = () => {
  const navigation = useNavigation()
  const [activeSlide, setActiveSlide] = useState(0)
  const branchUnsubscribe = useRef(null)

  useEffect(() => {
    (async () => {
      branchUnsubscribe.current = await initBranch(navigation, false)
    })()
    return branchUnsubscribe.current
  }, [])

  const renderWelcomeCarousel = useCallback(({ item }) =>
    <View style={styles.CarouselContainer}>
      <View style={styles.CarouselImageContainer}>
        <CustomImage resizeMode={'contain'} style={styles.CarouselImage} source={item.image}/>
      </View>
    </View>
  , [])

  const displayPagination = () => (
    <Pagination
      dotsLength={finalCarouselItems.length}
      activeDotIndex={activeSlide}
      containerStyle={styles.PaginationContainer}
      dotStyle={styles.PaginationDotActive}
      inactiveDotStyle={styles.PaginationDotInactive}
      inactiveDotOpacity={0.4}
      inactiveDotScale={0.6}
    />
  )

  return (
    <CustomImageBackground style={styles.BackgroundImageContainer} source={images['image_welcome_background']}>
      <CustomSafeAreaView
        accessibilityLabel={testID}
        testID={testID}
        style={styles.Container}
        edges={Device.isIOS ? ['bottom'] : []}
      >
        {Device.isDebug && <ScreenHeader title={'Register'} showBackButton={true} containerStyle={styles.ScreenHeader}/>}
        <StatusBar barStyle={'light-content'} translucent={true}/>
        <View style={styles.Container}>
          <View style={styles.TopContainer}>
            {Device.isFree ? (
              <View style={styles.LogoContainer}>
                <CustomImage style={styles.PokerBaaziFreeImage} source={images['image_pokerbaazi_logo_free']}/>
              </View>
            ) : (
              <View style={styles.LogoContainer}>
                <CustomImage style={styles.PokerBaaziImage} source={images['image_pokerbaazi_logo']}/>
                <Icon name={'pokerbaazi-text'} size={18} color={colors.palette.white} />
              </View>
            )}
            <Text style={styles.IndiaKhelgaText}>India's Biggest Poker Platform</Text>
          </View>
          <View style={styles.MiddleContainer}>
            <View style={styles.CarouselOuterContainer}>
              <Carousel
                layout={'default'}
                data={finalCarouselItems}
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
              activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              style={styles.ButtonStyle}
              onPress={() => navigation.navigate('GuestRegister')}
            >
              <Text style={styles.RegisterText}>REGISTER</Text>
            </TouchableOpacity>
            <View style={styles.LoginContainer}>
              {!Device.isSchool ? <TouchableOpacity
                hitSlop={styles.HitSlop}
                activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                onPress={() => navigation.navigate('GuestRegisterInvite')}
              >
                <Text style={styles.LoginTextOne}>Invited by a friend?</Text>
                <Text style={styles.LoginTextTwo}>Enter Code</Text>
              </TouchableOpacity> : <View/>}
              <TouchableOpacity
                hitSlop={styles.HitSlop}
                activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                onPress={() => navigation.navigate('GuestLoginMobileNumber')}
              >
                <Text style={styles.LoginTextOne}>Already a user?</Text>
                <Text style={[styles.LoginTextTwo, styles.LoginTextPosition]}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </CustomSafeAreaView>
    </CustomImageBackground>
  )
}
