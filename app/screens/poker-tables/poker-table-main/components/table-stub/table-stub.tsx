import React, { useRef } from 'react'
import { StyleSheet, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomFastImage, CustomText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'

import { assets } from '../../../poker-table-view/poker-table-view.assets'

import { styles } from './table-stub.styles'
import { observer } from 'mobx-react-lite'

export const TableStub: React.FunctionComponent = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const onButtonPress = useRef(() => {
    navigation.navigate('HomeNavigator')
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

        {
          store.PokerTables.openTablesInProgress
            ? null
            : <View style={styles.TableContentContainer}>
                <CustomText style={styles.TableText}>{translate('pokerTable.noTableToShow')}</CustomText>
                <CustomTouchableOpacity onPress={onButtonPress} style={styles.TableButton}>
                  <CustomText style={styles.TableButtonText}>{translate('pokerTable.backToLobby')}</CustomText>
                </CustomTouchableOpacity>
              </View>
        }

      </View>

    </View>

  )
})
