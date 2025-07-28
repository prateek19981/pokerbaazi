import React, { useMemo, useRef, useState } from 'react'
import { Alert, Linking, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import Reanimated, { runOnJS, useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'

import { CardView, ContactSupportMenu, CustomImage, CustomText, CustomTouchableOpacity, HeaderAddCashButton, Icon, IconAvatar, PulsatingDot, ScreenHeader, Switch, CustomPressable, CustomImageBackground } from '@components'
import { Device, images, parseBool, TRACK_EVENTS, trackEventCleverTap, trackEventCleverTapWithJustExtraParams } from '@utils'
import { palette, useTheme } from '@theme'
import { config } from '@config'
import { useStores } from '@models'

import { BORDER_RADIUS, makeStyles } from './app-settings-main.styles'
import { getImage } from '@assets'

interface MenuItemType {
  key: string
  showSwitch: boolean
  disabled: boolean
  title: string
  iconColor: string
  iconName: string
  navigateTo: string
  navigationParams: ObjectType
}

interface MenuSectionType {
  key: string
  items: MenuItemType[]
}

interface MenuComponentType {
  item?: MenuItemType
  index?: number
  menuSection?: MenuSectionType
  handleNavigate?: FunctionType
}

const RightComponent = observer(({ item }: MenuComponentType) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const isFocused = useIsFocused()
  const store = useStores()

  const { isBiometricsEnabled, hasUserEnrolledForBiometrics } = store.BiometricsStore

  const onToggleSwitchHandler = (value: boolean, item: { key: string }): void => {
    if (item.key === 'play-app-music') {
      store.AudioPlayerStore.setPlayOnLaunch(value)
      trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.APP_HOMEPAGE_MUSIC_CONTROL, { state: value ? 'active' : 'inactive' })
    }
  }

  switch (item.key) {
    case 'play-app-music':
      return <Switch value={store.AudioPlayerStore.playOnLaunch} onValueChange={(value) => onToggleSwitchHandler(value, item)} />
    case 'debug-button':
      return <Switch value={store.DebuggerStore.showDebugButton} onValueChange={store.DebuggerStore.toggleDebugButton} />
    case 'app-updates':
      return (
        <View style={styles.TabBarNudgeContainer}>
          {parseBool(store.AppUpdateStore.showUpdateNudge) && isFocused
            ? (
              <PulsatingDot dotColor={colors.palette.red4E} pulseColor={colors.palette.red4E} containerStyle={styles.TabBarNudge} />
            )
            : null}
          <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.greyA2} />
        </View>
      )
    case 'biometrics':
      return (
        <View style={styles.TabBarNudgeContainer}>
          {isBiometricsEnabled && !hasUserEnrolledForBiometrics && isFocused
            ? (
              <PulsatingDot dotColor={colors.palette.red4E} pulseColor={colors.palette.red4E} containerStyle={styles.TabBarNudge} />
            )
            : null}
          <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.greyA2} />
        </View>
      )
    default:
      return <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.greyA2} />
  }
})

const SettingsRow = observer(({ item, index, menuSection, handleNavigate }: MenuComponentType) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { isBiometricsEnabled } = store.BiometricsStore

  const disabled = item.disabled
  const optionsLength = menuSection.items.length

  let title = item.title
  if (item.key === 'biometrics' && !isBiometricsEnabled) {
    return null
  } else if (item.key === 'app-updates' && parseBool(store?.AppUpdateStore?.updateInfo?.enabled)) {
    title = 'New Update Available'
  } else if (item.key === 'debug-button' && Device.isRelease) {
    return null
  }
  return (
    <CustomTouchableOpacity
      testID={item.key}
      style={[
        styles.SettingsContentContainer,
        disabled && styles.SettingsContentContainerDisabled,
        disabled && index === 0 && { borderTopLeftRadius: BORDER_RADIUS, borderTopRightRadius: BORDER_RADIUS },
        disabled && index === (optionsLength - 1) && { borderBottomLeftRadius: BORDER_RADIUS, borderBottomRightRadius: BORDER_RADIUS }
      ]}
      onPress={() => handleNavigate(item)}
      activeOpacity={disabled ? 1 : config.BUTTON_ACTIVE_OPACITY}
      key={item.key}>
      <View style={styles.SettingsItemContainer}>
        <View testID={`${item?.key}-left-content`} style={styles.SettingsIconTitleContainer}>
          <View style={[styles.IconContainer, { backgroundColor: item.iconColor }]}>
            <CustomImage source={images[item.iconName]} style={styles.IconImage} />
          </View>
          <CustomText style={[styles.SettingsTitleText, item.disabled && styles.SettingsTitleTextDisabled]}>{title}</CustomText>
        </View>
        <RightComponent item={item} />
      </View>
      {index !== (optionsLength - 1) && <View style={styles.SettingsBottomBorder} />}
    </CustomTouchableOpacity>
  )
})

const SettingsSection = ({ menuSection, handleNavigate }: MenuComponentType) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.SectionContainer} key={menuSection.key}>
      {menuSection.items.map((item: MenuItemType, index: number) => (
        <SettingsRow key={item.key} menuSection={menuSection} item={item} index={index} handleNavigate={handleNavigate} />
      ))}
    </View>
  )
}

