import React from 'react'
import { View } from 'react-native'
import { CustomImage, CustomShimmerPlaceholder, ShimmerType, TinyCarouselReanimated } from '@components'
import { styles } from './leaderboard-carousel.styles'
import { LeaderboardCarouselItem } from '../leaderboard-carousel-item/leaderboard-carousel-item'
import { LeaderboardCarouselProps } from '../../types'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { Device, images } from '@utils'
import { useNavigation } from '@react-navigation/core'

export const LeaderboardCarousel: React.FC<LeaderboardCarouselProps> = observer(({ isLoading, containerStyles }) => {
  const store = useStores()
  const navigation = useNavigation()
  const { promotionsData } = store.LeaderboardStore

  const handlePress = (promotionUrl: string) => {
    navigation.navigate('BrowserView', {
      uri: promotionUrl,
      showHeader: false,
    })
  }

  const renderItem = ({ item }) => {
    const { amount, title, description, duration, icon, isActive, promotionUrl } = item
    return (
      <LeaderboardCarouselItem
        isActive={isActive}
        amount={amount}
        title={title}
        duration={duration}
        description={description}
        icon={icon}
        onPress={() => handlePress(promotionUrl)}
      />
    )
  }

  if (isLoading) {
    return <CustomShimmerPlaceholder style={styles.Shimmer} shimmerType={ShimmerType.SHIMMER} />
  }

  if (promotionsData.length === 0) {
    return (
      <View style={styles.ComingSoonContainer}>
        <CustomImage source={images.image_leaderboard_coming_soon} style={styles.ComingSoon} resizeMode="cover" />
      </View>
    )
  }

  if (promotionsData.length === 1) {
    return <View style={[styles.SingleItemContainer, containerStyles]}>{renderItem({ item: promotionsData?.[0] })}</View>
  }

  return (
    <View style={[styles.Container, containerStyles]}>
      {promotionsData?.length > 1 && (
        <TinyCarouselReanimated height={Device.isAndroid ? 150 : 140} items={promotionsData} autoplay={false} renderItem={renderItem} />
      )}
    </View>
  )
})
