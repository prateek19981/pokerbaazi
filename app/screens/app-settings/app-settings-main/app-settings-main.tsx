import React, { FunctionComponent, useRef } from 'react'
import { Alert, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomTouchableOpacity, HeaderAddCashButton, IconAvatar, ScreenHeader, Switch } from '@components'
import { Icon, palette, useTheme } from '@theme'
import { BORDER_RADIUS, makeStyles } from './app-settings-main.styles'
import { config } from '@config'
import { images } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import ReactNativeBiometrics from 'react-native-biometrics'

interface AppSettingsMainProps {}

export const AppSettingsMain: FunctionComponent<AppSettingsMainProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const biometricsSwitchRef = useRef(store.BiometricsStore.isBiometricEnabled)

  const { isBiometricEnabled } = store.BiometricsStore
  console.log('isBiometricEnabled in store', isBiometricEnabled)

  const { avatarImage, userNickname } = store.AuthStore
  const moreConfig = store.AppStaticConfigStore.getMoreOptions()

  const { personalInformation } = store.UserStore
  let helperText1 = personalInformation?.mobile
  if (personalInformation?.email) {
    helperText1 += ` - ${personalInformation.email}`
  }

  const handleNavigate = useRef((item) => {
    if (item.key === 'helpdesk') {
      const { getProfileQueryString } = store.UserStore
      const queryString = getProfileQueryString()
      const newNavigationParams = { ...item.navigationParams, uri: `${item.navigationParams.uri}?${queryString}` }
      navigation.navigate(item.navigateTo, newNavigationParams)
    } else {
      navigation.navigate(item.navigateTo, item.navigationParams)
    }
  }).current

  const onToggleBiometrics = async (value: boolean) => {
    if (value) {
      console.log('Turning ON biometrics')
    } else {
      console.log('Turning OFF biometrics')
    }
    const { biometryType, available, error } = await ReactNativeBiometrics.isSensorAvailable()
    console.log('biometrics response', biometryType, available, error)
    if (available) {
      ReactNativeBiometrics.simplePrompt({ promptMessage: 'Confirm biometrics' })
        .then((resultObject) => {
          const { success } = resultObject
          if (success) {
            console.log('successful biometrics provided, changing store value')
            store.BiometricsStore.toggleBiometrics(value)
            biometricsSwitchRef.current.setValue(value)
          } else {
            console.log('user cancelled biometric prompt')
          }
        })
        .catch((reason) => {
          console.log('biometrics failed', reason)
        })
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

  const RenderProfileComponent = ({ item }) => {
    return (
      <CustomTouchableOpacity onPress={() => handleNavigate(item)} key={item.key}>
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
            value={store.AudioPlayerStore.playOnLaunch}
            onValueChange={(value) => onToggleSwitchHandler(value, item)}
          />
        )
      case 'biometrics':
        return (
          <CustomTouchableOpacity
            onPress={() => onToggleBiometrics(!store.BiometricsStore.isBiometricEnabled) }
          >
            <Switch
              disabled={true}
              ref={ref => { biometricsSwitchRef.current = ref }}
              value={isBiometricEnabled}
            />
          </CustomTouchableOpacity>
        )
      default:
        return (
          <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.greyA2}/>
        )
    }
  }

  const RenderSettingsRow = ({ item, index, optionsLength }) => {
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
        containerStyle={styles.HeaderContainer}
        rightComponent={<HeaderAddCashButton/>}
      />
      <ScrollView contentContainerStyle={styles.FlatListContainer}>
        {
          moreConfig.map((optionsCategories) => {
            if (optionsCategories.key === 'profile-options') {
              return <RenderProfileComponent item={optionsCategories.items[0]} key={optionsCategories.key} />
            } else {
              return <RenderSettings optionsCategories={optionsCategories} key={optionsCategories.key} />
            }
          })
        }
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
