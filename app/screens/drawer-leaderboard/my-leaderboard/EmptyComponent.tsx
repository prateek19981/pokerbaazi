import React from 'react'
import { GenericErrorLottie } from '@components'
import { images } from '@utils'
import { styles } from './my-leaderboard.styles'
import { GAME_LIST_TYPE } from '@constants'
import { useNavigation } from '@react-navigation/native'

export const ListEmptyComponent = () => {
  const navigation = useNavigation()
  return <GenericErrorLottie
    detail={`No Data Available Right Now`}
    errorDetailStyle={styles.ErrorDetailText}
    buttonStyle={styles.ErrorButton}
    lottieSource={images.image_empty_box}
    errorInfoStyle={styles.ErrorInfoText}
    //   style={styles.ErrorMessageImageSize}
    isLottie={false}
    isImage={true}
    actionText={'PLAY CASH GAMES'}
    info={`Poker is a game of skill. Luck is what happens when skill doesn't apply.`}
    onPress={() => navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute: 'MyLeaderboards' })}
  />
}
