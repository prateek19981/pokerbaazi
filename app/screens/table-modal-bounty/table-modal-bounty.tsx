import React, { FunctionComponent as Component, memo } from 'react'
import { View, Text, Image, ImageBackground, TouchableOpacity } from 'react-native'
import { styles, crossIconWidth } from './table-modal-bounty.styles'
import { TableModalBountyProps } from './table-modal-bounty.props'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { BlindList } from '../table-modal-mini-tourney/components/blind-list/blind-list'
import { SwipeModal } from '@components'
import { observer } from 'mobx-react-lite'

const blastRaysImage = require('./assets/blast-rays.png')
const congratulationsImage = require('./assets/congratulations.png')
const winner1 = require('./assets/winner1.png')
const winner2 = require('./assets/winner2.png')
const winner3 = require('./assets/winner3.png')

const coinsIcon = require('./assets/coins.png')
const cardBounty = require('./assets/card-bounty.png')
const koBlank = require('./assets/ko-blank.png')

const getUserWinnerImage = (place) => {
  switch (place) {
    case 1: return winner1
    case 2: return winner2
    case 3: return winner3
    default: return winner1
  }
}

export const TableModalBounty: Component<TableModalBountyProps> = memo(
  observer(props => {
    const { visible, onCloseModal, place, titleKey, tourneyBounty, blindStructure, descriptiveText } = props
    const store = useStores()

    if (titleKey === 'Bounty') {
      return (
        <SwipeModal
          isVisible={visible}
          onBackdropPress={onCloseModal}
          onModalHide={onCloseModal}
          showHeader={false}
          containerStyle={styles.ModalStyle}
        >
          <Svg width="100%" height="100%">
            <Defs>
              <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={colors.palette.grey56} stopOpacity="0.9" />
                <Stop offset="1" stopColor={colors.palette.black22} stopOpacity="1" />
              </LinearGradient>
            </Defs>
            <Rect
              rx={'4'}
              ry={'4'}
              x="0"
              y="0"
              width="100%"
              height="100%"
              strokeWidth="0"
              stroke={colors.palette.black}
              fill="url(#grad)"
            />
            <View style={styles.Container}>
              <View style={styles.PopupContainer}>
                <Image resizeMode="contain" style={styles.CoinsImage} source={coinsIcon} />
                <ImageBackground resizeMode="contain" style={styles.CardBounty} source={cardBounty} >
                  <Text style={styles.TextAmount}>{'\u20B9'} 1,00,000</Text>
                </ImageBackground>
                {/* <View style={styles.AmountContainer}> */}
                {/*  <ImageBackground style={{}} source={cardBounty} > */}
                {/*    <Text style={styles.TextAmount}>{'\u20B9'} 1,00,000</Text> */}
                {/*  </ImageBackground> */}
                {/* /!*  <View style={styles.TopLine} />*!/ */}
                {/* /!*  <View style={styles.DecorationLine} />*!/ */}
                {/* /!*  <View style={styles.MiddleContainer}>*!/ */}
                {/* /!*    <View style={styles.AmountValue}>*!/ */}
                {/* /!*      <Text style={styles.TextAmount}>{'\u20B9'} 1,00,000</Text>*!/ */}
                {/* /!*    </View>*!/ */}
                {/* /!*  </View>*!/ */}
                {/* /!*  <View style={styles.RowContainer} >*!/ */}
                {/* /!*    <View style={styles.DecorationLine} />*!/ */}
                {/* /!*    <View style={styles.DecorationLine} />*!/ */}
                {/* /!*  </View>*!/ */}
                {/* /!*  <View style={styles.Bottomline} />*!/ */}
                {/* </View> */}
              </View>
              <ImageBackground style={styles.KOBlankImage} source={koBlank} >
                <Text style={styles.KOBlankText}>14</Text>
              </ImageBackground>
              {/* <Image style={styles.KOBlankImage} source={koBlank} /> */}
            </View>
          </Svg>
          <TouchableOpacity
            onPress={onCloseModal}
            style={styles.CrossIconContainer}
          >
            <Icon name={'header-cross-filled-sharp'}
              size={crossIconWidth}
              color={colors.palette.white}
            />
          </TouchableOpacity>
        </SwipeModal>
      )
    }

    return (
      <SwipeModal
        isVisible={visible}
        onBackdropPress={onCloseModal}
        onModalHide={onCloseModal}
        showHeader={false}
        containerStyle={styles.ModalStyle}
      >
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={colors.palette.grey56} stopOpacity="0.9" />
              <Stop offset="1" stopColor={colors.palette.black22} stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <Rect
            rx={'4'}
            ry={'4'}
            x="0"
            y="0"
            width="100%"
            height="100%"
            strokeWidth="0"
            stroke={colors.palette.black}
            fill="url(#grad)"
          />
          <View style={styles.Container}>
            <Image style={styles.BlastRaysImage} source={blastRaysImage} />
            <View style={styles.PopupContainer}>
              <Image resizeMode="contain" style={styles.VictoryImage} source={getUserWinnerImage(place)} />
              <View style={styles.AmountContainer}>
                <View style={styles.TopLine} />
                <View style={styles.DecorationLine} />
                <View style={styles.MiddleContainer}>
                  <View style={styles.AmountValue}>
                    <Text style={styles.TextAmount}>{'\u20B9'} 1,00,000</Text>
                  </View>
                </View>
                <View style={styles.RowContainer} >
                  <View style={styles.DecorationLine} />
                  <View style={styles.DecorationLine} />
                </View>
                <View style={styles.Bottomline} />
              </View>
            </View>
            <Image style={styles.CongratulationsImage} source={congratulationsImage} />
          </View>
        </Svg>
        <TouchableOpacity
          onPress={onCloseModal}
          style={styles.CrossIconContainer}
        >
          <Icon name={'header-cross-filled-sharp'}
            size={crossIconWidth}
            color={colors.palette.white}
          />
        </TouchableOpacity>
      </SwipeModal>
    )
  }),
)
