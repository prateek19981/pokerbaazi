import React, { useCallback, forwardRef, useImperativeHandle, useRef, Ref, memo } from 'react'
import { StyleSheet, TextStyle, View, ViewStyle, TextInput } from 'react-native'
import { palette } from '../../../../theme/palette'
import { Device, convertNumberToCommasKLC } from '@utils'
import { translate } from '../../../../i18n'
import { colors } from '@theme'
import { BlockTableDetailsProps, BlockTableDetailsRef } from './block-table-details.props'

const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: 170 * Device.tableScale,
    left: '50%',
    width: 240 * Device.tableScale,
    marginLeft: -120 * Device.tableScale,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TableName: {
    color: palette.whiteFF,
    marginRight: 8 * Device.tableScale,
    fontSize: 10,
    opacity: 0.35
  } as TextStyle,

})

export const BlockTableDetails: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockTableDetailsProps, ref: Ref<BlockTableDetailsRef>) => {

    const gameNameRef = useRef<TextInput>(null)
    const gameInfoRef = useRef<TextInput>(null)

    const setDetails = useRef((details) => {
      const {
        gameName,
        gameSmallBlind,
        gameBigBlind,
        anteAmount,
        gameRitAllowed,
        isTourney,
        gameId
      } = details

      if (isTourney) {
        gameNameRef.current.setNativeProps({ text: `${gameName}` })
        gameInfoRef.current.setNativeProps({ dislay: 'flex', text: `Blinds: ${convertNumberToCommasKLC(gameSmallBlind)}/${convertNumberToCommasKLC(gameBigBlind)} ${anteAmount > 0 ? ` (${anteAmount})` : ''}` })
      } else {
        gameInfoRef.current.setNativeProps({ display: 'none' })
        gameNameRef.current.setNativeProps({ text: `${translate(`gameVariants.variant-${gameId}`)} - ${convertNumberToCommasKLC(gameSmallBlind)}/${convertNumberToCommasKLC(gameBigBlind)}${gameRitAllowed ? ' (RIT)' : ''}` })
      }
    }).current

    useImperativeHandle(ref, () => ({ setDetails }))

    return (
      <View style={styles.Container}>
        <TextInput
          ref={gameNameRef}
          editable={false}
          underlineColorAndroid={colors.palette.transparent}
          style={styles.TableName}
        />
        <TextInput
          ref={gameInfoRef}
          editable={false}
          underlineColorAndroid={colors.palette.transparent}
          style={styles.TableName}
        />
      </View>
    )
  }
  ))
