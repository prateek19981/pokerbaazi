import React from 'react'

import { CustomImage, CustomShadowedView, CustomText } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { translate } from '@translate'
import { useTheme } from '@theme'

import { makeStyles } from '../details/details.styles'
import { observer } from 'mobx-react-lite'
import { View } from 'react-native'
import { BuyIn } from '../buy-in/buy-in'

export interface MainContainerProps {
  tourneyDetails: any
}

export const MainContainer: React.FunctionComponent<MainContainerProps> = observer((props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails } = props
  const {
    prizeAmount,
    entrants,
    reEntries,
    isAddOnAvailable,
    addOnCount,
  } = tourneyDetails || {}

  const entriesLabel = isAddOnAvailable
    ? `${reEntries}R, ${addOnCount}A Re-buys`
    : `${(reEntries || '-')} Re-entries`

  return (
    <CustomShadowedView>
      <View style={styles.FirstCardContainer}>
        <BuyIn tourneyDetails={tourneyDetails}/>
        <View testID='games-lobby-tournaments-prize' style={styles.PrizeContainer}>
          <View style={styles.RowContainerCentered}>
            <CustomImage style={styles.IconStyle} source={images.image_tournament_icon} />
            <CustomText style={[styles.TextHeadline, styles.PrizeText]}>{convertNumberToCommasKLC(prizeAmount, true, true, true)}</CustomText>
          </View>
          <View style={styles.MainContainerLabel}>
            <CustomText style={[styles.TextMinion, styles.TextMinionMainLabel]}>{translate('tourney.prize')}</CustomText>
          </View>
        </View>
        <View testID='games-lobby-tournaments-entries' style={styles.EntriesContainer}>
          <View style={styles.RowContainerCentered}>
            <CustomImage source={images.image_games_tournament_players} style={styles.IconStyle} />
            <CustomText style={styles.TextHeadline}>{entrants}</CustomText>
          </View>
          <View style={styles.MainContainerLabel}>
            <CustomText style={[styles.TextMinion, styles.TextMinionMainLabel]}>{entriesLabel}</CustomText>
          </View>
        </View>
      </View>
    </CustomShadowedView>
  )
})
