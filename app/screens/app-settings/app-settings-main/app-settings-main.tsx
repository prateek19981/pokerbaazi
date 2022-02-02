import React, { FunctionComponent, useRef } from 'react'
import { Alert, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CardView,
  CustomImage,
  CustomTouchableOpacity,
  HeaderAddCashButton,
  IconAvatar,
  ScreenHeader,
  Switch,
} from '@components'
import { colors, Icon, palette, useTheme } from '@theme'
import { BORDER_RADIUS, makeStyles } from './app-settings-main.styles'
import { config } from '@config'
import { Device, images } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'

interface AppSettingsMainProps {}

const enableAppAppearance = !Device.isRelease

const options = [
  { key: 'play-app-music', showSwitch: true, disabled: false, title: "App Background Music", iconColor: colors.palette.redFE, iconName: 'more_app_music_icon', navigateTo: "", navigationParams: {} },
  { key: 'app-appearance', disabled: !enableAppAppearance, title: enableAppAppearance ? "App Appearance" : "App Appearance (Coming Soon)", iconColor: colors.palette.green35C, iconName: "more_app_appearance_icon", navigateTo: "AppSettingsTheme", navigationParams: {} },
  { key: 'game-settings', disabled: false, title: "Game Settings", iconColor: colors.palette.blueAFE, iconName: "more_game_settings_icon", navigateTo: "AppSettingsGame", navigationParams: {} },
]

const profileOption = { key: 'my-profile', title: "", iconColor: colors.palette.red4E, iconName: "", navigateTo: "DrawerMyInfo", navigationParams: {} }

const moreOptions = [
  { key: 'invite-&-earn', title: "Invite Friends, Earn Money", iconColor: colors.palette.redFE, iconName: "more_invite_friends_icon", navigateTo: "Referral", navigationParams: {} },
  { key: 'how-to-play', title: "How To Play Poker", iconColor: colors.palette.orangeFE, iconName: "more_how_to_play_icon", navigateTo: "BrowserView", navigationParams: { uri: config.HOW_TO_PLAY_POKER, title: 'How To Play Poker' } },
  { key: 'responsible-gaming', title: "Responsible Gaming", iconColor: colors.palette.blueAFE, iconName: "more_responsible_icon", navigateTo: "ResponsibleGaming", navigationParams: {} },
  { key: 'baazi-fair-play', title: "Baazi Fair Play", iconColor: colors.palette.blueAFE, iconName: "more_app_music_icon", navigateTo: "BrowserView", navigationParams: { uri: config.BAAZI_FAIR_PLAY, title: 'Baazi Fair Play', showHeader: false } },
  { key: 'helpdesk', title: "Helpdesk", iconColor: colors.palette.purple57, iconName: "more_helpdesk_icon", navigateTo: "BrowserView", navigationParams: { uri: config.HELP_DESK, title: 'Helpdesk', showHeader: false } },
  { key: 'poker-school', title: "Poker School", iconColor: colors.palette.purple57, iconName: "more_poker_school_icon", navigateTo: "BrowserView", navigationParams: { uri: Device.isIOS ? config.POKERBAAZI_SCHOOL : config.POKERBAAZI_SCHOOL_PLAY_STORE, title: 'PokerBaazi School' } },
]

const moreOptions2 = [
  { key: 'security-&--privacy', title: "Security & Privacy Policy", iconColor: colors.palette.green35C, iconName: "more_privacy_icon", navigateTo: "BrowserView", navigationParams: { uri: config.SECURITY_PP, title: 'Security & Privacy Policy' } },
  { key: 'rng-certification', title: "RNG Certification", iconColor: colors.palette.green35C, iconName: "more_rng_icon", navigateTo: "BrowserView", navigationParams: { uri: config.RNG_CERTIFICATIONS, title: 'RNG Certification' } },
  { key: 'careers', title: "Careers", iconColor: colors.palette.redFE, iconName: "more_careers_icon", navigateTo: "BrowserView", navigationParams: { uri: config.JOBS, title: 'Jobs' } },
  { key: 'about-us', title: "About Us (Baazi Games)", iconColor: colors.palette.redFE, iconName: "more_about_us_icon", navigateTo: "BrowserView", navigationParams: { uri: config.ABOUT_US, title: 'About Us (Baazi Games)' } },
  { key: 'terms-of-use', title: "Terms of Use", iconColor: colors.palette.blueAFE, iconName: "more_terms_icon", navigateTo: "BrowserView", navigationParams: { uri: config.TERMS_OF_USE, title: 'Terms of Use' } },
  { key: 'legality', title: "Legality", iconColor: colors.palette.blueAFE, iconName: "more_legality_icon", navigateTo: "BrowserView", navigationParams: { uri: config.LEGALITY, title: 'Legality' } },
]

