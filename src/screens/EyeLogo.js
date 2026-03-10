import React from "react";
import Svg, { Circle, Path } from "react-native-svg";

export default function EyeLogo({ part }) {
  if (part === "outline") {
    return (
      <Svg width={220} height={280} viewBox="0 0 220 280">
        <Path
          d="M110 12 C148 48 175 96 182 145 C189 194 170 237 110 268 C50 237 31 194 38 145 C45 96 72 48 110 12 Z"
          fill="#0a0a0a"
        />
        <Path
          d="M110 60 C138 87 157 122 161 153 C165 184 151 212 110 235 C69 212 55 184 59 153 C63 122 82 87 110 60 Z"
          fill="#f2f2f2"
        />
        <Path d="M18 104 L62 123 L56 133 Z" fill="#0a0a0a" />
        <Path d="M160 177 L204 199 L161 171 Z" fill="#0a0a0a" />
      </Svg>
    );
  }

  return (
    <Svg width={132} height={132} viewBox="0 0 132 132">
      <Circle cx="66" cy="66" r="40" fill="none" stroke="#0a0a0a" strokeWidth="14" />
      <Circle cx="66" cy="66" r="12" fill="#0a0a0a" />
    </Svg>
  );
}
