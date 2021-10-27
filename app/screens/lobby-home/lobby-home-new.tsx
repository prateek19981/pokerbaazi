import React, { FunctionComponent, useCallback, useEffect, useRef } from 'react'
import {
  Alert,
  BackHandler,
  TouchableOpacity,
  View,
  NativeModules,
  ScrollView,
  Text,
  FlatList
} from 'react-native'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import SectionRedirection from './assets/section-redirection.svg'
import {
  AudioPlayerComponent, CardView,
  CustomImage,
  HeaderAddCashButton,
  IconHeader,
  Nudge,
  ScreenHeader,
} from '@components'
import {
  AppHaptics,
  CustomSvg,
  deeplinkNavigate,
  Device,
  initBranch,
  Storage,
  trackScreenView,
} from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { styles, HOME_BANNERS_MARGIN_H } from './lobby-home-new.styles'
import { config } from '@config'
import LobbyHomeNewConfig from './poker-home.json'

export interface LobbyHomeNewProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}

export const LobbyHomeNew: FunctionComponent<LobbyHomeNewProps> = observer(props => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()

  const { tinyCarousel = {} } = store.AppConfigStore
  const homeConfig = LobbyHomeNewConfig.homeConfig
  const screenMargin = homeConfig?.theme?.screenMargin || HOME_BANNERS_MARGIN_H

  const formattedTinyCarousel = []
  for (const key in tinyCarousel) {
    tinyCarousel[key].map((tinyCarouselItem) => (
      formattedTinyCarousel.push(tinyCarouselItem)
    ))
  }

  const { avatarImage } = store.AuthStore
  const { isNewNotificationsAvailable } = store.UserNotificationsStore
  const { lastTransaction } = store.PaymentStore

  const branchUnsubscribe = useRef(null)

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        Alert.alert("Hold on!", translate('commonMessages.exitPokerbaazi'), [
          {
            text: "Cancel",
            onPress: () => null,
            style: "cancel"
          },
          { text: "YES", onPress: () => BackHandler.exitApp() }
        ])
        return true
      }

      BackHandler.addEventListener('hardwareBackPress', onBackPress)

      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress)
    }, [])
  )

  useEffect(() => {
    (async () => {
      store.AppBannersStore.fetchAppBanners()
      store.CashierStore.getPendingBonus(true)

      trackScreenView("Home")
      await store.UserStore.getProfileDetails("Home", ['personal_info'])
      branchUnsubscribe.current = await initBranch(navigation, true)

      const iosNotification = await Storage.load('IOS_NOTIFICATION', false)

      if (Device.isAndroid) {
        NativeModules.CTNotification.readOnceAsync(data => {
          if (data) {
            const item = JSON.parse(data.data)
            deeplinkNavigate(navigation, item, store.AuthStore.isLoggedIn)
          }
        })
      }

      if (iosNotification) {
        deeplinkNavigate(navigation, iosNotification, store.AuthStore.isLoggedIn)
        Storage.remove('IOS_NOTIFICATION', false)
      }
    })()
    return () => {
      branchUnsubscribe.current && branchUnsubscribe.current()
    }
  }, [])

  useEffect(() => {
    if (isFocused) {
      store.CashierStore.getCashierData('balance-home', false, false)
      store.UserNotificationsStore.getNotificationsStatus('Lobby-home')
    }
  }, [isFocused])

  const navigateTo = (data) => {
    store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    deeplinkNavigate(navigation, data, store.AuthStore.isLoggedIn)
  }

  const navigateToNotifications = () => { navigation.navigate('UserNotifications') }

  const onRetryFailedPayment = () => { navigation.navigate('CashierAddCash') }

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton showBalance/>
      <TouchableOpacity onPress={() => navigateToNotifications()}>
        <IconHeader icon='header-notification' color={colors.palette.black} size={24} style={styles.TableRoundButton} />
        {isNewNotificationsAvailable &&
        <CustomSvg.Svg height='8' width='8' style={styles.NotificationDot}>
          <CustomSvg.Circle cx='4' cy='4' r='4' fill={colors.palette.red06} />
        </CustomSvg.Svg>}
      </TouchableOpacity>
    </View>
  )

  const renderItem = useCallback(({ item }, isHorizontal, itemWidth, itemHeight, marginRight, itemsPerRow, marginBottom, showTitle, buttonTextStyle) => {
    let width = itemWidth
    let height = itemHeight
    let marginHorizontalMultiple = 2
    let marginBottomFinal = 0
    let marginRightFinal = marginRight
    if (!isHorizontal) {
      marginHorizontalMultiple = marginHorizontalMultiple + (itemsPerRow - 1)
      width = (Device.screenWidth - (screenMargin * marginHorizontalMultiple)) / itemsPerRow
      height = width * itemHeight / itemWidth
      marginBottomFinal = marginBottom
      marginRightFinal = screenMargin
    }
    return (
      <TouchableOpacity
        activeOpacity={config.BUTTON_ACTIVE_OPACITY}
        onPress={() => navigateTo(item.deeplinkParams)}
        style={[
          styles.SectionBanner,
          { marginBottom: marginBottomFinal, marginRight: marginRightFinal }
        ]}
      >

        <CustomImage
          resizeMode={'cover'}
          style={[
            styles.SectionBannerImage,
            { width: width, height: height }
          ]}
          source={{ uri: item.imageUri }}
        />
        {showTitle && <Text style={[styles.ItemTitle, buttonTextStyle ? { ...buttonTextStyle } : { ...homeConfig.theme?.buttonTextStyle }]}>{item.buttonText}</Text>}
      </TouchableOpacity>
    )
  }, [])

  const renderScrollSection = (section) => (
    section.isHorizontal
      ? (
          <FlatList
            keyExtractor={(item, index) => (`${String(section.key)}-${String(index)}`)}
            data={section.items}
            renderItem={(item) =>
              renderItem(
                item,
                section.isHorizontal,
                section.itemWidth,
                section.itemHeight,
                section.marginRight,
                section.itemsPerRow,
                section.marginBottom,
                section.showTitle,
                section.buttonTextStyle,
              )
            }
            contentContainerStyle={styles.SectionBannersScrollableView}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
          />
        )
      : (
          <FlatList
            keyExtractor={(item, index) => (`${String(section.key)}-${String(index)}`)}
            data={section.items}
            renderItem={(item) =>
              renderItem(
                item,
                section.isHorizontal,
                section.itemWidth,
                section.itemHeight,
                section.marginRight,
                section.itemsPerRow,
                section.marginBottom,
                section.showTitle,
                section.buttonTextStyle,
              )
            }
            contentContainerStyle={styles.SectionBannersScrollableVerticalView}
            horizontal={false}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            numColumns={section.itemsPerRow}
          />
        )
  )

  const renderRecentlyPlayed = () => (
    <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
      <View style={{ paddingHorizontal: 16, marginVertical: 16, flex: 1, flexDirection: 'row' }}>
        <CardView style={{ width: 244, height: 63, borderRadius: 12, marginRight: 16, }}><Text></Text></CardView>
        <CardView style={{ width: 244, height: 63, borderRadius: 12, marginRight: 16, }}><Text></Text></CardView>
      </View>
    </ScrollView>
  )

  const renderSectionBody = (section) => {
    if (section.key) {
      switch (section.key) {
        case "RECENTLY_PLAYED":
          return renderRecentlyPlayed()
        case "TINY_CAROUSEL":
          section.items = formattedTinyCarousel
          return renderScrollSection(section)
        default:
          return renderScrollSection(section)
      }
    }
    return null
  }

  const renderSectionHeader = (section) => {
    return (
      <>
        <View style={styles.SectionHeader}>
          <View style={styles.SectionHeaderTextContainer}>
            {
              !(section.mainTitle === "") &&
              <Text
                style={[
                  styles.SectionMainTitle,
                  section.mainTitleStyle
                    ? section.mainTitleStyle
                    : homeConfig.theme?.mainTitleStyle
                ]}
              >
                {section.mainTitle}
              </Text>
            }
            {
              !(section.subTitle === "") &&
              <Text
                style={[
                  styles.SectionSubTitle,
                  section.subTitleStyle
                    ? section.subTitleStyle
                    : homeConfig.theme?.subTitleStyle
                ]}>
                {section.subTitle}
              </Text>
            }
          </View>
          {section.sectionRedirection?.redirectionAvailable &&
            <TouchableOpacity
              activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              onPress={() => navigateTo(section.sectionRedirection.deeplinkParams)}
            >
              <View
                style={[
                  styles.SectionHeaderRedirectionContainer,
                  section.sectionRedirection.redirectionContainerStyle
                    ? section.sectionRedirection.redirectionContainerStyle
                    : homeConfig.theme?.redirectionContainerStyle
                ]}
              >
                {
                  !(section.sectionRedirection?.redirectionText === "") &&
                  <Text
                    style={[
                      styles.SectionRedirectionText,
                      section.sectionRedirection.redirectionTextStyle
                        ? section.sectionRedirection.redirectionTextStyle
                        : homeConfig.theme?.redirectionTextStyle
                    ]}
                  >
                    {section.sectionRedirection?.redirectionText}
                  </Text>
                }
                <SectionRedirection/>
              </View>
            </TouchableOpacity>
          }
        </View>
      </>
    )
  }

  const renderHomeScreen = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
    >
      <View style={styles.SectionParentContainer}>
        {homeConfig.sections.map((section) => (
          <View key={section.key} style={styles.SectionContainer}>
            {renderSectionHeader(section)}
            {renderSectionBody(section)}
          </View>
        ))}
      </View>
    </ScrollView>
  )

  const getCenterComponent = () => <AudioPlayerComponent audio={translate('mediaPlayer.audio')} isMainPlayer={true} />

  return (
    <View
      style={[
        styles.Container,
        homeConfig.theme?.homeContainerStyle
      ]}
    >
      <ScreenHeader
        rightComponent={getRightComponent()}
        centerComponent={getCenterComponent()}
        avatarImage={avatarImage}
        containerStyle={styles.HeaderContainer}
        barStyle={'light-content'}
      />
      {renderHomeScreen()}
      {lastTransaction.paymentStatus?.toLowerCase() === 'failed' && (
        <Nudge
          title={'Add cash and head to the felts'}
          description={'Top-up your cash balance now!'}
          actionText={'RETRY NOW'}
          onAction={onRetryFailedPayment}
          onClose={store.PaymentStore.clearLastTransaction}
        />
      )}
    </View>
  )
})
