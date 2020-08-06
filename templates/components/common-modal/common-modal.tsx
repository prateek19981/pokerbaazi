import React, { FunctionComponent as Component, memo } from 'react'
import { observer } from 'mobx-react-lite'
import { Text, TouchableOpacity, View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'
// import { useStores } from "../models"
import { commonModalStyles as styles } from './common-modal.styles'
// import * as index from 'index'
import Modal from 'react-native-modal'

interface CommonModalProps {
  showButtons?: []
  visible?: boolean
  toggleModal?: () => void
}

export const CommonModal: Component<CommonModalProps> = memo(
  observer(function CommonModal({
    showButtons = ['Okay', 'Cancel', 'Done'],
    ...props
  }) {
    // Pull in one of our MST stores
    // const { someStore, anotherStore } = useStores()
    // OR
    // const rootStore = useStores()
    // Pull in navigation via hook

    // const { showButtons } = props

    const navigation = useNavigation()
    const buttons = ['Okay', 'Cancel', 'Done']
    return (
      <Modal
        backdropColor={'#00000099'}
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
        style={styles.Modal}
      >
        {/*<View style={styles.Wrapper}>*/}
        <View style={styles.PopupContainer}>
          <Text style={styles.HeaderText}>PopupHeader</Text>
          <Text style={styles.ContentText}>
            This is the body of the popup alert. This can stretch to 2 lines. Let’s make sure the
            content doesn’t go above 3 lines maximum. Adding some extra text to accommodate 4 lines
            in this content.
          </Text>
          <View
            style={{
              flexDirection: 'row',
              bottom: 24,
              height: 40,
              position: 'absolute',
              width: '90%',
              marginHorizontal: '5%',
              justifyContent: 'center',
            }}
          >
            {buttons
              .filter(button => showButtons.includes(button))
              .map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.OkButtonContainer}
                  // onPress={() => navigation.goBack()}
                >
                  <Text style={styles.ButtonText}>{item}</Text>
                </TouchableOpacity>
              ))}

            {/*<TouchableOpacity style={styles.OkButtonContainer} onPress={() => navigation.goBack()}>*/}
            {/*  <Text style={styles.ButtonText}>Cancel</Text>*/}
            {/*</TouchableOpacity>*/}
            {/*<TouchableOpacity style={styles.OkButtonContainer} onPress={() => navigation.goBack()}>*/}
            {/*  <Text style={styles.ButtonText}>Done</Text>*/}
            {/*</TouchableOpacity>*/}
          </View>
        </View>
        {/*</View>*/}
      </Modal>
    )
  }),
)