export const AppSettingsMain: FunctionComponent<AppSettingsMainProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const playAppMusic = store.AppStaticConfigStore.playAppMusic
  const { avatarImage, userNickname } = store.AuthStore
  const { personalInformation } = store.UserStore
  let helperText1 = personalInformation.mobile
  if (personalInformation.email) {
    helperText1 += ` - ${personalInformation.email}`
  }
  console.log('personalInformation', personalInformation)

  const handleNavigate = useRef((item) => {
    if (item.key === 'app-appearance' && !enableAppAppearance) {
      Alert.alert(
        'Love Dark Mode ? 😉',
        'Coming soon to your favourite poker app'
      )
    } else {
      navigation.navigate(item.navigateTo, item.navigationParams)
    }
  }).current

  const onToggleSwitchHandler = (value, item) => {
    if (item.key === 'play-app-music') {
      store.AppStaticConfigStore.setPlayAppMusic(value)
    }
  }

  const renderProfileComponent = () => {
    return (
      <CustomTouchableOpacity
        onPress={() => handleNavigate(profileOption)}
      >
        <CardView style={styles.ProfileContainer}>
          <View style={styles.ProfileAvatarInformationContainer}>
            <View style={styles.ProfileAvatarContainer}>
              <IconAvatar style={styles.AvatarImage} icon={avatarImage} />
            </View>
            <View style={styles.ProfileInformationContainer}>
              <Text style={styles.UserNickName}>{userNickname}</Text>
              <Text ellipsizeMode='tail' numberOfLines={1} style={styles.UserNickNameHelper}>
                {helperText1}
              </Text>
              <Text style={styles.UserNickNameHelper}>Profile Information, Account Security</Text>
            </View>
          </View>
          <View style={styles.ProfileArrowContainer}>
            <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.greyA2}/>
          </View>
        </CardView>
      </CustomTouchableOpacity>
    )
  }

  const renderRightComponent = (item) => {
    switch (item.key) {
      case 'play-app-music':
        return (
          <Switch
            value={playAppMusic}
            onValueChange={(value) => onToggleSwitchHandler(value, item)}
          />
        )
      default:
        return (
          <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.greyA2}/>
        )
    }
  }

  const renderItem = ({ item, index }, optionsLength = 0) => {
    return (
      <CustomTouchableOpacity
        style={[
          styles.SettingsContentContainer,
          item.disabled && styles.SettingsContentContainerDisabled,
          item.disabled && index === 0 && { borderTopLeftRadius: BORDER_RADIUS, borderTopRightRadius: BORDER_RADIUS },
          item.disabled && index === (optionsLength - 1) && { borderBottomLeftRadius: BORDER_RADIUS, borderBottomRightRadius: BORDER_RADIUS }
        ]}
        onPress={() => handleNavigate(item)}
        activeOpacity={item.disabled ? 1 : config.BUTTON_ACTIVE_OPACITY}
        key={item.key}
      >
        <View style={styles.SettingsItemContainer}>
          <View style={styles.SettingsIconTitleContainer}>
            <View style={[styles.IconContainer, { backgroundColor: item.iconColor }]}>
              <CustomImage source={images[item.iconName]} style={styles.IconImage}/>
            </View>
            <Text style={[styles.SettingsTitleText, item.disabled && styles.SettingsTitleTextDisabled]}>{item.title}</Text>
          </View>
          {renderRightComponent(item)}
        </View>
        <View style={[styles.SettingsBottomBorder, (index + 1) === optionsLength && styles.SettingsBottomBorderDisabled]}></View>
      </CustomTouchableOpacity>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        avatarImage={store.AuthStore.avatarImage} containerStyle={styles.HeaderContainer}
        rightComponent={<HeaderAddCashButton/>}
      />
      <ScrollView
        contentContainerStyle={styles.FlatListContainer}
      >
        {renderProfileComponent()}
        <View style={styles.SectionContainer}>
          {options.map((item, index) => (
            renderItem({ item, index }, options.length)
          ))}
        </View>
        <View style={styles.SectionContainer}>
          {moreOptions.map((item, index) => (
            renderItem({ item, index }, moreOptions.length)
          ))}
        </View>
        <View style={styles.SectionContainer}>
          {moreOptions2.map((item, index) => (
            renderItem({ item, index }, moreOptions.length)
          ))}
        </View>
        <View style={styles.PaddingBottom} />
      </ScrollView>
      <CardView style={styles.NeedHelpContainer}>
        <CustomTouchableOpacity hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
          style={styles.NeedHelp}
          onPress={() => {
            const { getProfileQueryString } = store.UserStore
            const queryString = getProfileQueryString()
            navigation.navigate('BrowserView', {
              uri: `${config.CHAT_WITH_US}?${queryString}`,
              title: 'Helpdesk',
              showHeader: false,
            })
          }}>
          <Icon name={'more-help'} size={18} color={colors.palette.white} />
          <Text style={styles.LabelNeedHelp}>Chat with us</Text>
        </CustomTouchableOpacity>
      </CardView>
    </View>
  )
})
