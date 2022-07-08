import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomImageBackground, CustomSafeAreaView, ScreenHeader, StatusBar, RNSnapCarousel, CustomTouchableOpacity } from '@components'
import { Device, images, initBranch, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { colors, Icon } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'

import { styles } from './guest-welcome.styles'

const { Carousel, Pagination } = RNSnapCarousel

export interface LoginWelcomeScreenProps {
}

const screenId = 'WelcomeScreen'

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
  const store = useStores()

  const [activeSlide, setActiveSlide] = useState(0)
  const branchUnsubscribe = useRef(null)

  const onLoginPress = useRef(() => {
    navigation.navigate('GuestLoginMobileNumber')
    trackCustomEventFirebase(TRACK_EVENTS.LOGIN_BUTTON_CLICK, store.AuthStore,
      {
        clicked_item_text: 'Login',
        clicked_item_section: screenId,
      }
    )
  }).current

  const onRegisterPress = useRef(() => {
    navigation.navigate('GuestRegister')
    trackCustomEventFirebase(TRACK_EVENTS.SIGN_UP_BUTTON_CLICK, store.AuthStore,
      {
        clicked_item_text: 'Register',
        clicked_item_section: screenId,
      }
    )
  }).current

  const onEnterCodePress = useRef(() => {
    navigation.navigate('GuestLoginMobileNumber')
    trackCustomEventFirebase(TRACK_EVENTS.ENTER_CODE_BUTTON_CLICK, store.AuthStore,
      {
        clicked_item_text: 'Enter Code',
        clicked_item_section: screenId,
      }
    )
  }).current

  useEffect(() => {
    (async () => {
      branchUnsubscribe.current = await initBranch(navigation, store)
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

  return (
    <CustomImageBackground style={styles.BackgroundImageContainer} source={images['image_welcome_background']}>
      <CustomSafeAreaView
        accessibilityLabel={screenId}
        testID={screenId}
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
            <Text style={styles.IndiaKhelegaText}>{translate('welcome.indiaBiggestPlatform')}</Text>
          </View>
          <View style={styles.MiddleContainer}>
            <View style={styles.CarouselOuterContainer}>
              <Carousel
                layout={'default'}
                data={finalCarouselItems}
                doubleStack={false}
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
              <Pagination
                dotsLength={finalCarouselItems.length}
                activeDotIndex={activeSlide}
                containerStyle={styles.PaginationContainer}
                dotStyle={styles.PaginationDotActive}
                inactiveDotStyle={styles.PaginationDotInactive}
                inactiveDotOpacity={0.4}
                inactiveDotScale={0.6}
              />
            </View>
          </View>
          <View style={styles.BottomContainer}>
            <CustomTouchableOpacity style={styles.ButtonStyle} onPress={onRegisterPress}>
              <Text style={styles.RegisterText}>{translate('welcome.register')}</Text>
            </CustomTouchableOpacity>
            <View style={styles.LoginContainer}>
              {
                !Device.isSchool
                  ? <CustomTouchableOpacity hitSlop={styles.HitSlop} onPress={onEnterCodePress}>
                      <Text style={styles.LoginTextOne}>{translate('welcome.invitedByFriend')}</Text>
                      <Text style={styles.LoginTextTwo}>{translate('welcome.enterCode')}</Text>
                    </CustomTouchableOpacity>
                  : <View/>
              }
              <CustomTouchableOpacity hitSlop={styles.HitSlop} onPress={onLoginPress}>
                <Text style={styles.LoginTextOne}>{translate('welcome.alreadyUser')}</Text>
                <Text style={[styles.LoginTextTwo, styles.LoginTextPosition]}>{translate('welcome.login')}</Text>
              </CustomTouchableOpacity>
            </View>
          </View>
        </View>
      </CustomSafeAreaView>
    </CustomImageBackground>
  )
}
