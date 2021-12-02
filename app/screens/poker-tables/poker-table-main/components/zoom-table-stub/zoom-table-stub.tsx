import React, { useRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomImage, CustomImageBackground } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { config } from '@config'

import { assets } from '../../../poker-table-view/poker-table-view.assets'

import { styles } from '../../poker-table-main.styles'

export const ZoomTableStub: React.FunctionComponent = () => {
  const store = useStores()
  const navigation = useNavigation()

  // const onButtonPress = useRef(() => {
  //   navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
  // }).current

  return (
    <CustomImageBackground
      source={assets.Background[store.PokerTables.pokerTableSettings.currentTheme?.backgroundType || 'classic']}
      style={styles.Container}
    >
      <CustomImage
        style={styles.TableBackground}
        source={assets.Desk[store.PokerTables.pokerTableSettings.currentTheme?.backgroundType || 'classic']}
        fadeDuration={0}
        resizeMode={'contain'}
      />
      {/* <View style={styles.TableContentContainer}> */}
      {/*  <Text style={styles.TableText}>{translate('pokerTable.noTableToShow')}</Text> */}
      {/*  <TouchableOpacity onPress={onButtonPress} style={styles.TableButton} activeOpacity={config.BUTTON_ACTIVE_OPACITY}> */}
      {/*    <Text style={styles.TableButtonText}>{translate('pokerTable.backToLobby')}</Text> */}
      {/*  </TouchableOpacity> */}
      {/* </View> */}
    </CustomImageBackground>
  )
}
