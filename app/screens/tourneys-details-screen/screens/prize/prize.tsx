import React, { useCallback } from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { observer } from 'mobx-react-lite'
import last from 'lodash/last'

import styles, { heightPercentageToDP, widthPercentageToDP } from './prize.styles'
import { colors } from '../../../../../app/theme'
import { useStores } from '../../../../models'
import { getMoneyValue } from '../../../../utils/currency'

import HealpIcon from '../../assets/Icon/healp.svg'

const gobletGold = require('../../assets/goblet-gold.png')
const gobletSilver = require('../../assets/goblet-silver.png')
const gobletBronze = require('../../assets/goblet-bronze.png')
const moneyIcon = require('../../assets/money.png')
const gobletIcon = require('../../assets/goblet.png')
const starIcon = require('../../assets/star.png')
const userIcon = require('../../assets/user.png')

export interface PrizeScreenProps {
}

export const PrizeScreen: React.FunctionComponent<PrizeScreenProps> = observer(() => {
  const store = useStores()
  const prizeList = store.TourneyStore.tourneyDetails.prizeList
  const prizeAmount = store.TourneyStore.tourneyDetails.prizeAmount

  const renderItem = useCallback((item) => {
    const [money, percents] = typeof item.value === 'string'
      ? item.value.split(' ')
      : [0, 0]

    return (
      <View style={styles.ItemContainer}>
        <View style={styles.CardContainer}>
          <View style={styles.FistItemRowContent}>
            {
              (item.label === 1 && <Image source={gobletGold} style={styles.IconLarge}/>) ||
              (item.label === 2 && <Image source={gobletSilver} style={styles.IconLarge}/>) ||
              (item.label === 3 && <Image source={gobletBronze} style={styles.IconLarge}/>) ||
              (<Text style={styles.TextPrimary}>{item.label}</Text>)
            }
          </View>
          <View style={styles.SecondItemRowContent}>
            <Text style={styles.TextPrimary}>-</Text>
          </View>
          <View style={styles.ThirdItemRowContent}>
            <Image source={moneyIcon} style={styles.moneyIconStyle}/>
            <Text style={styles.TextPrimaryBlack}>
              {getMoneyValue(+money)}  {percents}
            </Text>
          </View>
        </View>
      </View>
    )
  }, [])

  const renderHeader = () => {
    return (
      <View style={styles.HeaderContainer}>
        <View style={styles.HeaderFirstContentContainer}>
          <View style={styles.RowContainer}>
            <View style={styles.ContainerCentered}>
              <View style={styles.RowContainerCentered}>
                <Image source={gobletIcon} style={styles.HeaderIconStyle}/>
                <Text style={styles.TextHeadline}>{getMoneyValue(prizeAmount)}</Text>
                <Image source={starIcon} style={styles.HeaderIconStyle}/>
              </View>

            </View>
            <View style={styles.ContainerCentered}>
              <View style={styles.RowContainerCentered}>
                <Image source={userIcon} style={styles.HeaderIconStyle}/>
                <Text style={styles.TextHeadline}>4</Text>
              </View>
            </View>
          </View>
          <View style={styles.RowContainer}>
            <View style={styles.PrizePoolContainer}>
              <Text style={styles.TextMinion}>Prize Pool</Text>
            </View>
            <View style={styles.ContainerCentered}>
              <View style={styles.RowContainerCentered}>
                <Text style={styles.TextMinion}>Places Paid</Text>
                <HealpIcon style={styles.HeaderIconStyle}/>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.HeaderRankAndPrizeContainer}>
          <View style={styles.HeaderRankTextContainer}>
            <Text style={styles.TextCaption}>Rank</Text>
          </View>
          <View style={styles.HeaderPrizeTextContainer}>
            <Text style={styles.TextCaption}>Prize</Text>
          </View>
        </View>
      </View>
    )
  }

  const lastItem = last(prizeList)
  const renderListFooter = () => {
    const [money, percents] = lastItem && typeof lastItem.value === 'string'
      ? lastItem.value.split(' ')
      : [0, 0]

    return lastItem ? (
      <View style={styles.ListFooterContainer}>
        <Svg height={heightPercentageToDP(9, 9)} width={widthPercentageToDP(90, 90)}>
          <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={colors.palette.blue01} stopOpacity="1"/>
              <Stop offset="1" stopColor={colors.palette.cyan37} stopOpacity="1"/>
            </LinearGradient>
          </Defs>
          <Rect rx={5} ry={5} x="0" y="0" width="100%" height="100%" fill="url(#grad)"/>
        </Svg>
        <View style={styles.LinearGradientContainer}>
          <View style={styles.LinearGradientContentContainer}>
            <Text style={styles.LinearGradientId}>{lastItem.label}</Text>
            <Text style={styles.QueensBoulevardText}>-</Text>
            <Image source={moneyIcon} style={styles.moneyIconStyle}/>
            <Text style={styles.LinearGradientText}>{getMoneyValue(+money)}  {percents}</Text>
          </View>
        </View>
      </View>
    ) : undefined
  }

  return (
    <View style={styles.MainContainer}>
      <FlatList
        data={prizeList}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => renderItem(item)}
        keyExtractor={item => String(item.label)}
        contentContainerStyle={styles.FlatListContentContainer}
        ListEmptyComponent={
          <View style={styles.EmptyList}>
            <Text style={styles.TextPrimaryBlack}>There is no prizes</Text>
          </View>
        }
      />
      {renderListFooter()}
    </View>
  )
})
