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
    <View style={styles.header}>
      {
        headerLeft || (
          <View style={styles.headerLeft}>
            { isElement(title) ? title : (<Text style={styles.title}>{title}</Text>)}
            { isElement(subTitle) ? subTitle : (<Text style={styles.subTitle}>{subTitle}</Text>)}
          </View>
        )}
      {
        headerRight && (
          <View style={styles.headerRight}>
            {headerRight}
          </View>
        )}
    </View>
  )
}
export const BoxBody = ({ header, children }: BoxProps) => {
  return (
    <View style={[
      styles.body, header !== null && styles.hr
    ]}>
      { children }
    </View>
  )
}

export const Box = (props: BoxProps) => {
  return (
    <View style={styles.container}>
      {/* eslint-disable-next-line no-mixed-operators */}
      { props.header && isElement(props.header) || props.header !== null && (<BoxHeader {...props} />) }
      { props.children && (<BoxBody {...props}/>) }
    </View>
  )
}
