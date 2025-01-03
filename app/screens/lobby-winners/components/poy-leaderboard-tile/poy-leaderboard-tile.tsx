import { getImage } from '@assets'

import { CustomFlatList, CustomImage, CustomImageBackground, CustomLinearGradient, CustomText, CustomView, UpDownArrow } from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, translate } from '@services'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'
import React from 'react'
import { PoyPlayerCard } from '../poy-player-card'
import { makeStyles } from './poy-leaderboard-tile.styles'

export const PoyLeaderboardTile: React.FC = observer((props) => {
  const styles = makeStyles()
  const store = useStores()
  const { currentUser, endDate, userList } = store.PoyLeaderboardStore
  const { userNickname } = store.AuthStore
  const { personalInformation } = store.UserStore
  const { userState } = personalInformation
  const poyConfig = store.AppStaticConfigStore?.poyLeaderboardConfig

  if (userList?.length === 0) return null

  const top3UserList = userList.slice(0, 3)
  top3UserList.push({})
  return (
    <CustomView style={styles.MainContainer}>
      <CustomLinearGradient
        style={styles.Container}
        colors={[colors.palette.blue052, colors.palette.blue14]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <CustomImageBackground source={getImage('image_poy_home_tile_bg')} style={styles.TopSubContainer} resizeMode="stretch">
          <CustomImage source={getImage('image_header_gradient_bg')} style={styles.HeaderGradient} resizeMode="stretch" />
          <CustomText style={styles.TopText}>POY Leaderboard</CustomText>
          <CustomView style={styles.EndOnContainer}>
            <CustomImage style={styles.EndOnClock} source={getImage('poy_leaderboard_clock')} />
            <CustomText style={styles.EndOnText}>{poyConfig?.endInTitle}</CustomText>
            <CustomText style={[styles.EndOnText, styles.EndOnTextMedium]}>{formatDate(endDate, DATE_FORMAT.DD_MMM_YYYY)}</CustomText>
            <CustomView style={styles.EndOnDot} />
            <CustomText style={[styles.EndOnText, styles.EndOnTextMedium]}>{formatDate(endDate, DATE_FORMAT.hh_mm_A)}</CustomText>
          </CustomView>
          <CustomFlatList
            removeClippedSubviews={false}
            data={top3UserList}
            renderItem={({ item, index }) => (
              <PoyPlayerCard
                index={index}
                userName={item?.username}
                state={item?.location}
                winning={item?.prize}
                rankJump={item?.rankJump}
                avatarImage={item?.img}
                points={item?.points}
                scoreJump={item?.scoreJump}
                userId={item?.userId}
              />
            )}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          />
        </CustomImageBackground>
        <CustomView style={styles.BottomContainer}>
          <CustomView>
            <CustomText style={styles.RankValue}>{currentUser?.rank ? currentUser?.rank : 'NA'}</CustomText>
            {!!currentUser?.rank && <UpDownArrow jumpValue={currentUser?.rankJump} />}
          </CustomView>
          <CustomView style={styles.UserNameContainer}>
            <CustomText style={styles.UserNameText}>{currentUser?.username || userNickname}</CustomText>
            {(currentUser?.location || userState) && <CustomText style={styles.StateText}>{currentUser?.location || userState}</CustomText>}
          </CustomView>
          <CustomView style={[styles.FlexRow, styles.FlexRow]}>
            <CustomText style={[styles.SecondaryText, styles.Bold]}>{currentUser?.rank ? currentUser?.points : 'NA'}</CustomText>
            {!!currentUser?.rank && <UpDownArrow jumpValue={currentUser?.scoreJump} />}
          </CustomView>
          <CustomView style={styles.FlexEnd}>
            <CustomText style={[styles.SecondaryText, styles.Bold]}>
              {currentUser?.prize === '' || currentUser?.prize === '0'
                ? 'NA'
                : `${translate('common.rupee')}${convertNumberToCommasKLC(String(currentUser?.prize || '0')?.split(' ')[0], true, false)}`}
            </CustomText>
          </CustomView>
        </CustomView>
      </CustomLinearGradient>
    </CustomView>
  )
})
