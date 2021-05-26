import { ReactNode } from 'react'
import { BlurProps } from 'expo-blur'

export interface CustomBlurProps extends BlurProps {
  children?: ReactNode
}
