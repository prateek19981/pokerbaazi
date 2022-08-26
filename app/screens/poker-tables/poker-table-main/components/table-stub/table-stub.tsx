import React, { useRef } from 'react'
import { InteractionManager, StyleSheet, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomFastImage, CustomImage, CustomImageBackground, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'

import { assets } from '../../../poker-table-view/poker-table-view.assets'

import { styles } from './table-stub.styles'
import { tableBackgrounds, tableDesks } from '../../../poker-table-view-new/assets'

export const TableStub: React.FunctionComponent = () => {
  const store = useStores()
  const navigation = useNavigation()

  const onButtonPress = useRef(() => {
    setTimeout(() => {
      InteractionManager.runAfterInteractions(() => {
        navigation.navigate('HomeNavigator')
      })
    }, 0)
  }).current

  return (

    <View style={styles.Container}>

      <CustomFastImage
        source={assets.Background[store.PokerTables.pokerTableSettings.currentTheme?.backgroundType || 'classic']}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.TableContainer}>

        <CustomFastImage
          source={assets.Desk[store.PokerTables.pokerTableSettings.currentTheme?.backgroundType || 'classic']}
          style={styles.TableBackground}
          resizeMode={'contain'}
        />

        <View style={styles.TableContentContainer}>
          <Text style={styles.TableText}>{translate('pokerTable.noTableToShow')}</Text>
          <CustomTouchableOpacity onPress={onButtonPress} style={styles.TableButton}>
            <Text style={styles.TableButtonText}>{translate('pokerTable.backToLobby')}</Text>
          </CustomTouchableOpacity>
        </View>

      </View>

    </View>

  )
}
