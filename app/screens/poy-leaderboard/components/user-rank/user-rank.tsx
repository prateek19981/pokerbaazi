import { CustomFastText, CustomLinearGradient, CustomTouchableOpacity, CustomView, Icon, UpDownArrow } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC } from '@utils'
import React from 'react'
import { View, ViewStyle } from 'react-native'
import { makeStyles } from './user-rank.styles'

interface UserRankProps {
  rank: number
  username: string
  location: string
  prize: number
  points: number
  style?: ViewStyle
  rankJump: number
  scoreJump: number
  sameScoreCount: number
  setIsTiedInfoModalOpen: FunctionType
}

const ParentContainer = ({ containerStyle, gradientColors, children }) => (
  <CustomLinearGradient start={{ x: 0.5, y: 0 }} end={{ x: 1, y: 1 }} style={containerStyle} colors={gradientColors}>
    {children}
  </CustomLinearGradient>
)

export const UserRank = (props: UserRankProps) => {
  const { rank, username, prize, points, location, rankJump, scoreJump, sameScoreCount, setIsTiedInfoModalOpen } = props
  const store = useStores()
  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { userListScreen } = poyLeaderboardConfig
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const isSameScoreCase = sameScoreCount > 0
  return (
    <CustomView style={styles.UserRankContainer}>
      <CustomView style={styles.LinearGradientContainer1}>
        {!rank || isSameScoreCase
          ? (
            <CustomView style={styles.PlayAtleast1}>
              {isSameScoreCase
                ? (
                  <>
                    <CustomFastText style={styles.PlayAtleast1Text}>
                      {userListScreen?.tieCaseBadgeMessage?.replace('__PLAYERS__', `${sameScoreCount} player${sameScoreCount > 1 ? 's' : ''}`)}
                    </CustomFastText>
                    <CustomTouchableOpacity onPress={() => setIsTiedInfoModalOpen(true)} hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
                      <Icon name={'info-icon-cashier'} size={12} style={styles.InfoPointsIcon} color={colors.palette.greyA2}  />
                    </CustomTouchableOpacity>
                  </>
                )
                : (
                  <CustomFastText style={styles.PlayAtleast1Text}>{userListScreen?.noRankBadgeMessage}</CustomFastText>
                )}
            </CustomView>
          )
          : null}
        <ParentContainer containerStyle={styles.LinearGradientContainer} gradientColors={[colors.palette.blue1951, colors.palette.blue0731]}>
          <CustomView style={styles.LinearGradientContentContainer}>
            <CustomView style={styles.RankBox}>
              <CustomFastText style={styles.TextParagraph}>{rank ? `${rank}` : 'NA'}</CustomFastText>
              {rank ? <UpDownArrow jumpValue={rankJump} /> : null}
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
              {points
                ? (
                  <>
                    <CustomFastText style={styles.TextPrimaryBlack}>{convertNumberToCommasKLC(points, true, false)}</CustomFastText>
                    <UpDownArrow jumpValue={scoreJump} />
                  </>
                )
                : (
                  <CustomFastText style={styles.TextPrimaryBlack}>NA</CustomFastText>
                )}
            </View>
            <View style={styles.FourthItemRowContent}>
              {Number(prize)
                ? (
                  <CustomFastText style={styles.TextPrimaryLevel}>
                    {translate('common.rupee')}
                    {convertNumberToCommasKLC(String(prize || '0')?.split(' ')[0], true, false)}
                  </CustomFastText>
                )
                : (
                  <CustomFastText style={styles.TextPrimaryLevel}>{'NA'}</CustomFastText>
                )}
            </View>
          </CustomView>
        </ParentContainer>
      </CustomView>
    </CustomView>
  )
}
