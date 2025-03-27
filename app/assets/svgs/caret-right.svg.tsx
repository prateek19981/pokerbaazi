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
        fill="#999"
        d="M2 0v6.5a2 2 0 0 0 2 2h4.543l-1.25 1.25.707.707L10.457 8 8 5.543l-.707.707 1.25 1.25H4a1 1 0 0 1-1-1V0H2Z"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M12 0H0v12h12z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default SvgComponent
