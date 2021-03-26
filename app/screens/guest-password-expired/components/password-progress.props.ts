import React from 'react'

export interface PasswordProgressProps {
  text: string
  qualifiedConditions?: (value: number) => void
}
