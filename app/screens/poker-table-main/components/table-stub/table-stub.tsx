import React, { memo, useEffect, useRef } from 'react'
import { useStores } from '@models'
import { Text, TouchableOpacity, View } from 'react-native'
import { CustomImage, CustomImageBackground } from '@components'
import { assets } from '../../../poker-table-view/poker-table-view.assets'
import { styles } from '../../poker-table-main.styles'
import { useNavigation } from '@react-navigation/core'
import { translate } from '@translate'

interface TableStubInterface { }

export const TableStub: React.FunctionComponent<TableStubInterface> = memo((props) => {
  const navigation = useNavigation()
  const store = useStores()

  const onButtonPress = useRef(() => {
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
  }).current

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
      {/* {showNoTableMessage ? <View style={styles.TableContentContainer}> */}
      {/*  <Text style={styles.TableText}>{translate('tableErrorMessages.noTableToShow')}</Text> */}
      {/*  <TouchableOpacity onPress={onButtonPress} style={styles.TableButton} activeOpacity={0.6}> */}
      {/*    <Text style={styles.TableButtonText}>{translate('pokerTable.backToLobby')}</Text> */}
      {/*  </TouchableOpacity> */}
      {/* </View> : null} */}

    </CustomImageBackground>
  )
})
