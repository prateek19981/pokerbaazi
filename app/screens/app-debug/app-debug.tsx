import * as React from 'react'
import { useCallback, useMemo, useRef } from 'react'
import { useIsFocused, useNavigation, useFocusEffect } from '@react-navigation/native'
import { Image, ScrollView, StatusBar, Text, View, TouchableOpacity, Animated } from 'react-native'
import { styles } from './app-debug.styles'
import { CardView } from '../../components'
import { getVersion } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'
import { observer } from 'mobx-react-lite'
import AsyncStorage from '@react-native-community/async-storage'
import { AppDebugProps } from './app-debug.props'
import { config, activateConfig } from '@config'

const modeProd = require('./assets/mode.prod.png')
const modeTest = require('./assets/mode.test.png')
const modeStage = require('./assets/mode.stage.png')
const storybook = require('./assets/storybook.png')
const door = require('./assets/door.png')
const bug = require('./assets/bug.png')
const ready = require('./assets/ready.png')

const testID = 'StartScreen'

export const AppDebug: React.FunctionComponent<AppDebugProps> = (props) => {

  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  // const authDetails = store.AuthDetails

  const version = getVersion()

  const alertAnimation = useRef(new Animated.Value(0)).current

  const alertOpacity = alertAnimation.interpolate({
    inputRange: [0, 1, 2],
    outputRange: [0, 1, 0],
    extrapolate: 'clamp',
  })

  const alertScale = alertAnimation.interpolate({
    inputRange: [0, 1, 2],
    outputRange: [0.25, 1, 0.25],
    extrapolate: 'clamp',
  })

  const alertTranslateY = alertAnimation.interpolate({
    inputRange: [0, 1, 2],
    outputRange: [-48, 0, 48],
    extrapolate: 'clamp',
  })

  const alertStyle = {
    opacity: alertOpacity,
    transform: [{ scale: alertScale }, { translateY: alertTranslateY }]
  }

  const hideAlert = useCallback((delay = 0) => {
    // alertAnimation.setValue(1)
    Animated.timing(alertAnimation, {
      toValue: 2,
      duration: 250,
      delay: delay,
      useNativeDriver: true,
    }).start(() => {})
  }, [])

  const showAlert = useCallback(() => {
    alertAnimation.setValue(0)
    Animated.timing(alertAnimation, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
      // eslint-disable-next-line @typescript-eslint/no-use-before-define
    }).start(() => hideAlert(500))
  }, [])

  const resetAsyncStorage = useCallback(async () => {
    try {
      const keys = await AsyncStorage.getAllKeys()
      await AsyncStorage.multiRemove(keys)
      showAlert()
    } catch (err) {
      console.error('Error while clearing async-storage: ', err)
    }
  }, [])

  const startLinks = [{
    enabled: true,
    icon: modeProd,
    title: 'Main Application - PROD MODE',
    description: 'Use https://prodmain.pokerbaazi.com',
    onPress: useCallback(() => {
      activateConfig('prod')
      store.AuthDetails.isLoggedIn
        ? navigation.navigate('MainStack', { screen: 'LobbyNavigator' })
        : navigation.navigate('MainStack', { screen: 'GuestLoginUsername' })
    }, []),
  }, {
    enabled: true,
    icon: modeTest,
    title: 'Main Application - TEST MODE',
    description: 'Use https://qamain.alphabetabox.com',
    onPress: useCallback(() => {
      activateConfig('dev')
      store.AuthDetails.isLoggedIn
        ? navigation.navigate('MainStack', { screen: 'LobbyNavigator' })
        : navigation.navigate('MainStack', { screen: 'GuestLoginUsername' })
    }, []),
  }, {
    enabled: true,
    icon: storybook,
    title: 'Storybook prototypes',
    description: 'Components playground',
    onPress: useCallback(() => {
      navigation.navigate('Storybook')
    }, []),
  }, {
    enabled: false,
    icon: door,
    title: 'Application Components',
    description: 'Basic application components tests',
    onPress: useCallback(() => {
      navigation.navigate('Tests')
    }, []),
  }]

  return (
    <ScrollView
      contentContainerStyle={styles.Container}
      accessible={true}
      accessibilityLabel={testID}
      testID={testID}
    >
      {isFocused ? (<StatusBar translucent={true} barStyle={'dark-content'} backgroundColor={colors.palette.transparent} />) : null}

      <View style={styles.Header}>
        <View style={styles.Logo}>
          <Text style={styles.LogoText}>PokerBaazi.com</Text>
          <Text style={styles.LogoTextSuper}>TM</Text>
        </View>
        <View style={styles.Version}>
          <Image style={styles.VersionBug} source={bug} />
          <Text style={styles.VersionLabel}>Debug Version</Text>
          <Text style={styles.VersionValue}>{version}</Text>
        </View>
      </View>

      {startLinks.map((item, index) => item.enabled && (
        <CardView key={index} isTouchable={true} style={styles.Card} onPress={item.onPress}>
          <Image style={styles.CardImage} source={item.icon} />
          <View style={styles.CardContent}>
            <Text style={styles.CardContentTitle}>{item.title}</Text>
            <Text style={styles.CardContentDescription}>{item.description}</Text>
          </View>
          <Icon name={'ios-arrow-forward'} style={styles.CardContentArrow} size={24}/>
        </CardView>
      ))}

      <View style={styles.ClearStore}>

        <TouchableOpacity style={styles.ClearStoreButton} onPress={resetAsyncStorage} activeOpacity={0.2}>
          <Text style={styles.ClearStoreButtonText}>Forcefully clear AsyncStorage</Text>
        </TouchableOpacity>

        <Animated.View style={[styles.ClearStoreAlert, alertStyle]} >
          <Image style={styles.ClearStoreAlertIcon} source={ready} />
          <Text style={styles.ClearStoreAlertText}>Ready!</Text>
        </Animated.View>

      </View>

    </ScrollView>
  )
}
