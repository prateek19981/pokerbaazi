import React, { useCallback, useRef } from 'react'
import { ScrollView, View, Animated } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, StatusBar, CustomImage, CustomTouchableOpacity, CustomText } from '@components'
import { Device, getVersion, images, Storage } from '@utils'
import { useStores } from '@models'
import { Icon } from '@theme'
import { Logger } from '@services'

import { AppDebugProps } from './app-debug.props'
import { styles } from './app-debug.styles'

const testID = 'StartScreen'

export const AppDebug: React.FunctionComponent<AppDebugProps> = observer(() => {

  const navigation = useNavigation()
  const store = useStores()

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

  const toggleEventQueue = useCallback(() => {
    store.PokerTables.setEventQueueEnabled(!store.PokerTables.isEventQueueEnabled)
  }, [store.PokerTables.isEventQueueEnabled])

  const resetAsyncStorage = useCallback(async () => {
    try {
      await Storage.clear()
    } catch (err) {
      Logger.error('Error while clearing async-storage: ', err)
    }
  }, [])

  const setEnvAndProceed = useCallback(async () => {

    store.AuthStore.isLoggedIn
      ? navigation.navigate('MainStack', { screen: 'LobbyNavigator' })
      : navigation.navigate('MainStack', { screen: 'GuestLoginMobileNumber' })
  }, [])

  const startLinks = [{
    enabled: true,
    icon: images['image_mode_prod'],
    title: `Main Application ${Device.isProd ? 'PROD' : 'TEST'}`,
    description: `Use ${Device.isProd ? 'https://prodmain.pokerbaazi.com' : 'https://qamain.alphabetabox.com'}`,
    onPress: useCallback(async () => await setEnvAndProceed(), []),
  }, {
    enabled: true,
    icon: images['image_storybook'],
    title: 'Storybook prototypes',
    description: 'Components playground',
    onPress: useCallback(() => {
      navigation.navigate('Storybook')
    }, []),
  }, {
    enabled: false,
    icon: images['image_door'],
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
      <StatusBar barStyle={'dark-content'} translucent={true}/>

      <View style={styles.Header}>
        <View style={styles.Logo}>
          <CustomText style={styles.LogoText}>PokerBaazi.com</CustomText>
          <CustomText style={styles.LogoTextSuper}>TM</CustomText>
        </View>
        <View style={styles.Version}>
          <CustomImage style={styles.VersionBug} source={images['image_bug']} />
          <CustomText style={styles.VersionLabel}>Debug Version</CustomText>
          <CustomText style={styles.VersionValue}>{version}</CustomText>
        </View>
      </View>

      {startLinks.map((item, index) => item.enabled && (
        <CardView key={index} isTouchable={true} style={styles.Card} onPress={item.onPress}>
          <CustomImage style={styles.CardImage} source={item.icon} />
          <View style={styles.CardContent}>
            <CustomText style={styles.CardContentTitle}>{item.title}</CustomText>
            <CustomText style={styles.CardContentDescription}>{item.description}</CustomText>
          </View>
          <Icon name={'ios-arrow-forward'} style={styles.CardContentArrow} size={24}/>
        </CardView>
      ))}

      <View style={styles.ClearStore}>

        {
          Device.isDebug &&
          <CustomTouchableOpacity style={styles.Button} onPress={toggleEventQueue}>
            <CustomText style={styles.ButtonText}>{`${store.PokerTables.isEventQueueEnabled ? 'Disable' : 'Enable'} event queue`}</CustomText>
          </CustomTouchableOpacity>
        }
        <CustomTouchableOpacity style={styles.Button} onPress={resetAsyncStorage} >
          <CustomText style={styles.ButtonText}>Clear AsyncStorage</CustomText>
        </CustomTouchableOpacity>

        <Animated.View style={[styles.ClearStoreAlert, alertStyle]} >
          <CustomImage style={styles.ClearStoreAlertIcon} source={images['image_ready']} />
          <CustomText style={styles.ClearStoreAlertText}>Ready!</CustomText>
        </Animated.View>

        {/* Use following to debug FastImage.preload on Android (not working) */}

        {/* <CardView */}
        {/*   isTouchable={true} */}
        {/*   onPress={() => { imageRef.current.setNativeProps({ source: images['image_desk_1'] }) }} */}
        {/* > */}
        {/*   <CustomText>Tap Me</CustomText> */}
        {/* </CardView> */}

        {/* <CustomImage */}
        {/*   style={{ width: 350, height: 350 }} */}
        {/*   source={images['image_desk_1']} */}
        {/* /> */}

        {/* <CustomImage */}
        {/*   ref={imageRef} */}
        {/*   style={{ width: '100%', height: '100%' }} */}
        {/*   source={images['image_desk_2']} */}
        {/*   onLoadStart={() => { global.timer = Date.now() }} */}
        {/*   onLoadEnd={() => Logger.log('Image loaded in: ', Date.now() - global.timer)} */}
        {/* /> */}

      </View>

    </ScrollView>
  )
})
