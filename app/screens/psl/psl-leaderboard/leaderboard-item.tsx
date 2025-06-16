import { CustomFastText, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { LeaderBoardItem } from '@models'
import React, { FC, PropsWithChildren, useRef } from 'react'
import { styles } from './psl-leaderboard.styles'
import LinearGradient from 'react-native-linear-gradient'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/core'
interface IPSLLeaderboardItemProps {
  item: LeaderBoardItem
  qualifierCutoffRank: number
}
interface IRankProps {
  rank: number | null
  qualifierCutoffRank: number
  onItemPress: () => void
}

const ContainerComponent = (props: PropsWithChildren<IRankProps>): React.JSX.Element => {
  const { rank, qualifierCutoffRank } = props
  if (!rank || rank > qualifierCutoffRank) {
    return <CustomTouchableOpacity onPress={props?.onItemPress} style={styles.ItemContainer}>{props.children}</CustomTouchableOpacity>
  } else {
    const gradientColors = [colors.palette.blueGradient, colors.palette.whiteGradient]
    return (
      <CustomTouchableOpacity onPress={props?.onItemPress}>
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
      </CustomTouchableOpacity>
    )
  }
}

export const LeaderboardItem: FC<IPSLLeaderboardItemProps> = ({ item, qualifierCutoffRank }): React.JSX.Element => {
  const navigation = useNavigation()
  const onUserPress = useRef(() => navigation.navigate('DrawerMyCareer', { userId: item?.userId, userName: item?.userName })).current
  return <ContainerComponent rank={item?.rank} qualifierCutoffRank={qualifierCutoffRank} onItemPress={onUserPress}>
    <CustomView style={styles.RankWraper}>
      <CustomFastText style={styles.RankText}>{item?.rank ?? 'NA'}</CustomFastText>
    </CustomView>
    <CustomView style={styles.RankItemInner}>
      <CustomText style={styles.NameText} numberOfLines={1}>{item?.userName}</CustomText>
    </CustomView>
    <CustomView style={styles.OthertemInner}>
      <CustomText style={styles.OtherText}>{item?.noOfGames}</CustomText>
    </CustomView>
    <CustomView style={styles.OthertemInner}>
      <CustomText style={styles.OtherText}>{item?.points}</CustomText>
    </CustomView>
  </ContainerComponent>
}
