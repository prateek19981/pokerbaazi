import { getAvatarIcon, getImage, getLbRankImage } from '@assets'
import { ISkillScoreLeaderboardData, IUserSkillScoreLeaderboardData } from '@baazi-games/js-api-services/src/types/poker-shots-api-types.ts'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { Device } from '@baazi-games/rn-utils-device'
import { config } from '@config'
import { ESkillScorePlayerType } from '@constants'
import { useStores } from '@models'
import { StackActions, useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { translate } from '@translate'
import { images } from '@utils'
import React, { FC, JSX, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { RefreshControl, View, ViewToken } from 'react-native'
import { FlatList } from 'react-native-gesture-handler'
import Reanimated, { FadeInDown, SlideInDown } from 'react-native-reanimated'
import { PokerModalUserInfoUtils } from '../../screens/poker-tables/poker-modals/poker-modal-user-info/poker-modal-user-info.utils.ts'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity } from '../custom-native-components'
import { GenericErrorLottie } from '../generic-error-lottie'
import { IconAvatar } from '../icon-avatar'
import { LoadProgressV2 } from '../load-progress-v2'
import { SkillScore } from '../skill-score'

import { styles } from './skill-leaderboard.styles.ts'

const ListHeaderComponent = (): JSX.Element => (
  <View style={styles.ListHeaderContainer}>
    <View style={styles.RankHeaderTextContainer}>
      <CustomFastText style={[styles.RankHeaderText, styles.ListHeaderText]}>Rank</CustomFastText>
    </View>
    <View style={styles.ProfileHeaderTextContainer}>
      <CustomFastText style={[styles.ProfileHeaderText, styles.ListHeaderText]}>Player</CustomFastText>
    </View>
    <View style={styles.SkillScoreHeaderTextContainer}>
      <CustomFastText style={[styles.SkillScoreHeaderText, styles.ListHeaderText]}>Skill Score</CustomFastText>
    </View>
  </View>
)

interface ISkillLeaderboardRowProps {
  isSelf: boolean
  data: IUserSkillScoreLeaderboardData
  isModal: boolean
}

const SkillLeaderboardRow: FC<ISkillLeaderboardRowProps> = (props) => {
  const { data, isSelf, isModal } = props
  const store = useStores()
  const lbRankImage = [1, 2, 3].includes(data.rank) ? getLbRankImage(data.rank) : undefined
  const SkillScoreContainer = isSelf ? CustomImageBackground : View
  const InnerContainer = isSelf ? CustomLinearGradient : View

  const navigation = useNavigation()

  const onPress = useCallback(() => {
    if (!isModal && data?.userId && data?.userName) {
      const pushAction = StackActions.push('DrawerMyCareer', {
        userId: data.userId,
        userName: data.userName,
        from: 'SkillLeaderboard'
      })
      navigation.dispatch(pushAction)
    }
  }, [data?.userId, data?.userName, isModal])

  const activeOpacity = useMemo((): number => {
    if (isModal) {
      return 1
    } else if (isSelf) {
      return 0.9
    } else {
      return config.BUTTON_ACTIVE_OPACITY
    }

  }, [isSelf, isModal])

  return (
    <CustomTouchableOpacity style={styles.ListItemContainer} activeOpacity={activeOpacity} onPress={onPress}>
      <InnerContainer style={styles.ListItemInnerContainer} angle={90} useAngle={true} colors={['#062D78', '#2472DD']}>
        <View style={styles.RankListContainer}>
          {lbRankImage
            ? (
              <CustomImage source={lbRankImage} style={styles.TournamentRankImage} />
            )
            : (
              <CustomFastText style={styles.RankListText}>{data.rank ? convertNumberToCommasKLC(Number(data.rank), false, true, true, false) : '-'}</CustomFastText>
            )}
        </View>
        <View style={styles.ProfileListContainer}>
          <IconAvatar icon={getAvatarIcon(data.avatarId)} showRing={true} style={styles.Avatar} />
          <View style={styles.UsernameLocationContainer}>
            <CustomFastText style={styles.UsernameText} numberOfLines={1} ellipsizeMode={'tail'}>{data.userName || store.AuthStore.userNickname}</CustomFastText>
            <CustomFastText style={styles.LocationText}>{data.location || '-'}</CustomFastText>
          </View>
        </View>
        <SkillScoreContainer style={styles.SkillScoreListContainer} source={getImage('skill_score_self_score_bg')} resizeMode={'stretch'}>
          <CustomFastText style={styles.SkillScoreListText}>{data.skillScore}</CustomFastText>
        </SkillScoreContainer>
      </InnerContainer>
    </CustomTouchableOpacity>
  )
}

interface ISkillLeaderboardProps {
  isModal: boolean
}

export const SkillLeaderboard: FC<ISkillLeaderboardProps> = (props) => {
  const { isModal = false } = props

  const [data, setData] = useState<ISkillScoreLeaderboardData | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false)
  const [isStickyVisible, setIsStickyVisible] = useState<boolean>(true)

  const fetchSkillLeaderboard = useRef(async (refreshing = false) => {
    const loaderSetter = refreshing ? setIsRefreshing : setIsLoading
    loaderSetter(true)
    const skillScoreLeaderboardData: ISkillScoreLeaderboardData = await PokerModalUserInfoUtils.getSkillScoreLeaderboardData()
    setData(skillScoreLeaderboardData)
    loaderSetter(false)
  }).current

  const onRefresh = useRef(() => {
    fetchSkillLeaderboard(true)
  }).current

  const renderItem = useCallback(({ item }) => (
    <SkillLeaderboardRow data={item} isSelf={item?.userId === data?.selfData?.userId} isModal={isModal} />
  ), [data?.selfData, isModal])

  const StickySelfRow = useMemo(() => {
    const Container = Device.isIOS ? Reanimated.View : View
    if (isStickyVisible && data?.selfData) {
      return (
        <Container entering={Device.isIOS ? FadeInDown : undefined} style={[styles.StickyContainer, isModal ? styles.StickyContainerModal : {}]}>
          <SkillLeaderboardRow isSelf={true} data={data.selfData} isModal={isModal} />
        </Container>
      )
    }
    return null
  }, [isStickyVisible, isModal, data?.selfData])

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    const currentUserIndex = viewableItems.findIndex((item: ViewToken) => item.item?.userId === data?.selfData?.userId)
    setIsStickyVisible(!(currentUserIndex > -1))
  }, [data?.selfData])

  useEffect(() => {
    fetchSkillLeaderboard(false)
  }, [])

  return (
    <CustomLinearGradient
      angle={180}
      locations={[0, 0.32]}
      useAngle={true}
      colors={[colors.palette.red8E0, colors.palette.blue1F1]}
      style={[styles.Container, isModal ? styles.ContainerModal : {}]}
    >
      {isLoading
        ? (
          <LoadProgressV2 isForceDark={true} absoluteCenter={true} />
        )
        : data?.leaderBoardData?.length
          ? (
            <Reanimated.View style={styles.InnerContainer} entering={SlideInDown.springify().mass(0.42)}>
              <View style={styles.HeaderHelperContainer}>
                <CustomFastText style={styles.HeaderHelperText}>{'Based on player\'s last 100 tournaments'}</CustomFastText>
              </View>
              <View style={styles.Header}>
                <CustomImageBackground source={getImage('skill_score_leaderboard_header_bg')} style={styles.HeaderImage} resizeMode={'contain'}>
                  <View style={styles.HeaderContentContainer}>
                    <CustomImageBackground source={getLbRankImage(1)} style={styles.HeaderRankImage} resizeMode={'contain'}>
                      <IconAvatar icon={getAvatarIcon(data.leaderBoardData[0].avatarId)} showRing={false} style={styles.HeaderRankAvatar} />
                    </CustomImageBackground>
                    <View style={styles.HeaderUserData}>
                      <CustomFastText style={styles.HeaderUsername}>{data.leaderBoardData[0].userName}</CustomFastText>
                      <CustomFastText style={styles.HeaderLocation}>{data.leaderBoardData[0].location}</CustomFastText>
                      <SkillScore
                        skillScore={data.leaderBoardData[0].skillScore}
                        playerType={ESkillScorePlayerType.GENERIC}
                        isLoading={false}
                        animateOnLoad={false}
                        containerStyle={styles.SkillScoreContainerStyle}
                        textContainerStyle={styles.SkillScoreTextContainer}
                        textStyle={styles.SkillScoreText}
                      />
                    </View>
                  </View>
                </CustomImageBackground>
              </View>
              <View style={styles.Body}>
                <ListHeaderComponent />
                <View style={styles.ListContainer}>
                  <FlatList
                    data={data.leaderBoardData}
                    renderItem={renderItem}
                    refreshControl={<RefreshControl onRefresh={onRefresh} refreshing={isRefreshing} tintColor={colors.palette.greyD6} />}
                    contentContainerStyle={{...styles.ListContentContainer, ...(isModal ? styles.ListContentContainerModal : {})}}
                    onViewableItemsChanged={onViewableItemsChanged}
                  />
                </View>
                {StickySelfRow}
              </View>
            </Reanimated.View>
          )
          : (
            <GenericErrorLottie
              detail={translate('emptyStateMessages.somethingWentWrong')}
              lottieSource={images.image_no_results}
              isLottie={false}
              isImage={true}
              onPress={fetchSkillLeaderboard}
              actionText={'RETRY'}
            />
          )}
    </CustomLinearGradient>
  )
}
