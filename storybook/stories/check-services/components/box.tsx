import React, { ReactNode } from 'react'
import { View, Text, ViewStyle } from 'react-native'
import styles from './box.styles'

export interface BoxProps {
  style?: ViewStyle | ViewStyle[]
  header?: ReactNode
  headerLeft?: ReactNode
  headerRight?: ReactNode
  title?: string | ReactNode
  subTitle?: string | ReactNode
  children?: ReactNode
}

const isElement = (element: any) => React.isValidElement(element)

export const BoxHeader = ({
  title,
  subTitle,
  headerLeft,
  headerRight
}: BoxProps) => {
  return (
    <View style={styles.Header}>
      {
        headerLeft || (
          <View style={styles.HeaderLeft}>
            { isElement(title) ? title : (<Text style={styles.Title}>{title}</Text>)}
            { isElement(subTitle) ? subTitle : (<Text style={styles.SubTitle}>{subTitle}</Text>)}
          </View>
        )}
      {
        headerRight && (
          <View style={styles.HeaderRight}>
            {headerRight}
          </View>
        )}
    </View>
  )
}
export const BoxBody = ({ header, children }: BoxProps) => {
  return (
    <View style={[
      styles.Body, header !== null && styles.HR
    ]}>
      { children }
    </View>
  )
}

export const Box = (props: BoxProps) => {
  return (
    <View style={styles.Container}>
      {/* eslint-disable-next-line no-mixed-operators */}
      { props.header && isElement(props.header) || props.header !== null && (<BoxHeader {...props} />) }
      { props.children && (<BoxBody {...props}/>) }
    </View>
  )
}
