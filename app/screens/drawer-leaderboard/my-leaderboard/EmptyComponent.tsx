import React from 'react'
import { CustomImage, CustomText, CustomTouchableOpacity, GenericErrorLottie } from '@components'
import { images } from '@utils'
import { styles } from './my-leaderboard.styles'
import { GAME_LIST_TYPE } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { View } from 'react-native'

export const ListEmptyComponent = ({ containerStyle }) => {
  const navigation = useNavigation()
  return <View style={[styles.ErrorWithoutBannerContainer, containerStyle]}>
    <CustomImage source={images.image_empty_box} height={160} width={160}/>
    <CustomText style={styles.ErrorDetailText}>No Data Available Right Now</CustomText>
    <CustomText style={styles.ErrorInfoText}><CustomImage source={images.image_left_quote} height={20} width={20} resizeMode="contain"/> Poker is a game of skill. Luck is what happens when skill doesn't apply. <CustomImage source={images.image_left_quote} height={20} width={20} resizeMode="contain" style={styles.DoubleQuote}/></CustomText>
  {/* <GenericErrorLottie
    detail={`No Data Available Right Now`}
    errorDetailStyle={styles.ErrorDetailText}
    buttonStyle={styles.ErrorButton}
    lottieSource={images.image_empty_box}
    errorInfoStyle={styles.ErrorInfoText}
    isLottie={false}
    isImage={true}
    actionText={'PLAY CASH GAMES'}
    info={`Poker is a game of skill. Luck is what happens when skill doesn't apply.`}
    onPress={() => navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute: 'MyLeaderboards' })}
  /> */}

  <CustomTouchableOpacity
  style={styles.ErrorButton}
  onPress={() => navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute: 'MyLeaderboards' })}>
    <CustomText style={styles.ButtonText}>PLAY CASH GAMES</CustomText>
  </CustomTouchableOpacity>
  </View>
}
