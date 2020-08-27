import React, { FunctionComponent as Component, memo } from 'react'
import { View, Text } from 'react-native'
import { styles } from './table-modal-tourney.styles'
import { TableModalTourneyProps } from './table-modal-tourney.props'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { BlindList } from '../table-modal-mini-tourney/components/blind-list/blind-list'
import { SwipeModal } from '@components'
import { observer } from 'mobx-react-lite'

const getBlindStructureText = (key: string) => {
  switch (key) {
    case 'Hand':
      return 'Hand for hand'
    case 'CustomAmount':
      return '500/1000, 60'
    case 'Money':
      return 'In the money'
    default:
      return ''
  }
}
const getPrizeDescriptionText = (key: string) => {
  switch (key) {
    case 'NoPrize':
      return 'No Prize'
    case 'GreaterThanEqualFour':
      return 'Price (Rank >= 4)'
    case 'LessThanEqualThree':
      return 'Price (Rank <= 3)'
    default:
      return ''
  }
}
export const TableModalTourney: Component<TableModalTourneyProps> = memo(
  observer(props => {
    const { visible, onCloseModal, titleKey, tourneyBounty, blindStructure, descriptiveText } = props
    const store = useStores()
    // const tableId = props.tableId
    // const gameTable = tableId && (store.GameTables.get(tableId))
    // const message = tableId ? gameTable.tournamentMessageDetails.message : ''
    return (
      <SwipeModal
        isVisible={visible}
        onBackdropPress={onCloseModal}
        onModalHide={onCloseModal}
        showHeader={false}
        containerStyle={styles.ModalStyle}
      >
        {titleKey === 'Blind' ? (
          <Svg width="219" height="74">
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
              <Icon name={'info-icon-cashier'} color={colors.palette.white} size={15} style={styles.InfoIcon}/>
              <Text style={styles.BlindUpTitleText}>Blinds up</Text>
            </View>
            <View>
              <Text style={[styles.DescriptionText, styles.AdditionalTextStyling]}>
                {getBlindStructureText(blindStructure)}
              </Text>
            </View>
          </Svg>
        ) : (
          <Svg width="100%" height="275">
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
            {tourneyBounty !== true ? (
              <View style={styles.Container}>
                <Text style={styles.DescriptionText}>Tournament Bust</Text>
                <Text style={styles.DescriptionText}>{getPrizeDescriptionText(descriptiveText)}</Text>
              </View>
            ) : (
              <View style={styles.Container}>
                <Text style={[styles.DescriptionText, styles.Header]}>BOUNTY Popup</Text>
                <Text style={styles.DescriptionText}>Players Eliminated: 3</Text>
                <Text style={[styles.DescriptionText, styles.Footer]}>Bounty Won: 4000</Text>
              </View>
            )}
          </Svg>
        )}
      </SwipeModal>
    )
  }),
)
