import * as React from "react"
import Svg, { SvgProps, G, Path, Defs, ClipPath } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Path
        fill="#027D4E"
        d="M10 20c5.523 0 10-4.477 10-10S15.523 0 10 0 0 4.477 0 10s4.477 10 10 10Z"
      />
      <Path
        fill="#fff"
        fillRule="evenodd"
        d="m7.498 14.153-3.034-3.147a1.052 1.052 0 0 1 .053-1.515 1.135 1.135 0 0 1 1.563.05l2.341 2.429 3.706-3.355a1.1 1.1 0 0 1 .104-.083l1.742-1.578a1.135 1.135 0 0 1 1.564.052c.415.43.392 1.112-.053 1.515l-5.322 4.818-.006-.006L8.316 15l-.818-.847Z"
        clipRule="evenodd"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h20v20H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default SvgComponent
