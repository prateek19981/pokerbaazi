import { getLbRankImage } from '@assets'
import { CustomFastText, CustomImage, CustomText, CustomView } from '@components'
import { LeaderBoardItem } from '@models'
import React, { FC, PropsWithChildren } from 'react'
import { styles } from './psl-leaderboard.styles'
import LinearGradient from 'react-native-linear-gradient'
import { colors } from '@theme'
interface IPSLLeaderboardItemProps {
  item: LeaderBoardItem
  qualifierCutoffRank: number
}
interface IRankProps {
  rank: number | null
  qualifierCutoffRank: number
}

const rankGradientMap = {
  1: [colors.palette.goldGradient, colors.palette.whiteGradient],
  2: [colors.palette.silverGradient, colors.palette.whiteGradient],
  3: [colors.palette.bronzeGradient, colors.palette.whiteGradient]
}
const RankComponent: FC<{ rank: number | null }> = React.memo((props): React.JSX.Element => {
  const isPodium = [1, 2, 3].includes(Number(props?.rank))
  const lbRankImage = getLbRankImage(Number(props?.rank))
  return (
    <CustomView style={styles.RankWraper}>
      {isPodium && lbRankImage
        ? (
          <CustomImage source={lbRankImage} style={styles.PodiumRankImage} contentFit={'contain'} />
        )
        : (
          <CustomFastText style={styles.RankText}>{props.rank ?? 'NA'}</CustomFastText>
        )}
    </CustomView>
  )
})

const ContainerComponent = (props: PropsWithChildren<IRankProps>): React.JSX.Element => {
  const { rank, qualifierCutoffRank } = props
  if (!rank || rank > qualifierCutoffRank) {
    return <CustomView style={styles.ItemContainer}>{props.children}</CustomView>
  } else {
    const isPodium = [1, 2, 3].includes(Number(rank))
    const gradientColors = isPodium ? rankGradientMap[rank] : [colors.palette.blueGradient, colors.palette.whiteGradient]
    return (
      <LinearGradient
        colors={gradientColors}
        locations={[0, 0.5]}
        useAngle={true}
        angle={270}
        angleCenter={{ x: 0.5, y: 0.5 }}
        style={styles.ItemContainer}
      >
        {props.children}
      </LinearGradient>
    )
  }
}

export const LeaderboardItem: FC<IPSLLeaderboardItemProps> = ({ item, qualifierCutoffRank }): React.JSX.Element => (
  <ContainerComponent rank={item?.rank} qualifierCutoffRank={qualifierCutoffRank}>
    <RankComponent rank={item?.rank} />
    <CustomView style={styles.RankItemInner}>
      <CustomText style={styles.NameText}>{item?.userName}</CustomText>
    </CustomView>
    <CustomView style={styles.OthertemInner}>
      <CustomText style={styles.OtherText}>{item?.noOfGames}</CustomText>
    </CustomView>
    <CustomView style={styles.OthertemInner}>
      <CustomText style={styles.OtherText}>{item?.points}</CustomText>
    </CustomView>
  </ContainerComponent>
)
