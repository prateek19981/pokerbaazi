export const kycConfig = {
  ADDRESS: {
    orderIndex: 0,
    dependencyDoc: []
  },
  PAN: {
    orderIndex: 1,
    dependencyDoc: ['ADDRESS'],
  },
  BANK: {
    orderIndex: 2,
    dependencyDoc: ['PAN', 'ADDRESS']
  }
}
