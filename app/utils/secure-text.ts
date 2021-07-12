export const secureMail = (mail: string, hintLength = 2) => {
  if (mail.includes('@')) {
    const [address, domain] = mail.split('@')
    if (address && domain) {
      const secureText = address.substr(0, hintLength) + 'X'.repeat(address.length - hintLength)
      return `${secureText}@${domain}`
    }
    return mail
  }
  return mail
}

export const secureMobileNo = (mobile: any, frontHintLength = 2, endHintLength = 2) => {
  mobile = String(mobile)
  if (mobile.length > frontHintLength + endHintLength) {
    return mobile.substr(0, frontHintLength) + 'X'.repeat(mobile.length - (frontHintLength + endHintLength)) + mobile.substr(-1 * endHintLength)
  }
  return mobile
}
