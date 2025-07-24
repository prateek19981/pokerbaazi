import { getImage, ImageType } from '@assets'
import { CardView, CustomFastText, CustomImage, CustomTouchableOpacity, CustomView, UpDownArrow } from '@components'
import { translate } from '@translate'
import { convertNumberToCommasKLC } from '@utils'
import React, { FC, memo, useMemo } from 'react'
import { ImageBackground, View } from 'react-native'
import { UserRank } from '../user-rank/user-rank.tsx'
import { ListItemProps } from './user-list.props'

const calculateItemData: any = (rank) => {
  let cardBg: ImageType = 'poy_leaderboard_other_card'
  let rankIcon: ImageType = 'image_first_rank_icon'
  if (rank === 2) {
    cardBg = 'poy_leaderboard_second_card'
    rankIcon = 'poy_leaderboard_second'
  }
  if (rank === 3) {
    cardBg = 'poy_leaderboard_third_card'
    rankIcon = 'poy_leaderboard_third_icon'
  }
  return { cardBg, rankIcon }
}

export const ListItem: React.FunctionComponent<ListItemProps> = memo((props: ListItemProps) => {
  const {
    styles,
    username,
    rank,
    points,
    prize,
    isCurrentUser,
    location,
    rankJump,
    scoreJump,
    setIsTiedInfoModalOpen,
    userId,
    onPressHandler
  } = props

  const rankContainer = { borderRadius: 8 }
  const rankStyle = { marginHorizontal: 0 }

  const { cardBg, rankIcon } = useMemo(() => calculateItemData(rank), [rank])

  const UserView: FC = () => (
    <>
      {isCurrentUser ? (
        <CardView isTouchable={false} style={[styles.CardContainer, rankContainer]}>
          <UserRank
            rankJump={rankJump}
            scoreJump={scoreJump}
            location={location}
            style={rankStyle}
            rank={rank}
            username={username}
            points={points}
            prize={prize}
            setIsTiedInfoModalOpen={setIsTiedInfoModalOpen}
            sameScoreCount={0}
          />
        </CardView>
      ) : (
        <ImageBackground resizeMode={'contain'} style={styles.CardContainer} source={getImage(cardBg)}>
          <CustomTouchableOpacity activeOpacity={0.9} style={styles.UserInnerContainer} onPress={() => onPressHandler(userId, username)}>
            <CustomView style={styles.RankBox}>
              <CustomFastText style={styles.TextParagraph}>{rank > 3 ? rank : ' '}</CustomFastText>
              <UpDownArrow jumpValue={rankJump} />
            </CustomView>

            <View style={styles.SecondItemRowContent}>
              <CustomFastText style={styles.TextPrimary} numberOfLines={1} ellipsizeMode={'tail'}>
                {username || '-'}
              </CustomFastText>
              {location && (
                <CustomFastText style={styles.StatePrimary} numberOfLines={1} ellipsizeMode={'tail'}>
                  {location}
                </CustomFastText>
              )}
            </View>
            <View style={styles.ThirdItemRowContent}>
              <CustomFastText style={styles.TextPrimaryBlack}>{convertNumberToCommasKLC(points, true, false)}</CustomFastText>
              <UpDownArrow jumpValue={scoreJump} />
            </View>
            <View style={styles.FourthItemRowContent}>
              <CustomFastText style={styles.TextPrimaryLevel}>
                {translate('common.rupee')}
                {convertNumberToCommasKLC(prize, true, false)}
              </CustomFastText>
            </View>
            {rank <= 3 && <CustomImage source={getImage(rankIcon)} style={styles.RankIconStyle} />}
          </CustomTouchableOpacity>
        </ImageBackground>
      )}
    </>
  )

  return <UserView/>
})
