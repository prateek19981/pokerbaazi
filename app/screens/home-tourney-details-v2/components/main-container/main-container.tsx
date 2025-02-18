import { getImage } from '@assets'
import { DEFAULT_DYNAMIC_DATA, IDynamicLobbyData } from '@baazi-games/connector-services'

import { CustomFastText, CustomImage, CustomShadowedView } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, images } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, useMemo } from 'react'
import { View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { BuyIn } from '../buy-in/buy-in'

import { makeStyles } from '../details/details.styles'
import { TrophyInfoCard } from '../trophy-info-card/trophy-info-card'

export interface MainContainerProps {
  tourneyDetails: TTourneyDetailsV2Type
  tourney: TourneyType
}

export const MainContainer: FC<MainContainerProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails, tourney } = props
  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA
  const { uniquePlayerCount = 0, reentryRebuyCount = 0, totalPrizePool = 0, rebuyFinishLevel = 0, tournamentStatus } = dynamicLobbyData

  const entrantsText: string = useMemo(() => {
    if ([TOURNEY_LIST_STATUS.LATE_REG, TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.FINISHED].includes(tournamentStatus)) {
      if (rebuyFinishLevel > 0) {
        return `${reentryRebuyCount || 0} Re-entries`
      }
    }
    return 'Entries'
  }, [rebuyFinishLevel, reentryRebuyCount, tournamentStatus])

  return (
    <>
      <CustomShadowedView style={styles.FirstCardContainer}>
        <BuyIn tourneyDetails={tourneyDetails} />
        <View testID="games-lobby-tournaments-prize" style={styles.PrizeContainer}>
          <View style={styles.RowContainerCentered}>
            <CustomImage style={styles.IconStyle} source={getImage('tournament_icon_default')} />
            <CustomFastText style={[styles.TextHeadline, styles.PrizeText]}>
              {convertNumberToCommasKLC(totalPrizePool, true, true, true)}
            </CustomFastText>
          </View>
          <View style={styles.MainContainerLabel}>
            <CustomFastText style={[styles.TextMinion, styles.TextMinionMainLabel]}>{translate('tourney.prize')}</CustomFastText>
          </View>
        </View>
        <View testID="games-lobby-tournaments-entries" style={styles.EntriesContainer}>
          <View style={styles.RowContainerCentered}>
            <CustomImage source={images.image_games_tournament_players} style={styles.IconStyle} />
            <CustomFastText style={styles.TextHeadline}>{`${(uniquePlayerCount || 0) + (reentryRebuyCount || 0)}`}</CustomFastText>
          </View>
          <View style={styles.MainContainerLabel}>
            <CustomFastText style={[styles.TextMinion, styles.TextMinionMainLabel]}>{entrantsText}</CustomFastText>
          </View>
        </View>
      </CustomShadowedView>
      <TrophyInfoCard tourney={tourney} />
    </>
  )
})
