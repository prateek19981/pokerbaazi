import * as React from "react"
import Svg, { SvgProps, G, Path, Defs, ClipPath } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={12}
    height={12}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        fill="#041B67"
        fillRule="evenodd"
        d="M8.625.752a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Zm-1.838.75a1.875 1.875 0 0 1 3.676 0H12v.75h-1.537a1.875 1.875 0 0 1-3.675 0H0v-.75h6.787Zm-3.412 3a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Zm-1.837.75a1.875 1.875 0 0 1 3.675 0H12v.75H5.213a1.875 1.875 0 0 1-3.675 0H0v-.75h1.538Zm7.087 3a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Zm-1.838.75a1.875 1.875 0 0 1 3.676 0H12v.75h-1.537a1.875 1.875 0 0 1-3.675 0H0v-.75h6.787Z"
        clipRule="evenodd"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h12v12H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default SvgComponent
