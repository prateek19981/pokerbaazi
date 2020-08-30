import React, { FunctionComponent as Component, memo } from 'react'
import { View, Text, Image, ImageBackground, TouchableOpacity } from 'react-native'
import { styles, crossIconWidth } from './table-modal-bounty.styles'
import { TableModalBountyProps } from './table-modal-bounty.props'
import assets from './assets/bounty.images'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { colors, Icon } from '@theme'
import { SwipeModal } from '@components'
import { observer } from 'mobx-react-lite'

const getUserWinnerImage = (place) => {
  switch (place) {
    case 1: return assets.winner1
    case 2: return assets.winner2
    case 3: return assets.winner3
    default: return assets.winner1
  }
}

const getCardWinnerImage = (place) => {
  switch (place) {
    case 1: return assets.cardWinner1
    case 2: return assets.cardWinner2
    case 3: return assets.cardWinner3
    default: return assets.cardWinner1
  }
}

export const TableModalBounty: Component<TableModalBountyProps> = memo(
  observer(props => {
    const { visible, onCloseModal, place, titleKey, tourneyBounty, blindStructure, descriptiveText } = props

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
              <View style={styles.BountyPopupContainer}>
                <Image resizeMode="contain" style={styles.CoinsImage} source={assets.coinsIcon} />
                <ImageBackground resizeMode="contain" style={styles.CardBounty} source={assets.cardBounty} >
                  <Text style={styles.TitleCardText}>BOUNTY WON</Text>
                  <Text style={styles.TextAmount}>{'\u20B9'} 1,00,000</Text>
                </ImageBackground>
                <View style={styles.BountyDecorationLine} />
                <Text style={styles.TotalKOText}>TOTAL K.O.</Text>
              </View>
              <ImageBackground style={styles.KOBlankImage} source={assets.koBlank} >
                <Text style={styles.KOBlankText}>14</Text>
              </ImageBackground>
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
            <Image style={styles.BlastRaysImage} source={assets.blastRaysImage} />
            <View style={styles.PopupContainer}>
              <Image resizeMode="contain" style={styles.VictoryImage} source={getUserWinnerImage(place)} />
              <ImageBackground resizeMode="contain" style={styles.CardWinner} source={getCardWinnerImage(place)} >
                <Text style={styles.TextAmount}>{'\u20B9'} 1,00,000</Text>
              </ImageBackground>
            </View>
            <Image style={styles.CongratulationsImage} source={assets.congratulationsImage} />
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
