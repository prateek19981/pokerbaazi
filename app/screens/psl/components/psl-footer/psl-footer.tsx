import React, { FC, useRef } from 'react'
import { CustomPressable, CustomText, CustomView, Icon } from '@components'
import { styles } from './psl-footer.styles'
import { LeaderBoardItem, useStores } from '@models'
import { RootNavigation, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { PSLRankWrapper } from '../psl-rank-gradient'
import { observer } from 'mobx-react-lite'
export enum PSL_FOOTER_TYPE {
  OVERVIEW = 0,
  QUALIFIER = 1,
  LEADERBOARD = 'LEADERBOARD'
}

interface IPSLFooterProps {
  currentTab: number | string
}

interface IPSLKYCProps {
  btnLabel: string
  onPress: () => void
}
interface IPSLRankFooterProps {
  rank: number | null
  heading: string
  totalParticipation: number | null
  onPress: () => void
}
interface IPSLLeaderFooterProps {
  currentUserRankData: Partial<LeaderBoardItem>
}

const KYCFooter: FC<IPSLKYCProps> = React.memo(({ btnLabel, onPress }) => (
  <CustomView style={styles.KycWrap}>
    <CustomPressable style={styles.KycBtn} onPress={onPress}>
      <CustomText style={styles.KycText}>{btnLabel}</CustomText>
    </CustomPressable>
  </CustomView>
))

const QualifierFooter: FC<IPSLRankFooterProps> = React.memo(({ rank, heading, totalParticipation, onPress }) => (
  <PSLRankWrapper>
    {totalParticipation
      ? (
        <CustomPressable style={styles.QualifierRankContainer} onPress={onPress}>
          <CustomView style={styles.QualifierRankInfoWrap}>
            {rank
              ? (
                <CustomView style={styles.QualifierRankTextWrap}>
                  <CustomText style={styles.RankPreText}>You are at </CustomText>
                  <CustomText style={styles.RankText}>{rank} Rank</CustomText>
                </CustomView>
              )
              : (
                <CustomText style={styles.RankPreText}>{heading}</CustomText>
              )}
            <CustomText style={styles.RankInfoText}>View Leaderboard</CustomText>
          </CustomView>
          <Icon size={24} name="ios-arrow-forward" style={styles.RankArrow} />
        </CustomPressable>
      )
      : (
        <CustomView style={styles.QualifierRankContainer}>
          <CustomText style={styles.QualifierLBFooterText}>{heading}</CustomText>
        </CustomView>
      )
    }
  </PSLRankWrapper>
))

const LeaderboardFooter: FC<IPSLLeaderFooterProps> = React.memo(({ currentUserRankData }) => (
  <CustomView style={styles.LeaderBoardFooterContainer}>
    {!currentUserRankData?.noOfGames
      ? (
        <CustomView style={styles.LeaderBoardInfoWrap}>
          <CustomText style={styles.LeaderBoardInfoText}>Play atleast 1 tournament to get ranked..</CustomText>
        </CustomView>
      )
      : null}
    <PSLRankWrapper containerStyle={styles.GradientContainer}>
      <CustomView style={styles.LeaderBoardContainer}>
        <CustomView style={styles.LeaderBoardRankWrap}>
          <CustomText style={styles.LeaderBoardBoldText}>{currentUserRankData?.rank ?? 'NA'}</CustomText>
        </CustomView>
        <CustomView style={styles.LeaderBoardNameWrap}>
          <CustomText style={styles.LeaderBoardNameText} numberOfLines={1}>{currentUserRankData?.userName ?? 'NA'}</CustomText>
        </CustomView>
        <CustomView style={styles.LeaderBoardPointsWrap}>
          <CustomText style={styles.LeaderBoardBoldText}>{currentUserRankData?.noOfGames ?? 'NA'}</CustomText>
        </CustomView>
        <CustomView style={styles.LeaderBoardPointsWrap}>
          <CustomText style={styles.LeaderBoardBoldText}>{currentUserRankData?.points ?? 'NA'}</CustomText>
        </CustomView>
      </CustomView>
    </PSLRankWrapper>
  </CustomView>
))

const PSLFooterComponent: FC<IPSLFooterProps> = observer((props): React.JSX.Element | null => {
  const stores = useStores()
  const { pslHome } = stores.AppStaticConfigStore?.pslConfig ?? {}
  const isKycDone = stores.UserStore?.isKycDone ?? false
  const {
    userRank,
    totalParticipation,
    leaderBoardEntries: { currentUser }
  } = stores.PSLStore

  const onPressKyc = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.PSL_CLAIM, stores.AuthStore, {
      button_name: 'complete_kyc'
    })
    RootNavigation.navigate('DrawerKycWrapper')
  }).current

  const onPressRank = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.PSL_CLAIM, stores.AuthStore, {
      button_name: 'primary_leaderboard_click'
    })
    RootNavigation.navigate('PSLLeaderBoard')
  }).current

  switch (props.currentTab) {
    case PSL_FOOTER_TYPE.OVERVIEW:
      return !isKycDone ? <KYCFooter btnLabel={pslHome?.kycCtaText} onPress={onPressKyc} /> : null
    case PSL_FOOTER_TYPE.QUALIFIER:
      return <QualifierFooter
        onPress={onPressRank}
        rank={userRank}
        heading={totalParticipation ? pslHome?.noRankFoooterHeading : pslHome?.noLBFooterHeading}
        totalParticipation={totalParticipation}
      />
    case PSL_FOOTER_TYPE.LEADERBOARD:
      return currentUser ? <LeaderboardFooter currentUserRankData={currentUser} /> : null
    default:
      return null
  }
})

export const PSLFooter = React.memo(PSLFooterComponent)
