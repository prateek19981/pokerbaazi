import * as React from 'react'
import { useNavigation } from '@react-navigation/native'
import { Image, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import styles from './start-screen.styles'
import ArrowIcon from './assets/arrow.svg'
import getVersion from '../../utils/version'
import isStandalone from '../../utils/standalone'
import { useStores } from '../../models'
import { observer } from 'mobx-react-lite'
import testID from '../../utils/test-id'
import {isExpo} from '../../utils/constants'

export const StartScreen: React.FunctionComponent = observer((props) => {
  const version = getVersion()
  const navigation = useNavigation()
  const rootStore = useStores()

  const startLinks = [{
    enabled: true,
    path: rootStore.isLoggedIn ? 'LobbyStack' : 'LoginUsername',
    title: 'Main Application',
    description: 'Open login screen or lobby',
  }, {
    enabled: true,
    path: 'Storybook',
    title: 'Storybook Prototypes',
    description: 'Develop and prototype new components',
  }, {
    enabled: true,
    path: 'Tests',
    title: 'Application Components',
    description: 'Basic application components tests',
  }, {
    // Services are only available when building with bare project.
    // Therefore, for managed workflow we hide this menu item.
    // enabled: isStandalone(),
    // enabled: !constants.isExpo,
    enabled: !isExpo || !__DEV__ ,
    path: 'ServicesScreen',
    title: 'Services Test Screen',
    description: 'Test service integration and binding',
  }]
  return (
    <>
      <StatusBar barStyle="dark-content" translucent={true} backgroundColor={'transparent'}/>
      <ScrollView contentContainerStyle={styles.Wrapper} bounces={false}  {...testID('StartScreen')}>
        <View style={styles.Header}>
          <View style={styles.Logo}>
            <Text style={styles.LogoText}>PokerBaazi.com</Text>
            <Text style={styles.LogoTextSuper}>TM</Text>
          </View>
          <View style={styles.Version}>
            <Image style={styles.VersionBug} source={require('./assets/bug.png')}/>
            <Text style={styles.VersionLabel}>Debug Version</Text>
            <Text style={styles.VersionValue}>{version}</Text>
          </View>
        </View>
        {
          startLinks.map((item, index) => item.enabled && (
            <TouchableOpacity key={index} style={styles.Card} onPress={() => navigation.navigate(item.path)}
              activeOpacity={0.60}>
              <Image style={styles.CardImage} source={require('./assets/door.png')}/>
              <View style={styles.CardContent}>
                <Text style={styles.CardContentTitle}>{item.title}</Text>
                <Text style={styles.CardContentDescription}>{item.description}</Text>
              </View>
              <ArrowIcon style={styles.CardContentArrow}/>
            </TouchableOpacity>
          ))
        }
        {rootStore.isLoggedIn ? <TouchableOpacity onPress={rootStore.logoutUser}>
          <Text>Logout</Text>
        </TouchableOpacity> : null}
      </ScrollView>
    </>
  )
})
