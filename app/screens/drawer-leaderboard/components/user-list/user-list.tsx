import React, { forwardRef, memo, Ref, useCallback } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { CardView, CustomImage, GenericErrorLottie } from '@components'
import { styles } from './user-list.styles'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { Device } from '../../../../utils'
import { colors } from '@theme'
import { FlatList, Text, View } from 'react-native'
import { convertNumberToCommasKLC, images } from '@utils'
import { translate } from '@translate'
import { URL } from '../../../static-screen-urls'
import { ListItemProps, UserListProps } from './user-list.props'

const ITEM_HEIGHT = 50

const ListItem = memo(({ username, rank, points, prize, index, gameType }: ListItemProps) => {
  const rootStore = useStores()
  const { currentUser, setSelectedLeaderboardListIndex } = rootStore.LeaderBoardStore
  const navigation = useNavigation()
  const onPressSelected = () => {
    setSelectedLeaderboardListIndex(index)
    navigation.navigate('LeaderboardUserModal', { gameType: gameType })
  }

  return (
    <>
      {username === currentUser.username ? (
        <CardView isTouchable={true} style={styles.CardContainer} onPress={onPressSelected}>
          <Svg height={60} width={Device.screenWidth - 40}>
            <Defs>
              <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor={colors.palette.blue01} stopOpacity="1" />
                <Stop offset="1" stopColor={colors.palette.cyan37} stopOpacity="1" />
              </LinearGradient>
            </Defs>
            <Rect rx={6} ry={6} x="0" y="0" width="100%" height="60" fill="url(#grad)" />
          </Svg>
          <View style={styles.LinearGradientContainer}>
            <View style={styles.LinearGradientContentContainer}>
              <View style={styles.FistItemRowContent}>
                <Text style={styles.LinearGradientText}>{rank}</Text>
              </View>
              <View style={styles.SecondItemRowContent}>
                <Text style={styles.LinearGradientText}>{username}</Text>
              </View>
              <View style={styles.ThirdItemRowContent}>
                <Text style={styles.LinearGradientText}>{convertNumberToCommasKLC(points, true, false)}</Text>
              </View>
              <View style={styles.FourthItemRowContent}>
                <CustomImage source={images['image_buyIn_icon']} style={styles.PrizeIcon} />
                {currentUser.prize === '' ? (
                  <Text style={styles.LinearGradientText}>{'\u20B9'} 0</Text>
                ) : (
                  <Text style={styles.LinearGradientText}>
                    {'\u20B9'}
                    {convertNumberToCommasKLC(currentUser.prize.split(' ')[0], true, false)}
                  </Text>
                )}
              </View>
            </View>
          </View>
        </CardView>
      ) : (
        <CardView isTouchable={true} style={styles.CardContainer} onPress={onPressSelected}>
          <View style={styles.FistItemRowContent}>
            <Text style={styles.TextParagraph}>{rank}</Text>
          </View>
          <View style={styles.SecondItemRowContent}>
            <Text style={styles.TextPrimary} numberOfLines={1} ellipsizeMode={'tail'}>
              {username}
            </Text>
          </View>
          <View style={styles.ThirdItemRowContent}>
            <Text style={styles.TextPrimaryBlack}>{convertNumberToCommasKLC(points, true, false)}</Text>
          </View>
          <View style={styles.FourthItemRowContent}>
            <CustomImage source={images['image_buyIn_icon']} style={styles.PrizeIcon} />
            {prize === '' ? (
              <Text style={styles.TextPrimaryLevel}>{'\u20B9'} 0</Text>
            ) : (
              <Text style={styles.TextPrimaryLevel}>
                {'\u20B9'}
                {convertNumberToCommasKLC(Number(prize.split(' ')[0]), true, false)}
              </Text>
            )}
          </View>
        </CardView>
      )}
    </>
  )
})

const UserListComponent = forwardRef(({ floatView, setFloatView, gameType }: UserListProps, ref: Ref<FlatList>) => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const { currentUser, leaderboarduserlist } = rootStore.LeaderBoardStore

  const listEmptyComponent = () => (
    <GenericErrorLottie
      title={translate(`emptyStateMessages.noLeaderBoardAvailableHeading`)}
      detail={translate(`emptyStateMessages.noLeaderBoardUsersFound`)}
      lottieSource={images['image_no_leaderboard']}
      isLottie={false}
      isImage={true}
      actionText={translate(`emptyStateMessages.noLeaderBoardAvailableActiontext`)}
      onPress={() => {
        navigation.navigate('BrowserView', { uri: URL.PROMOTIONS_OFFERS, title: 'Promotions' })
      }}
    />
  )
  const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 50 })
  const onViewRef = React.useRef(({ viewableItems }) => {
    const currentIndex = viewableItems.findIndex(item => {
      return item.item.rank === currentUser.rank
    })
    if (currentIndex > -1 && floatView) {
      setFloatView(false)
    } else if (currentIndex < 0) {
      setFloatView(true)
    }
  })
  const renderItem = useCallback(({ item, index }) => {
    return (
      <ListItem
        username={item.username}
        points={item.points}
        prize={item.prize}
        index={index}
        rank={item.rank}
        gameType={gameType}
      />
    )
  }, [])
  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }
  return (
    <FlatList
      viewabilityConfig={viewConfigRef.current}
      onViewableItemsChanged={onViewRef.current}
      ref={ref}
      data={leaderboarduserlist}
      renderItem={renderItem}
      getItemLayout={getItemLayout}
      keyExtractor={item => String(item.rank)}
      contentContainerStyle={styles.FlatListContentContainer}
      ListEmptyComponent={listEmptyComponent}
    />
  )
})

const UserList = memo(UserListComponent)

export { UserList }
