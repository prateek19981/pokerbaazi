import React, { FunctionComponent as Component, useEffect, useState, memo } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'

import { styles } from './table-modal-rebuy.styles'
import { TableModalRebuyProps } from './table-modal-rebuy.props'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
// import { Color } from '../../../app/utils/colors'
import Modal from 'react-native-modal'
import { colors } from '../../../app/theme'

/**
 * This is a React functional component, ready to
 *
 * Component description here for TypeScript tips.
 */
export const TableModalRebuy: Component<TableModalRebuyProps> = memo(
  ({ routeKey, ...props }) => {
    const [progressPercents, setProgressPercents] = useState(0)

    useEffect(() => {
      let timeout
      if (progressPercents / 5 < 20) {
        timeout = setTimeout(function() {
          setProgressPercents(prevState => prevState + 5)
        }, 1000)
      }

      return () => {
        clearTimeout(timeout)
      }
    }, [progressPercents])

    // routeKey = props.route.params.routeKey

    return (
      <Modal
        backdropColor={colors.palette.black90}
        useNativeDriver={false}
        isVisible={props.visible}
        onBackdropPress={() => {
          props.toggleModal()
        }}
        onSwipeComplete={() => {
          props.toggleModal()
        }}
        backdropOpacity={1}
        backdropTransitionOutTiming={0}
        swipeDirection={['down']}
        // swipeThreshold={100}
        scrollOffset={10}
        propagateSwipe={true}
        hideModalContentWhileAnimating={true}
        style={styles.Modal}
      >
        {/* <View style={styles.Modal}> */}
        <View style={styles.Wrapper}>
          <View style={styles.Header}>
            <View style={styles.Nodge} />
            <Text style={styles.Title}>Re-buy</Text>
          </View>
          <View style={styles.Container}>
            <View style={styles.BalanceContainer}>
              <View style={{ flexDirection: 'row' }}>
                <Text style={styles.Balance}>Balance : </Text>
                <Text style={[styles.Balance, { fontSize: 17, paddingLeft: 5 }]}>24.52K</Text>
              </View>
              <View>
                <AnimatedCircularProgress
                  rotation={0}
                  size={40}
                  width={2}
                  fill={progressPercents}
                  tintColor={colors.palette.blue06}
                  backgroundColor={colors.palette.black1a}
                  children={() => <Text style={styles.ProgressNumber}>{progressPercents / 5}</Text>}
                />
              </View>
            </View>
            {routeKey === 'Re-buy' ? (
              <View style={styles.TopUpContainer}>
                <Text style={styles.TopUpTitleText}>Re-buy Cost:</Text>
                <Text style={[styles.TopUpText, { marginLeft: 20 }]}>2,500 (10K Chips)</Text>
              </View>
            ) : (
              <View>
                <View style={styles.TopUpDoubleContainer}>
                  <Text style={styles.TopUpTitleText}> Re-buy Cost:</Text>
                  <Text style={[styles.TopUpText, { marginLeft: 20 }]}>2,500 (10K Chips)</Text>
                </View>
                <View style={[styles.TopUpDoubleContainer, { marginTop: 12 }]}>
                  <Text style={styles.TopUpTitleText}>Double Re-buy Cost:</Text>
                  <Text style={[styles.TopUpText, { marginLeft: 20 }]}>5,000 (20K Chips)</Text>
                </View>
              </View>
            )}

            {routeKey === 'Re-buy' ? (
              <View style={styles.TopUpButtonContainer}>
                <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={() => {}}>
                  <Text style={styles.TopUpButtonText}>Rebuy</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.TopUpDoubleButtonContainer}>
                <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={() => {}}>
                  <Text style={styles.TopUpButtonText}>Rebuy</Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.3} style={styles.TopUpButton} onPress={() => {}}>
                  <Text style={styles.TopUpButtonText}>Double Rebuy</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
          {/* </View> */}
        </View>
      </Modal>
    )
  },
)
