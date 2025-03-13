import { getAvatarIcon, getImage } from '@assets'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { CustomImage, CustomImageBackground, CustomText, CustomView, IconAvatar } from '@components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import React from 'react'

import { styles } from './nps-my-performance.styles'

interface INpsMyPerformance {
  sectionTitle?: string
}

export const NpsMyPerformance: React.FunctionComponent<INpsMyPerformance> = observer((props) => {
  const { sectionTitle = '' } = props
  const store = useStores()
  const { currentUserData }: { currentUserData: ObjectType } = store.NPSStore

  if (!currentUserData?.isNpcParticipant || currentUserData.isStateTopPlayer) return
  const renderItem = ({ item }): React.ReactElement => (
    <CustomView style={styles.StateHeroShareBGContainer}>
      <CustomView style={styles.CrownTopContainer}>
        <CustomView style={styles.CrownContainer}>
          <CustomImage source={getImage('image_nps_user_grey_ring')} style={styles.CrownImage} />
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
        </CustomView>
      </CustomView>

      <CustomView style={styles.UserDetailsContainer}>
        <CustomView style={styles.UserScoreContainer}>
          <CustomImage source={getImage('image_nps_medal_circle')} style={styles.UserScoreImage} resizeMode={'contain'} />
          <CustomView style={styles.UserScoreInnerContainer}>
            <CustomText style={styles.ScoreValue}>{item?.medals.total}</CustomText>
            <CustomText style={styles.ScoreHeader}>Medal Earned</CustomText>
          </CustomView>
        </CustomView>
        <CustomView style={styles.UserMoneyContainer}>
          <CustomImage source={getImage('nps_user_score')} style={styles.UserMoneyImage} resizeMode={'contain'} />
          <CustomView style={styles.UserMoneyInnerContainer}>
            <CustomText style={styles.ScoreValue}>{item.points}</CustomText>
            <CustomText style={styles.ScoreHeader}>Points</CustomText>
          </CustomView>
        </CustomView>
      </CustomView>

      <CustomImageBackground source={getImage('image_nps_my_state_rank')} style={styles.UserRankBGContainer}>
        <CustomText style={styles.UserRank}>{convertNumberToCommasKLC(item.rank)}</CustomText>
        <CustomText style={styles.UserRankTitle}>My State Rank</CustomText>
      </CustomImageBackground>
    </CustomView>
  )

  return (
    <CustomView style={styles.CarouselContainer}>
      <CustomText style={styles.HeaderText}>{sectionTitle}</CustomText>
      {renderItem({ item: currentUserData })}
    </CustomView>
  )
})
