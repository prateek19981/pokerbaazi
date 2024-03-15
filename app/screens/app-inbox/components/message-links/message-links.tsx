import React, { memo } from "react"
import { View } from "react-native"
import { CustomFastText, CustomTouchableOpacity, CustomView } from "@components"
import { styles } from "./message-links.styles"
import { REDIRECTION_TYPE, deeplinkNavigate } from "@utils"
import { useNavigation } from "@react-navigation/core"
import { useStores } from "@models"
import { MessageLinkProps } from "../../app-inbox.props"

export const MessageLinks = memo((props: MessageLinkProps) => {
  const { hasLink, links } = props
  const navigation = useNavigation()
  const store = useStores()
  if (!hasLink || !links || links.length === 0) { return null }
  return (
    <View style={styles.LinksGroupContainer}>
      {links.map((item, index) => {
        const onLinkPress = () => {
          if (!item.deeplink) { return }

          const navigationItem = {
            redirectionType: REDIRECTION_TYPE.DEEPLINK,
            redirectionParams: {
              redirectionUrl: item.deeplink
            }
          }
          deeplinkNavigate(navigation, navigationItem, store)
        }
        return (
          <View key={item.linkText + props.id} style={styles.LinkContainer}>
            <CustomTouchableOpacity style={styles.LinkButtonContainer} onPress={onLinkPress}>
              <CustomFastText style={styles.LinkText}>{item.linkText}</CustomFastText>
            </CustomTouchableOpacity>
            {index !== links.length - 1
              ? <CustomView style={styles.VerticalSeprator} />
              : <></>}
          </View>
        )
      })}
    </View>
  )
})
