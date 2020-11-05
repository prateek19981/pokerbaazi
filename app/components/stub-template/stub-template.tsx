import React from 'react'
import { StatusBar, TouchableOpacity, View } from 'react-native'
import { StubTemplateProps } from './stub-template.props'
import { styles } from './stub-template.styles'
import { Button } from 'react-native-elements'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { IconHeader } from '../icon-header/icon-header'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '@utils'
import { ScreenHeader } from '../screen-header/screen-header'
import { colors } from '@theme'

// FIXME: Known problems:
//
// 1. On Android react-navigation header is not detecting StatusBar SafeArea properly on reload (RR)
// 2. On Android react-navigation header is not rendering title
// 3. Can't apply fontFamily for headerTitleStyle (iOS, cannot find fontFamily 'FiraSans-Regular')

export const StubTemplate: React.FunctionComponent<StubTemplateProps> = observer(props => {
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

  const store = useStores()
  const authDetails = store.AuthDetails

  const navigation = useNavigation()

  const goToContactUs = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  const getRightComponent = () => (
    <>
      {headerLinks &&
        headerLinks.map(link => (
          <IconHeader
            style={styles.HeaderRightIcon}
            key={link.name}
            icon={link.icon}
            size={24}
            color={colors.palette.white}
            onPress={() => navigation.navigate({ name: link.name, key: link.key || null, params: link.params || {} })}
          />
        ))}
    </>
  )

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={headerTitle}
        showUserAvatar={true}
        avatarImage={authDetails.avatarImage}
      />
      <StatusBar barStyle="light-content" translucent={true} backgroundColor={colors.palette.blue04} />

      {/* <StatusBar */}
      {/*  // animated={true} */}
      {/*  // hidden={barStyle === null} */}
      {/*  showHideTransition={'slide'} */}
      {/*  barStyle={barStyle} */}
      {/*  backgroundColor={colors.palette.blue04} */}
      {/*  translucent={true} */}
      {/*  networkActivityIndicatorVisible={true} */}
      {/* /> */}

      <View style={styles.Contents}>
        {screenLinks &&
          screenLinks.map(link => (
            <Button
              key={link.name}
              type="clear"
              title={link.title}
              TouchableComponent={TouchableOpacity}
              onPress={() => navigation.navigate({ name: link.name, key: link.key || null, params: link.params || {} })}
            />
          ))}
      </View>
    </SafeAreaView>
  )
})
