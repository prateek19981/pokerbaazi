import { getAvatarIcon, getImage } from '@assets'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { CustomImage, CustomImageBackground, CustomText, CustomView, IconAvatar } from '@components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import React from 'react'

import { styles } from './nps-most-hyped-player.styles'

interface NpsPokerChampionshipContendersProps {
  sectionTitle?: string
}

export const NpsMostHypedPlayer: React.FunctionComponent<NpsPokerChampionshipContendersProps> = observer((props) => {
  const { sectionTitle = '' } = props
  const store = useStores()
  const { npsPostStaticDetails, userList, currentUserData }: any = store.NPSStore
  const { fireLikes = [] }: any = npsPostStaticDetails || {}
  let hypedUser: ObjectType = {}
  let highestLikesUser: ObjectType = {}
  if (fireLikes?.length) {
    highestLikesUser = fireLikes[0]
    fireLikes.forEach((e) => {
      if (highestLikesUser?.likes < e.likes) {
        highestLikesUser = e
      }
    })
    hypedUser = userList.find(({ userId }) => userId === highestLikesUser?.userId) || {}
  }

  if (!Object.keys(hypedUser).length) return

  const isHypedUserIsSelf = currentUserData?.userId === highestLikesUser?.userId

  const renderItem = ({ item }): React.ReactElement => (
    <CustomView style={styles.CarouselCardContainer}>
      <CustomImageBackground source={getImage('nps_contenders_bg')} style={styles.StateHeroShareBGContainer} resizeMode={'stretch'}>
        <CustomView style={styles.CrownTopContainer}>
          <CustomView style={styles.CrownContainer}>
            <CustomImage source={getImage('nps_players_ranking_crown')} style={styles.CrownImage}  />
            <IconAvatar
              icon={getAvatarIcon(item.img)}
              style={styles.UserIcon}
              activeAvatar={item.activeAvatar}
              avatarExternalImage={item.avatarExternalImage}
            />
          </CustomView>
          <CustomView>
            <CustomView>
              <CustomText style={styles.UserName}>{item.username}</CustomText>
              <CustomText style={styles.UserLocation}>{item.location}</CustomText>
            </CustomView>
            <CustomView style={styles.UserMedalsContainer}>
              <CustomView style={styles.AvatarMedalsInnerContainer}>
                <CustomView style={styles.AvatarMedal}>
                  <CustomImage source={getImage('image_nps_medal_gold')} style={styles.AvatarMedalImage} />
                  <CustomText style={styles.AvatarMedalValue}>{item.medals.gold}</CustomText>
                </CustomView>
                <CustomView style={[styles.AvatarMedal, styles.AvatarMiddle]}>
                  <CustomImage source={getImage('image_nps_medal_silver')} style={styles.AvatarMedalImage} />
                  <CustomText style={styles.AvatarMedalValue}>{item.medals.silver}</CustomText>
                </CustomView>
                <CustomView style={styles.AvatarMedal}>
                  <CustomImage source={getImage('image_nps_medal_bronze')} style={styles.AvatarMedalImage} />
                  <CustomText style={styles.AvatarMedalValue}>{item.medals.bronze}</CustomText>
                </CustomView>
              </CustomView>
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style={styles.WrapContainer}>
          <CustomView style={styles.UserDetailsContainer}>
            <CustomView style={styles.UserScoreContainer}>
              <CustomImage source={getImage('nps_user_score')} style={styles.UserScoreImage} resizeMode={'contain'} />
              <CustomView style={styles.UserScoreInnerContainer}>
                <CustomText style={styles.ScoreValue}>{item.points}</CustomText>
                <CustomText style={styles.ScoreHeader}>Points</CustomText>
              </CustomView>
            </CustomView>
            <CustomView style={styles.UserMoneyContainer}>
              <CustomImage source={getImage('nps_user_money')} style={styles.UserMoneyImage} resizeMode={'contain'} />
              <CustomView style={styles.UserMoneyInnerContainer}>
                <CustomText style={styles.ScoreValue}>₹{convertNumberToCommasKLC(item.totalAmountWon)}</CustomText>
                <CustomText style={styles.ScoreHeader}>Winnings</CustomText>
              </CustomView>
            </CustomView>
          </CustomView>

          <CustomView style={styles.LikesRow}>
            <CustomImage source={getImage('image_nps_line_star')} style={styles.LineStarStyle} />
            <CustomImage source={getImage('image_nps_fire_icon')} style={styles.FireIconStyle} />
            <CustomText style={styles.LikedValue}>{convertNumberToCommasKLC(+highestLikesUser?.likes)}</CustomText>
            <CustomText style={styles.LikedText}>Hyped</CustomText>
            <CustomImage source={getImage('image_nps_line_star')} style={styles.LineStarEndStyle} />
          </CustomView>
        </CustomView>
        <CustomImageBackground source={getImage('nps_contenders_rank_bg')} style={styles.UserRankBGContainer}>
          <CustomText style={styles.UserRank}>{item.rank}</CustomText>
        </CustomImageBackground>
      </CustomImageBackground>
    </CustomView>
  )

  return (
    <CustomView style={styles.CarouselContainer}>
      <CustomText style={styles.HeaderText}>{sectionTitle}</CustomText>
      {renderItem({ item: hypedUser })}
      <CustomView style={styles.CustomRow}>
        <CustomImage source={getImage('image_nps_line_star')} style={styles.LineStarStyle} />
        <CustomText style={styles.CongratulationsText}>Congratulations</CustomText>
        <CustomImage source={getImage('image_nps_line_star')} style={styles.LineStarEndStyle} />
      </CustomView>

      <CustomText style={styles.YouWonText}>{isHypedUserIsSelf ? 'You have won' : `${hypedUser?.username} has won`}</CustomText>
      <CustomImage source={getImage('image_nps_ipm_free_ticket')} style={styles.FreeTicketStyle} />
    </CustomView>
  )
})
