import React, { FunctionComponent as Component, memo } from 'react'
import { View, Text, Dimensions } from 'react-native'
import { styles } from './table-modal-tourney.styles'
import { TableModalTourneyProps } from './table-modal-tourney.props'
import Modal from 'react-native-modal'
import InfoIcon from './assets/info-icon.svg'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { colors } from '../../../app/theme'

/**
 * This is a React functional component, ready to
 *
 * Component description here for TypeScript tips.
 */
export const TableModalTourney: Component<TableModalTourneyProps> = memo(
  ({ ...props }) => {
    // titleKey = props.route.params.titleKey
    // blindStructure = props.route.params.blindStructure
    // tourneyBounty = props.route.params.tourneyBounty
    // descriptiveText = props.route.params.descriptiveText

    let prizeDescriptionText
    let blindStructureValue

    if (props.descriptiveText === 'NoPrize') {
      prizeDescriptionText = 'No Prize'
    } else if (props.descriptiveText === 'GreaterThanEqualFour') {
      prizeDescriptionText = 'Price (Rank >= 4)'
    } else if (props.descriptiveText === 'LessThanEqualThree') {
      prizeDescriptionText = 'Price (Rank <= 3)'
    } else {
    }

    if (props.blindStructure === 'Hand') {
      blindStructureValue = 'Hand for hand'
    } else if (props.blindStructure === 'CustomAmount') {
      blindStructureValue = '500/1000, 60'
    } else if (props.blindStructure === 'Money') {
      blindStructureValue = 'In the money'
    } else {
    }

    return (
      <Modal
        backdropColor={colors.palette.black99}
        useNativeDriver={false}
        isVisible={props.visible}
        backdropOpacity={1}
        backdropTransitionOutTiming={0}
        swipeDirection={['down']}
        // swipeThreshold={100}
        scrollOffset={10}
        propagateSwipe={true}
        hideModalContentWhileAnimating={true}
        onSwipeComplete={() => {
          props.toggleModal()
        }}
        onBackdropPress={() => {
          props.toggleModal()
        }}
        style={styles.ModalStyle}
      >
        {props.titleKey === 'Blind' ? (
          <Svg width="219" height="74" style={styles.SvgContainer}>
            <Defs>
              <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={colors.palette.black46} stopOpacity="1" />
                <Stop offset="1" stopColor={colors.palette.black22} stopOpacity="1" />
              </LinearGradient>
            </Defs>
            <Rect
              rx={'4'}
              ry={'4'}
              x="0"
              y="0"
              width="219"
              height="74"
              strokeWidth="0"
              stroke={colors.palette.black}
              fill="url(#grad)"
            />
            <View style={styles.BlindUpTitleView}>
              <InfoIcon style={styles.InfoIcon} />
              <Text style={styles.BlindUpTitleText}>Blinds up</Text>
            </View>
            <View>
              <Text style={[styles.DescriptionText, styles.AdditionalTextStyling]}>
                {blindStructureValue}
              </Text>
            </View>
          </Svg>
        ) : (
          <Svg width="100%" height="275" style={styles.SvgContainer}>
            <Defs>
              <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={colors.palette.black46} stopOpacity="1" />
                <Stop offset="1" stopColor={colors.palette.black22} stopOpacity="1" />
              </LinearGradient>
            </Defs>
            <Rect
              rx={'4'}
              ry={'4'}
              x="0"
              y="0"
              width="100%"
              height="275"
              strokeWidth="0"
              stroke={colors.palette.black}
              fill="url(#grad)"
            />
            {props.tourneyBounty != true ? (
              <View style={styles.Container}>
                <Text style={styles.DescriptionText}>Tournament Bust</Text>
                <Text style={styles.DescriptionText}>{prizeDescriptionText}</Text>
              </View>
            ) : (
              <View style={styles.Container}>
                <Text style={[styles.DescriptionText, { marginBottom: 36 }]}>BOUNTY Popup</Text>
                <Text style={styles.DescriptionText}>Players Eliminated: 3</Text>
                <Text style={[styles.DescriptionText, { marginTop: 16 }]}>Bounty Won: 4,000</Text>
              </View>
            )}
          </Svg>
        )}
      </Modal>
    )
  },
)
