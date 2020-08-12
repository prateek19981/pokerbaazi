import * as React from 'react'
import { useNavigation } from '@react-navigation/native'
import { Image, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './app-debug.styles'
import ArrowIcon from './assets/arrow.svg'
import { CardView } from '../../components'
import { getVersion } from '../../utils'
import { useStores } from '../../models'
import { observer } from 'mobx-react-lite'

const testID = 'StartScreen'
export const AppDebug: React.FunctionComponent = observer(props => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const version = getVersion()

  const startLinks = [
    {
      enabled: true,
      path: rootStore.isLoggedIn ? 'LobbyNavigator' : 'GuestLoginUsername',
      title: 'Main Application',
      description: 'Open login screen or lobby',
    },
    {
      enabled: true,
      path: 'Storybook',
      title: 'Component showcase and prototypes',
      description: 'Develop and prototype new components',
    },
    // {
    //   enabled: true,
    //   path: 'GuestSplash',
    //   title: 'Guest',
    //   description: 'Develop and prototype new components',
    // },
    // {
    //   enabled: true,
    //   path: 'CashierAddCash',
    //   title: 'Cashier',
    //   description: 'Develop and prototype new components',
    // },
    {
      enabled: false,
      path: 'Tests',
      title: 'Application Components',
      description: 'Basic application components tests',
    },
  ]

  return (
    <ScrollView
      contentContainerStyle={styles.Wrapper}
      accessible={true}
      accessibilityLabel={testID}
      testID={testID}
    >
      <View style={styles.Header}>
        <View style={styles.Logo}>
          <Text style={styles.LogoText}>PokerBaazi.com</Text>
          <Text style={styles.LogoTextSuper}>TM</Text>
        </View>
        <View style={styles.Version}>
          <Image style={styles.VersionBug} source={require('./assets/bug.png')} />
          <Text style={styles.VersionLabel}>Debug Version</Text>
          <Text style={styles.VersionValue}>{version}</Text>
        </View>
      </View>
      {startLinks.map(
        (item, index) =>
          item.enabled && (
            <CardView
              key={index}
              isTouchable={true}
              style={styles.Card}
              onPress={() => navigation.navigate(item.path)}
            >
              <Image style={styles.CardImage} source={require('./assets/door.png')} />
              <View style={styles.CardContent}>
                <Text style={styles.CardContentTitle}>{item.title}</Text>
                <Text style={styles.CardContentDescription}>{item.description}</Text>
              </View>
              <ArrowIcon style={styles.CardContentArrow} />
            </CardView>
          ),
      )}
      {/* {rootStore.isLoggedIn ? ( */}
      {/*  <TouchableOpacity onPress={rootStore.logout}> */}
      {/*    <Text>Logout</Text> */}
      {/*  </TouchableOpacity> */}
      {/* ) : null} */}
    </ScrollView>
  )
})
