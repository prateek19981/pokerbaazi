import React, { memo } from "react"
import { CustomImage } from "@components"
import { View } from "react-native"
import { styles } from "./message-icon.styles"

export const MessageIcon = memo((props: { iconUrl: string}) => {
  const { iconUrl = '' } = props
  if (!iconUrl) return null
  return (
    <View style={styles.IconContainer}>
      <CustomImage source={{ uri: iconUrl }} style={styles.IconImage} contentFit={'cover'} />
    </View>
  )
})
