import React from 'react'
import { images } from '@utils'
import { GAME_LIST_TYPE } from '@constants'
import { CustomImage, CustomText } from '@components'
import { useNavigation } from '@react-navigation/core'
import { TouchableOpacity, View } from 'react-native'
import { styles } from './list-empty-component.styles'

export const ListEmptyComponent = ({ containerStyle }) => {
  const navigation = useNavigation()
  return (
    <View style={[styles.ErrorWithoutBannerContainer, containerStyle]}>
      <CustomImage source={images.image_empty_box} height={130} width={130} />
      <CustomText style={styles.ErrorDetailText}>No Data Available Right Now</CustomText>
      <CustomText style={styles.ErrorInfoText}>
        <CustomImage source={images.image_left_quote} height={20} width={20} contentFit={'contain'} /> Poker is a game of skill. Luck is what
        happens when skill doesn't apply.{' '}
        <CustomImage source={images.image_left_quote} height={20} width={20} contentFit={'contain'} style={styles.DoubleQuote} />
      </CustomText>

      <TouchableOpacity
        style={styles.ErrorButton}
        onPress={() => navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute: 'MyLeaderboards' })}
      >
        <CustomText style={styles.ButtonText}>PLAY CASH GAMES</CustomText>
      </TouchableOpacity>
    </View>
  )
}
