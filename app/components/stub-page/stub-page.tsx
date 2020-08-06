import React from 'react'
import { StatusBar, StatusBarStyle, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './stub-page.styles'
import { Button } from 'react-native-elements'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { useStores } from '../../models'
import { AvatarIcon } from '../avatar-icon/avatar-icon'
import { HeaderIcon } from '../header-icon/header-icon'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '../../utils'

interface StubPageProps {
  barStyle?: StatusBarStyle
  modal?: boolean
  headerShown?: boolean
  headerTitle?: string
  headerLinks?: { [key: string]: string }
  screenTitle?: string
  screenLinks?: { [key: string]: string }
}

export const StubPage: React.FunctionComponent<StubPageProps> = observer((props) => {
  const {
    barStyle = null,
    modal = false,
    headerShown = true,
    headerTitle = '',
    headerLinks = null,
    screenTitle = 'Stub Page',
    screenLinks = null,
    children = [],
  } = props

  const rootStore = useStores()

  const navigation = useNavigation()

  const sideLeft = () => (
    <AvatarIcon icon={rootStore.UserInfoStore.avatarImage}/>
  )

  const sideRight = () => (
    <View style={styles.HeaderIcons}>
      {headerLinks && Object.keys(headerLinks).map(key =>
        (<HeaderIcon
          key={key}
          icon={headerLinks[key]}
          onPress={() => navigation.navigate(key)}
        />),
      )}
    </View>
  )

  useFocusEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: '#041B67',
        fontSize: 12,
      },
      headerTintColor: '#FFF',
      mode: modal ? 'modal' : null,
      headerShown,
      headerTitle,
      headerLeft: sideLeft,
      headerRight: sideRight,
    })
  })

  return (
    <SafeAreaView
      style={styles.Container}
      edges={Device.isIOS ? ['bottom'] : []}
    >

      <StatusBar
        animated={true}
        showHideTransition={'slide'}
        barStyle={barStyle}
        hidden={barStyle === null}
        backgroundColor="#061853"
        translucent={true}
        networkActivityIndicatorVisible={true}
      />

      {screenTitle && <Text style={styles.Caption}>{screenTitle}</Text>}
      {screenLinks && Object.keys(screenLinks).map(key =>
        <Button
          key={key}
          type="clear"
          title={screenLinks[key]}
          onPress={() => navigation.navigate(key)}
          TouchableComponent={TouchableOpacity}
        />,
      )}

    </SafeAreaView>
  )
})
