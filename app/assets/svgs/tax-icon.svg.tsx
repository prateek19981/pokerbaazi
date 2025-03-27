import * as React from "react"
import Svg, { SvgProps, G, Mask, Path, Defs, ClipPath } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
    fill="none"
    {...props}
  >
    <G clipPath="url(#a)">
      <Mask
        id="b"
        width={21}
        height={21}
        x={-1}
        y={-1}
        maskUnits="userSpaceOnUse"
        style={{
          maskType: "luminance",
        }}
      >
        <Path fill="#fff" d="M-.002 0h20v20h-20V0Z" />
      </Mask>
      <G
        stroke="#041B67"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={0.586}
        mask="url(#b)"
      >
        <Path d="M19.704 8.08a2.36 2.36 0 0 0-2.361-2.361h-1.924a.977.977 0 0 1-.976-.977V2.82a2.36 2.36 0 0 0-2.361-2.36h-.38" />
        <Path
          strokeLinecap="round"
          d="M4.75 11.326V1.435c0-.54.437-.977.976-.977H12.7c1.115 0 2.184.443 2.973 1.231l2.798 2.799a4.205 4.205 0 0 1 1.231 2.972v10.264c0 .54-.437.976-.976.976H6.897M9.304 8.779h7.898M17.192 10.608h-1.153M14.87 10.608H7.258M7.258 12.438h9.937M17.197 14.268H8.355M14.283 16.097H8.46"
        />
        <Path
          strokeLinecap="round"
          d="M1.936 12.132a4.116 4.116 0 1 1-.826.827"
        />
        <Path
          strokeLinecap="round"
          d="m2.328 15.87 1.718 1.718 2.023-4.009M8.156 5.252l.935-2.455a.056.056 0 0 1 .104 0l.927 2.455M8.445 4.64h1.387M11.072 2.762l1.752 2.49M12.7 2.762l-1.755 2.49M6.43 2.762h1.374M7.113 2.842v2.41"
        />
      </G>
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h20v20H0z" />
      </ClipPath>
    </Defs>
  </Svg>
)
export default SvgComponent
