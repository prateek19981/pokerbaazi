import React, { useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, StatusBar, CustomImage, CustomText } from '@components'
import { Device, getVersion, images } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'

import { AppDebugProps } from './app-debug.props'
import { makeStyles } from './app-debug.styles'
import { Options } from './options'

const testID = 'StartScreen'

export const AppDebug: React.FunctionComponent<AppDebugProps> = observer(() => {

  const navigation = useNavigation()
  const store = useStores()
  const version = getVersion()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const setEnvAndProceed = useRef(async () => {
    store.AuthStore.isLoggedIn
      ? navigation.navigate('HomeNavigator')
      : navigation.navigate('GuestStack')
  }).current

  const startLinks = [{
    enabled: true,
    icon: images['image_mode_prod'],
    title: `Main Application ${Device.isProd ? 'PROD' : 'TEST'}`,
    description: `Use ${Device.isProd ? 'https://prodmain.pokerbaazi.com' : 'https://qamain.alphabetabox.com'}`,
    onPress: setEnvAndProceed,
  }, {
    enabled: true,
    icon: images['image_storybook'],
    title: 'Storybook prototypes',
    description: 'Components playground',
    onPress: () => navigation.navigate('Storybook'),
  }]

  return (
    <>

      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} translucent={true}/>

      <ScrollView
        contentContainerStyle={styles.Container}
        accessible={true}
        accessibilityLabel={testID}
        testID={testID}
      >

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

         <Options />

      </ScrollView>

    </>
  )
})
