import React, { useEffect, useMemo, useState } from 'react'

import { AnimationType, CustomImage, CustomImageBackground, CustomText, CustomTouchable, CustomView } from '@components'
import { config } from '@config'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { NPSHeader } from '../nps-header'
import { styles } from './nps-npc-rank.styles'
import { getImage } from '@assets'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

interface NpsNpcRankProps {
  sectionTitle?: string
  sectionDesc?: string
  npcData?: object
}

export const NpsNpcRank: React.FunctionComponent<NpsNpcRankProps> = (props) => {
  const navigation = useNavigation()
  const store = useStores()
  const {sectionTitle = '', sectionDesc = '', npcData} = props

  const onRankCardPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.NPS_DURING_CTA_CLICKED, store.AuthStore, {
      banner_name: sectionTitle,
      cta: sectionTitle
    })
    navigation.navigate('NpcLeaderboard')
  }

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])
  const activeOpacity = useMemo(() => config.BUTTON_ACTIVE_OPACITY, [])

  const [userList, setUserList] = useState<any[]>([])
  const [currentUser, setCurrentUser] = useState<any>(null)

  const fetchNpcData = async () => {
    try {
      const leaderBoardId = npcData?.leaderBoardId
      const result = await store.NPSStore.fetchNpsNpcTournamentData(leaderBoardId)
      const { currentUserData, userList } = result
      const currentUser = currentUserData.rank !== null ? currentUserData : null
      const updatedResult = userList?.slice(0, 3)
      if (currentUser) {
        updatedResult[2] = currentUser
      }
      setCurrentUser(currentUser)
      setUserList(updatedResult)
    } catch (error) {
      console.error('Error fetching NPS NPC list:', error)
    }
  }
  useEffect(() => {
    (async () => {
      await fetchNpcData()
    })()
  }, [])

  const MedalDetails = (props): React.ReactElement => {
    const { item } = props
    return (
      <CustomView style={styles.MedalsContainer}>
        <CustomImage source={getImage('image_nps_npc_gold')} style={styles.Medal} />
        <CustomText style={styles.MedalCount}>{item?.medals?.gold}</CustomText>
        <CustomImage source={getImage('image_nps_npc_silver')} style={styles.Medal} />
        <CustomText style={styles.MedalCount}>{item?.medals?.silver}</CustomText>
        <CustomImage source={getImage('image_nps_npc_bronze')} style={styles.Medal} />
        <CustomText style={styles.MedalCount}>{item?.medals?.bronze}</CustomText>
      </CustomView>
    )
  }
  const UserDetailsComponent = ({item}): React.ReactElement => {
    const lowRankUi = currentUser && item?.userId === currentUser?.userId && currentUser?.rank > 12
    const name = !lowRankUi ? item?.username : `${item?.username}(You)`
    return (
      <CustomView style={styles.UserDetailsParent}>
        <CustomText style={lowRankUi ? styles.LowRankUserRank : styles.UsersRank}>{item?.rank}</CustomText>
        <CustomView style={styles.UserDetailsParentRight}>
          <CustomView style={styles.UsersNameScoreContainer}>
            <CustomText style={styles.UsersNameText}>{name}</CustomText>
            <CustomText style={styles.UsersNameScore}>{item?.points}</CustomText>
          </CustomView>
          <CustomView style={styles.UsersRankMedalContainer}>
            <CustomView style={styles.UsersLocationParent}>
              <CustomText style={styles.UsersLocation}>{item?.location}</CustomText>
            </CustomView>
            <MedalDetails item={item} />
          </CustomView>
        </CustomView>
      </CustomView>
    )
  }
  const UserRankDetaills = (props): React.ReactElement => {
    const {item} = props
    const lowRankUi = currentUser && item?.userId === currentUser?.userId && currentUser?.rank > 12

    return lowRankUi
      ? (
        <CustomView style={styles.LowRanlUserDetails}>
          <UserDetailsComponent item={item}  />
        </CustomView>
      )
      : (
        <CustomImageBackground
          source={getImage('image_nps_npc_usercard')}
          style={styles.UserDetails}
          resizeMode={'stretch'}
        >
          <UserDetailsComponent item={item}  />
        </CustomImageBackground>
      )
  }

  return (
    <CustomTouchable
      useRn={Device.isIOS}
      animated={Device.isIOS}
      animationType={animationType}
      style={styles.Container}
      onPress={onRankCardPress}
      activeOpacity={activeOpacity}
      testID={'dynamic-leaderboard-banner'}
    >
      {sectionTitle ?
        <NPSHeader
          title={sectionTitle}
          subTitle={sectionDesc}
          navigateTo={onRankCardPress}
        />
        : null
      }
      <CustomView style={styles.RankBGImageContainer}>
        <CustomImageBackground
          source={{uri: npcData?.imageUrl}}
          style={styles.RankBGImage}
          resizeMode={'stretch'}
        >
          <CustomView style={styles.UserDetailsContainer}>
            <CustomView style={styles.UsersContainerHead}>
              <CustomView style={styles.UsersContainerHeadLeft}>
                <CustomText style={styles.UsersContainerHeadText}>Rank</CustomText>
                <CustomText style={styles.UsersContainerHeadNameText}>Player</CustomText>
              </CustomView>
              <CustomText style={styles.UsersContainerHeadText}>Points</CustomText>
            </CustomView>
            {userList.map((user, index) => (
              <UserRankDetaills key={index} item={user} index={index} />
            ))}
          </CustomView>
        </CustomImageBackground>
      </CustomView>
    </CustomTouchable>
  )
}
