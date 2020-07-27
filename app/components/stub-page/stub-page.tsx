import React from 'react'
import { View, Text, TouchableOpacity, StatusBar, StatusBarStyle } from 'react-native'
import { styles } from './stub-page.styles'
import { Button } from 'react-native-elements'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { AvatarIcon, HeaderIcon } from '..'

interface StubPageProps {
  barStyle?: StatusBarStyle
  modal?: boolean
  headerShown?: boolean
  headerTitle?: string
  headerLinks?: { [key: string]: string }
  screenTitle?: string
  screenLinks?: { [key: string]: string }
}

export const StubPage: React.FunctionComponent<StubPageProps> = (props) => {
  const {
    barStyle = null,
    modal = false,
    headerShown = true,
    headerTitle = '',
    headerLinks = {},
    screenTitle = 'Stub Page',
    screenLinks = {}
  } = props

  const navigation = useNavigation()

  const sideLeft = () => (
    <AvatarIcon icon="avatar-1"/>
  )

  const sideRight = () => (
    <View style={styles.HeaderIcons}>
      {Object.keys(headerLinks).map(key =>
        <HeaderIcon
          key={key}
          icon={headerLinks[key]}
          onPress={() => navigation.navigate(key)}
        />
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
    <View style={styles.Container}>

      <StatusBar
        animated={true}
        showHideTransition={'slide'}
        barStyle={barStyle}
        hidden={barStyle === null}
        backgroundColor="#061853"
        translucent={true}
        networkActivityIndicatorVisible={true}
      />

      <Text style={styles.Caption}>{screenTitle}</Text>
      {Object.keys(screenLinks).map(key =>
        <Button
          key={key}
          type="clear"
          title={screenLinks[key]}
          onPress={() => navigation.navigate(key)}
          TouchableComponent={TouchableOpacity}
        />
      )}

    </View>
  )
}
