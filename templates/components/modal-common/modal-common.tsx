import React, { FunctionComponent as Component, memo } from "react";
import { observer } from "mobx-react-lite";
import { Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { useNavigation } from "@react-navigation/native";
// import { useStores } from "../models"
import { modalCommonStyles as styles } from "./modal-common.styles";
import Modal from "react-native-modal";
import { colors } from "../../../app/theme";

interface ModalCommonProps {
  showButtons?: []
  visible?: boolean
  toggleModal?: () => void
}

export const ModalCommon: Component<ModalCommonProps> = memo(({showButtons = ["Okay", "Cancel", "Done"],...props}) => {
    // Pull in one of our MST stores
    // const { someStore, anotherStore } = useStores()
    // OR
    // const rootStore = useStores()
    // Pull in navigation via hook

    // const { showButtons } = props

    const navigation = useNavigation();
    const buttons = ["Okay", "Cancel", "Done"];
    return (
      <Modal
        backdropColor={colors.palette.black_90}
        useNativeDriver={false}
        isVisible={props.visible}
        backdropOpacity={1}
        backdropTransitionOutTiming={0}
        swipeDirection={["down"]}
        // swipeThreshold={100}
        scrollOffset={10}
        propagateSwipe={true}
        hideModalContentWhileAnimating={true}
        onSwipeComplete={() => {
          props.toggleModal();
        }}
        onBackdropPress={() => {
          props.toggleModal();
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
            style={styles.Container}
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
          </View>
        </View>
        {/*</View>*/}
      </Modal>
    );
  })
