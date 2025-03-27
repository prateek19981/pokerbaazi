import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={28}
    height={28}
    fill="none"
    {...props}
  >
    <Path fill="#ED232A" d="M0 0h28v28H0V0Z" />
    <Path fill="#fff" d="M4.901 4.9h18.202v18.202H4.901V4.9Z" />
    <Path fill="#fff" d="M12.6 0h2.8v28h-2.8V0Z" />
    <Path fill="#fff" d="M0 12.602h28v2.8H0v-2.8Z" />
    <Path fill="#004C8F" d="M9.803 9.802h8.4v8.4h-8.4v-8.4Z" />
  </Svg>
)
export default SvgComponent
