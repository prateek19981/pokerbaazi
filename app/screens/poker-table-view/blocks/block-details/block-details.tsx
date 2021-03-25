import React, { forwardRef, useImperativeHandle, useRef, Ref, memo } from 'react'
import { View, TextInput } from 'react-native'
import { convertNumberToCommasKLC } from '@utils'
import { translate } from '../../../../i18n'
import { colors } from '@theme'
import { BlockDetailsProps, BlockDetailsRef } from './block-details.props'
import { styles } from './block-details.style'

export const BlockDetails: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockDetailsProps, ref: Ref<BlockDetailsRef>) => {

    const gameNameRef = useRef<TextInput>(null)
    const gameInfoRef = useRef<TextInput>(null)
    const details = useRef({
      gameName: '',
      gameSmallBlind: 0,
      gameBigBlind: 0,
      anteAmount: 0,
      gameRitAllowed: false,
      isTourney: false,
      gameId: 1
    })

    const setData = useRef((data) => {
      details.current = { ...details.current, ...data }
      const {
        gameName,
        gameSmallBlind,
        gameBigBlind,
        anteAmount,
        gameRitAllowed,
        isTourney,
        gameId
      } = details.current

      if (isTourney) {
        gameNameRef.current.setNativeProps({ text: `${gameName}` })
        gameInfoRef.current.setNativeProps({ dislay: 'flex', text: `Blinds: ${convertNumberToCommasKLC(gameSmallBlind)}/${convertNumberToCommasKLC(gameBigBlind)} ${anteAmount > 0 ? ` (${anteAmount})` : ''}` })
      } else {
        gameInfoRef.current.setNativeProps({ display: 'none' })
        gameNameRef.current.setNativeProps({ text: `${translate(`gameVariants.variant-${gameId}`)} - ${convertNumberToCommasKLC(gameSmallBlind)}/${convertNumberToCommasKLC(gameBigBlind)}${gameRitAllowed ? ' (RIT)' : ''}` })
      }
    }).current

    useImperativeHandle(ref, () => ({ setData }))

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
