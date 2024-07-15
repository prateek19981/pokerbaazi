import React, { memo } from "react"
import { View } from "react-native"
import { CustomImage } from "@components"
import { styles } from "./message-media-simple.styles"
import { MessageMediaSimpleProps } from "../../app-inbox.props"

export const MessageMediaSimple = memo((props: MessageMediaSimpleProps) => {

  if (props.mediaUrl) {
    return (
      <View style={styles.SingleMediaContainer}>
        <CustomImage source={{ uri: props.mediaUrl }} style={styles.CardImage} contentFit={'cover'} />
      </View>
    )
  }
  return null
})
