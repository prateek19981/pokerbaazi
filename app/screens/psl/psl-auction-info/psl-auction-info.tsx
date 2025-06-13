import { getImage } from '@assets'
import {
  CustomImage,
  CustomImageBackground,
  CustomScrollView,
  CustomText,
  CustomView,
  ScreenHeader
} from '@components'
import { useStores } from '@models'
import { useFocusEffect } from '@react-navigation/core'
import React, { FC, useCallback, useState } from 'react'
import { PslAuctionInfoLoader } from './psl-auction-info-loader'
import { styles } from './psl-auction-info.styles'
import { PSLTeamItem } from './psl-team-item'

type TeamItemType = { name?: string; image: string }
interface IPSLAuctionInfoProps {
  route: {
    params: {
      teamId: string | number
      team: TeamItemType
    }
  }
}

export const PSLAuctionInfo: FC<IPSLAuctionInfoProps> = (props): React.JSX.Element => {
  const { route } = props
  const stores = useStores()
  const [isLoading, setIsLoading] = useState(false)
  const { teamInfo, fetchTeam } = stores.PSLStore
  const team = route?.params?.team ?? {}

  useFocusEffect(
    useCallback(() => {
      setIsLoading(true)
      const fetchTeamInfo = async () => {
        await fetchTeam(route.params?.teamId)
        setIsLoading(false)
      }
      fetchTeamInfo()
    }, [fetchTeam, route.params?.teamId])
  )

  if (isLoading) {
    return <PslAuctionInfoLoader/>
  }
  return (
    <>
      <ScreenHeader title={'Poker Sports League'} showBackButton titleStyle={styles.HeaderTitle} />
      <CustomScrollView contentContainerStyle={styles.Container} bounces={false}>
        <CustomImageBackground source={getImage('psl_team_logo_bg')} style={styles.AuctionItemBgView} imageStyle={styles.AuctionItemBg}>
          <CustomView style={styles.LockImageWrap}>
            {team.name
              ? (
                <CustomImage style={styles.TeamImage} source={getImage(team.image)} resizeMode="contain" />
              )
              : (
                <CustomView style={styles.LockImageBg}>
                  <CustomImage style={styles.LockImage} source={getImage('psl_team_lock')} />
                </CustomView>
              )}
            <CustomText style={styles.AuctionTeamTitle}>{team.name ?? 'To Be Announced Soon'}</CustomText>
          </CustomView>
        </CustomImageBackground>

        <CustomView style={styles.AuctionTeamWrap}>
          {teamInfo.team.map((section) => (
            <PSLTeamItem key={section?.title} title={section?.title} members={section?.members} />
          ))}
        </CustomView>
      </CustomScrollView>
    </>
  )
}
