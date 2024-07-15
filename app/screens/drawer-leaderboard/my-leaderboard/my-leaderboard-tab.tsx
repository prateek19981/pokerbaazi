import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { LeaderboardList } from '../leaderboard-components/leaderboard-list/leaderboard-list'

import { styles } from './my-leaderboard.styles'
import { FloatingRedirection } from '../leaderboard-components/floating-redirection'
import { CustomImage, CustomText, CustomTouchableOpacity, TinyCarouselReanimated } from '@components'
import { GAME_LIST_TYPE } from '@constants'
import { useNavigation } from '@react-navigation/core'
import { images } from '@utils'

export const ListEmptyComponent = ({ containerStyle }) => {
  const navigation = useNavigation()
  return (
    <View style={[styles.ErrorWithoutBannerContainer, containerStyle]}>
      <CustomImage source={images.image_empty_box} height={160} width={160} />
      <CustomText style={styles.ErrorDetailText}>No Data Available Right Now</CustomText>
      <CustomText style={styles.ErrorInfoText}>
        <CustomImage source={images.image_left_quote} height={20} width={20} contentFit={'contain'} /> Poker is a game of skill. Luck is what
        happens when skill doesn't apply.{' '}
        <CustomImage source={images.image_left_quote} height={20} width={20} contentFit={'contain'} style={styles.DoubleQuote} />
      </CustomText>

      <CustomTouchableOpacity
        style={styles.ErrorButton}
        onPress={() => navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute: 'MyLeaderboards' })}
      >
        <CustomText style={styles.ButtonText}>PLAY CASH GAMES</CustomText>
      </CustomTouchableOpacity>
    </View>
  )
}

export const MyLeaderboardTab = observer((props: any) => {
  const store = useStores()

  const banners = store?.AppConfigStore?.leaderboardCashList || []

  return (
    <View style={styles.Container}>
      <View style={styles.BannerContainer}>
        {banners.length ? <TinyCarouselReanimated items={banners} from={GAME_LIST_TYPE.CASH_GAME} /> : null}
      </View>
      <View style={styles.FlatListContainer}>
        <LeaderboardList
          listData={props.data}
          listType={'cash'}
          promotionType={'myLeaderboard'}
          selectedPromotionIndex={0}
          onRefresh={props.onRefresh}
          emptyComponent={() => (
            <ListEmptyComponent containerStyle={banners.length ? styles.ErrorWithBannerContainer : styles.ErrorWithoutBannerContainer} />
          )}
        />
      </View>
      <FloatingRedirection type={'cash'} goBackRoute={'Leaderboards'} animated={true} />
    </View>
  )
})
