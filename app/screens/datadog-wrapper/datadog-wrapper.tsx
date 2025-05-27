import React, { ReactNode } from 'react'
import { DatadogProvider } from '@datadog/mobile-react-native'
import { Datadog } from '@services'

export const DatadogWrapper = ({ children }: { children: ReactNode }) => {
  const config = Datadog.getConfig()

  return <DatadogProvider configuration={config}>{children}</DatadogProvider>
}