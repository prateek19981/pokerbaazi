import React from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'

import styles, { heightPercentageToDP, widthPercentageToDP } from './prize.styles'
import { colors } from '../../../../../app/theme'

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

export const PrizeScreen: React.FunctionComponent<PrizeScreenProps> = (() => {
  const DATA = [
    { id: 1, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 2, rank: 'IamNobody', chips: '3.865L' },
    { id: 3, rank: 'RiverAllin', chips: '3.865L' },
    { id: 4, rank: 'MoneyMaker', chips: '3.865L' },
    { id: 5, rank: 'MoneyMaker', chips: '3.865L' },
    { id: 6, rank: 'MoneyMaker', chips: '3.865L' },
    { id: 7, rank: 'MoneyMaker', chips: '3.865L' },
    { id: 8, rank: 'MoneyMaker', chips: '3.865L' },
    { id: 9, rank: 'MoneyMaker', chips: '3.865L' },
    { id: 10, rank: 'MoneyMaker', chips: '3.865L' },
    { id: 11, rank: 'MoneyMaker', chips: '3.865L' },
    { id: 12, rank: 'MoneyMaker', chips: '3.865L' },
    { id: 13, rank: 'MoneyMaker', chips: '3.865L' },
    { id: 14, rank: 'MoneyMaker', chips: '3.865L' },
  ]

  const renderItem = (item) => {
    return (
      <View style={styles.ItemContainer}>
        <View style={styles.CardContainer}>
          <View style={styles.FistItemRowContent}>
            {
              (item.id === 1 && <Image source={gobletGold} style={styles.IconLarge}/>) ||
              (item.id === 2 && <Image source={gobletSilver} style={styles.IconLarge}/>) ||
              (item.id === 3 && <Image source={gobletBronze} style={styles.IconLarge}/>) ||
              (<Text style={styles.TextPrimary}>{item.id}</Text>)
            }
          </View>
          <View style={styles.SecondItemRowContent}>
            <Text style={styles.TextPrimary}>{item.rank}</Text>
          </View>
          <View style={styles.ThirdItemRowContent}>
            <Image source={moneyIcon} style={styles.moneyIconStyle}/>
            <Text style={styles.TextPrimaryBlack}>
              {item.chips}
            </Text>
          </View>
        </View>
      </View>
    )
  }

  const renderHeader = () => {
    return (
      <View style={styles.HeaderContainer}>
        <View style={styles.HeaderFirstContentContainer}>
          <View style={styles.RowContainer}>
            <View style={styles.ContainerCentered}>
              <View style={styles.RowContainerCentered}>
                <Image source={gobletIcon} style={styles.HeaderIconStyle}/>
                <Text style={styles.TextHeadline}>15.46L</Text>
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

  const renderListFooter = () => (
    <View style={styles.ListFooterContainer}>
      <Svg height={heightPercentageToDP(9, 9)} width={widthPercentageToDP(90, 90)}>
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={colors.palette.blue_01} stopOpacity="1"/>
            <Stop offset="1" stopColor={colors.palette.cyan_37} stopOpacity="1"/>
          </LinearGradient>
        </Defs>
        <Rect rx={5} ry={5} x="0" y="0" width="100%" height="100%" fill="url(#grad)"/>
      </Svg>
      <View style={styles.LinearGradientContainer}>
        <View style={styles.LinearGradientContentContainer}>
          <Text style={styles.LinearGradientId}>149</Text>
          <Text style={styles.QueensBoulevardText}>QueensBoulevard</Text>
          <Image source={moneyIcon} style={styles.moneyIconStyle}/>
          <Text style={styles.LinearGradientText}>3.865L</Text>
        </View>
      </View>
    </View>
  )

  return (
    <View style={styles.MainContainer}>
      <FlatList
        data={DATA}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => renderItem(item)}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.FlatListContentContainer}
      />
      {renderListFooter()}
    </View>
  )
})
