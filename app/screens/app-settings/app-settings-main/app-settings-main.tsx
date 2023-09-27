import React, { FunctionComponent, useRef, useState } from 'react'
import { Alert, Linking, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText, CustomTouchableOpacity, HeaderAddCashButton, Icon, IconAvatar, PulsatingDot, ScreenHeader, Switch, ContactSupportMenu } from '@components'
import { Device, Biometrics, BIOMETRICS_RESPONSE, BIOMETRICS_STATUS, images, parseBool } from '@utils'
import { palette, useTheme } from '@theme'
import { config } from '@config'
import { useStores } from '@models'

import { BORDER_RADIUS, makeStyles } from './app-settings-main.styles'
import Reanimated, { runOnJS, useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'

interface AppSettingsMainProps {}

export const AppSettingsMain: FunctionComponent<AppSettingsMainProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const isFocused = useIsFocused()

  const [isLargeSupportButtonVisible, setLargeSupportButtonVisible] = useState(true)

  const biometricsSwitchRef = useRef(store.BiometricsStore.isBiometricEnabled)
  const scrollPosition = useSharedValue(0)

  const { isBiometricEnabled } = store.BiometricsStore

  const { avatarImage, userNickname } = store.AuthStore
  const { moreConfig, biometricsConfig } = store.AppStaticConfigStore
  const { showSupportButton = false, isCallEnabled = false } = moreConfig?.supportMoreConfig || {}

  const { personalInformation } = store.UserStore
  let helperText1 = personalInformation?.mobile
  if (personalInformation?.email) {
    helperText1 += ` - ${personalInformation.email}`
  }

  const handleNavigate = async (item) => {
    if (item.key === 'helpdesk') {
      const queryString = store.UserStore.getProfileQueryString()
      const newNavigationParams = { ...item.navigationParams, uri: `${item.navigationParams.uri}?${queryString}` }
      navigation.navigate(item.navigateTo, newNavigationParams)
    } else if (item.key === 'logout') {
      Alert.alert("Logout", "Are you sure you want to logout?", [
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
      navigation.navigate(item.navigateTo, item.navigationParams)
    }
  }

  const onToggleBiometrics = async (value: boolean) => {
    const biometricsResponse: BIOMETRICS_RESPONSE = await Biometrics.checkBiometrics()
    if (biometricsResponse.available) {
      if (biometricsResponse.status === BIOMETRICS_STATUS.SUCCESS) {
        store.BiometricsStore.toggleBiometrics(value, true)
        biometricsSwitchRef.current.setValue(value)
      }
    } else {
      Alert.alert(
        "Authentication Failed",
        "Your device does not support biometrics"
      )
    }
  }

  const onToggleSwitchHandler = async (value, item) => {
    if (item.key === 'play-app-music') {
      store.AudioPlayerStore.setPlayOnLaunch(value)
    }
  }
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

  const RenderProfileComponent = ({ item }) => {
    return (
      <CustomTouchableOpacity onPress={() => handleNavigate(item)} key={item.key}>
        <CardView style={styles.ProfileContainer}>
          <View style={styles.ProfileAvatarInformationContainer}>
            <View style={styles.ProfileAvatarContainer}>
              <IconAvatar style={styles.AvatarImage} icon={avatarImage} />
            </View>
            <View style={styles.ProfileInformationContainer}>
              <CustomText style={styles.UserNickName}>{userNickname}</CustomText>
              <CustomText ellipsizeMode='tail' numberOfLines={1} style={styles.UserNickNameHelper}>
                {helperText1}
              </CustomText>
              <CustomText style={styles.UserNickNameHelper}>Profile Information, Account Security</CustomText>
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
            value={store.AudioPlayerStore.playOnLaunch}
            onValueChange={(value) => onToggleSwitchHandler(value, item)}
          />
        )
      case 'debug-button':
        return (
          <Switch
            value={store.DebuggerStore.showDebugButton}
            onValueChange={store.DebuggerStore.toggleDebugButton}
          />
        )
      case 'biometrics':
        return !biometricsConfig?.enabled
          ? <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.greyA2}/>
          : (
              <CustomTouchableOpacity onPress={() => onToggleBiometrics(!store.BiometricsStore.isBiometricEnabled) }>
                <Switch
                  disabled={true}
                  ref={ref => { biometricsSwitchRef.current = ref }}
                  value={isBiometricEnabled}
                />
              </CustomTouchableOpacity>
            )
      case 'app-updates':
        return (
          <View style={styles.TabBarNudgeContainer}>
            { parseBool(store?.AppUpdateStore?.updateInfo?.enabled) && isFocused
              ? <PulsatingDot
                dotColor={colors.palette.red4E}
                pulseColor={colors.palette.red4E}
                containerStyle={styles.TabBarNudge}
              />
              : null
            }
            <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.greyA2}/>
          </View>
        )
      default:
        return (
          <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.greyA2}/>
        )
    }
  }

  const RenderSettingsRow = ({ item, index, optionsLength }) => {
    const disabled = item.disabled
    let title = item.title
    if (item.key === 'biometrics' && !biometricsConfig.enabled) {
      return null
    } else if (item.key === 'app-updates' && parseBool(store?.AppUpdateStore?.updateInfo?.enabled)) {
      title = 'New Update Available'
    } else if (item.key === 'debug-button' && Device.isRelease) {
      return null
    }
    return (
      <CustomTouchableOpacity
        style={[
          styles.SettingsContentContainer,
          disabled && styles.SettingsContentContainerDisabled,
          disabled && index === 0 && { borderTopLeftRadius: BORDER_RADIUS, borderTopRightRadius: BORDER_RADIUS },
          disabled && index === (optionsLength - 1) && { borderBottomLeftRadius: BORDER_RADIUS, borderBottomRightRadius: BORDER_RADIUS }
        ]}
        onPress={() => handleNavigate(item)}
        activeOpacity={disabled ? 1 : config.BUTTON_ACTIVE_OPACITY}
        key={item.key}
        testID={title === 'Game Settings' ? 'global-game-settings' : null}
      >
        <View style={styles.SettingsItemContainer}>
          <View style={styles.SettingsIconTitleContainer}>
            <View style={[styles.IconContainer, { backgroundColor: item.iconColor }]}>
              <CustomImage source={images[item.iconName]} style={styles.IconImage}/>
            </View>
            <CustomText style={[styles.SettingsTitleText, item.disabled && styles.SettingsTitleTextDisabled]}>{title}</CustomText>
          </View>
          {renderRightComponent(item)}
        </View>
        {index !== (optionsLength - 1) && <View style={styles.SettingsBottomBorder}/>}
      </CustomTouchableOpacity>
    )
  }

  const RenderSettings = ({ optionsCategories }) => {
    return (
      <View style={styles.SectionContainer} key={optionsCategories.key}>
        {optionsCategories.items.map((item, index) => (
          <RenderSettingsRow key={item.key} item={item} index={index} optionsLength={optionsCategories.items.length} />
        ))}
    </View>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        avatarImage={store.AuthStore.avatarImage}
        containerStyle={Device.isFull ? styles.HeaderContainer : styles.HeaderContainerFree}
        rightComponent={
          Device.isFull ? (
            <HeaderAddCashButton />
          ) : (
            <HeaderAddCashButton showBalance addChipsButtonStyle={styles.AddCashButtonFree} amountTextStyle={null} />
          )
        }
        centerComponent={<></>}
      />
      <Reanimated.ScrollView
        contentContainerStyle={styles.FlatListContainer}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={100}
        // bounces={false}
      >
        {moreConfig.sections.map((optionsCategories) => {
          if (optionsCategories.key === 'profile-options') {
            return <RenderProfileComponent item={optionsCategories.items[0]} key={optionsCategories.key} />
          } else {
            return <RenderSettings optionsCategories={optionsCategories} key={optionsCategories.key} />
          }
        })}
        <View style={styles.PaddingBottom} />
      </Reanimated.ScrollView>
      {showSupportButton ? <ContactSupportMenu isCallEnabled={isCallEnabled} isFullButtonVisible={isLargeSupportButtonVisible}/> : null}
    </View>
  )
})
