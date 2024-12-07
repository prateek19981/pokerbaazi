import { getImage } from '@assets'
import React from 'react'

import { CustomImage, CustomShadowedView, CustomText } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { translate } from '@translate'
import { useTheme } from '@theme'

import { makeStyles } from '../details/details.styles'
import { observer } from 'mobx-react-lite'
import { View } from 'react-native'
import { BuyIn } from '../buy-in/buy-in'
import { TrophyInfoCard } from '../trophy-info-card/trophy-info-card'

export interface MainContainerProps {
  tourneyDetails: any
  tourney: TourneyType
}

export const MainContainer: React.FunctionComponent<MainContainerProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails, tourney } = props
  const { prizeAmount, entrants, reEntries, isAddOnAvailable, addOnCount } = tourneyDetails || {}
  const entriesLabel = isAddOnAvailable ? `${reEntries}R, ${addOnCount}A Re-buys` : `${reEntries || '-'} Re-entries`

  return (
    <>
      <CustomShadowedView style={styles.FirstCardContainer}>
        <BuyIn tourneyDetails={tourneyDetails} />
        <View testID="games-lobby-tournaments-prize" style={styles.PrizeContainer}>
          <View style={styles.RowContainerCentered}>
            <CustomImage style={styles.IconStyle} source={getImage('tournament_icon_default')} />
            <CustomText style={[styles.TextHeadline, styles.PrizeText]}>
              {convertNumberToCommasKLC(prizeAmount, true, true, true)}
            </CustomText>
          </View>
          <View style={styles.MainContainerLabel}>
            <CustomText style={[styles.TextMinion, styles.TextMinionMainLabel]}>{translate('tourney.prize')}</CustomText>
          </View>
        </View>
        <View testID="games-lobby-tournaments-entries" style={styles.EntriesContainer}>
          <View style={styles.RowContainerCentered}>
            <CustomImage source={images.image_games_tournament_players} style={styles.IconStyle} />
            <CustomText style={styles.TextHeadline}>{entrants}</CustomText>
          </View>
          <View style={styles.MainContainerLabel}>
            <CustomText style={[styles.TextMinion, styles.TextMinionMainLabel]}>{entriesLabel}</CustomText>
          </View>
        </View>
      </CustomShadowedView>
      <TrophyInfoCard tourney={tourney} />
    </>
  )
})
