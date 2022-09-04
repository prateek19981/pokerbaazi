import React, { useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'

import { assets } from '../../../poker-table-view/poker-table-view.assets'

import { styles } from './table-stub.styles'

export const TableStub: React.FunctionComponent = () => {
  const store = useStores()
  const navigation = useNavigation()

  const onButtonPress = useRef(() => {
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
  }).current

  return (
    <CustomImageBackground
      source={assets.Background[store.PokerTables.pokerTableSettings.currentTheme?.backgroundType || 'classic']}
      style={styles.Container}
    >
       <CustomImage
         containerStyle={styles.TableBackgroundContainer}
         style={styles.TableBackground}
         source={assets.Desk[store.PokerTables.pokerTableSettings.currentTheme?.backgroundType || 'classic']}
         fadeDuration={0}
         resizeMode={'contain'}
       />
        <View style={styles.TableContentContainer}>
        <CustomText style={styles.TableText}>{translate('pokerTable.noTableToShow')}</CustomText>
        <CustomTouchableOpacity onPress={onButtonPress} style={styles.TableButton}>
          <CustomText style={styles.TableButtonText}>{translate('pokerTable.backToLobby')}</CustomText>
        </CustomTouchableOpacity>
        </View>
    </CustomImageBackground>
  )
}