const ProfileSection = observer(({ menuSection, handleNavigate }: MenuComponentType) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { aicMemberData } = store.AICStore

  const { avatarImage, userNickname, activeAvatar, avatarExternalImage } = store.AuthStore

  const { personalInformation } = store.UserStore

  const personalInfo = useMemo(() => {
    const info = []
    if (personalInformation) {
      if (personalInformation.mobile) info.push(personalInformation.mobile)
      if (personalInformation.email) info.push(personalInformation.email)
    }
    return info.join(' - ')
  }, [personalInformation])

  const item = menuSection.items[0]

  return (
    <CustomPressable onPress={() => handleNavigate(item)} key={item.key}>
      <CardView testID={item.key} style={styles.ProfileContainer}>
        <CustomImageBackground source={aicMemberData?.aicActiveMember ? getImage('image_aic_more_bg') : null} style={styles.ProfileAicContainer} resizeMode='stretch'>
          <View style={styles.ProfileAvatarInformationContainer}>
            <View style={styles.ProfileAvatarContainer}>
              <IconAvatar style={styles.AvatarImage} icon={avatarImage} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage} showAic={aicMemberData?.aicActiveMember} />
            </View>
            <View style={styles.ProfileInformationContainer}>
              <CustomText style={styles.UserNickName}>{userNickname}</CustomText>
              <CustomText ellipsizeMode='tail' numberOfLines={1} style={styles.UserNickNameHelper}>
                {personalInfo}
              </CustomText>
              <CustomText style={styles.UserNickNameHelper}>Profile Information, Account Security</CustomText>
            </View>
          </View>
          <View style={styles.ProfileArrowContainer}>
            <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.greyA2} />
          </View>
        </CustomImageBackground>
      </CardView>
    </CustomPressable>
  )
})

export const AppSettingsMain = observer(() => {

  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isLargeSupportButtonVisible, setLargeSupportButtonVisible] = useState(true)

  const scrollPosition = useSharedValue(0, true)

  const { supportConfig, moreConfig } = store.AppStaticConfigStore
  const { showSupportButtonMore = false, supportCallEnabled = false } = supportConfig || {}

  const handleNavigate = useRef((item: MenuItemType) => {
    if (item.key === 'helpdesk') {
      const queryString = store.UserStore.getProfileQueryString()
      const newNavigationParams = { ...item.navigationParams, uri: `${item.navigationParams.uri}?${queryString}` }
      navigation.navigate(item.navigateTo, newNavigationParams)
    } else if (item.key === 'logout') {
      Alert.alert('Logout', 'Are you sure you want to logout?', [
        {
          text: 'Cancel',
          style: 'default',
          onPress: () => null
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => store.AuthStore.logout()
        }
      ])
    } else if (item.key === 'poker-school' && Device.isAndroid) {
      Linking.openURL(item.navigationParams.uri).then(() => {})
    } else if (item.navigateTo) {
      if (item.key === 'responsible-gaming') {
        trackEventCleverTap(TRACK_EVENTS.RG_SECTION_CLICKED, store.AuthStore, { source: 'more-settings' })
      }
      navigation.navigate(item.navigateTo, item.navigationParams)
    }
  }).current

  const onScroll = useAnimatedScrollHandler((nativeEvent) => {
    const height = nativeEvent.contentSize.height
    const layoutHeight = nativeEvent.layoutMeasurement.height
    const positionY = nativeEvent.contentOffset.y
    const offset = height - layoutHeight

    if (positionY >= 0 && positionY <= offset && Math.abs(positionY - scrollPosition.value) > 50) {
      if (positionY > scrollPosition.value) {
        runOnJS(setLargeSupportButtonVisible)(false)
      } else {
        runOnJS(setLargeSupportButtonVisible)(true)
      }

      scrollPosition.value = positionY
    }
  })

  return (
    <View style={styles.Container}>
      <ScreenHeader
        avatarImage={store.AuthStore.avatarImage}
        activeAvatar={store.AuthStore.activeAvatar}
        avatarExternalImage={store.AuthStore.avatarExternalImage}
        containerStyle={Device.isFull ? styles.HeaderContainer : styles.HeaderContainerFree}
        rightComponent={
          Device.isFull
            ? (
              <HeaderAddCashButton />
            )
            : (
              <HeaderAddCashButton showBalance addChipsButtonStyle={styles.AddCashButtonFree} />
            )
        }
        centerComponent={<></>}
      />
      <Reanimated.ScrollView
        contentContainerStyle={styles.FlatListContainer}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={100}
      >
        {moreConfig.sections.map((menuSection: MenuSectionType) => {
          if (menuSection.key === 'profile-options') {
            return <ProfileSection menuSection={menuSection} key={menuSection.key} handleNavigate={handleNavigate} />
          } else {
            return <SettingsSection menuSection={menuSection} key={menuSection.key} handleNavigate={handleNavigate} />
          }
        })}
        <View style={styles.PaddingBottom} />
      </Reanimated.ScrollView>
      {showSupportButtonMore ? (<ContactSupportMenu isCallEnabled={supportCallEnabled} isFullButtonVisible={isLargeSupportButtonVisible} />) : null}
    </View>
  )
})
