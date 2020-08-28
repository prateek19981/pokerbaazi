import React, { FunctionComponent as Component, memo } from 'react'
import { View, Text, Image, TouchableOpacity } from 'react-native'
import { styles } from './table-modal-bounty.styles'
import { TableModalBountyProps } from './table-modal-bounty.props'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { BlindList } from '../table-modal-mini-tourney/components/blind-list/blind-list'
import { SwipeModal } from '@components'
import { observer } from 'mobx-react-lite'

const blastRaysImage = require('./assets/blast-rays.png')
const congratulationsImage = require('./assets/congratulations.png')
const victoryImage = require('./assets/victory.png')

export const TableModalBounty: Component<TableModalBountyProps> = memo(
  observer(props => {
    const { visible, onCloseModal, titleKey, tourneyBounty, blindStructure, descriptiveText } = props
    const store = useStores()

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
              <Image resizeMode="contain" style={styles.VictoryImage} source={victoryImage} />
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
            <TouchableOpacity
              onPress={() => console.warn('click')}
              style={styles.CrossIconStyle}
            >
              <Icon name={'header-cross-filled-sharp'}
                size={48}
                color={colors.palette.white}
                style={styles.CrossIconStyle}
              />
            </TouchableOpacity>
          </View>
        </Svg>
      </SwipeModal>
    )
  }),
)
