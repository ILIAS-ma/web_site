import React from 'react';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore - wrapper around JSX implementation
import LiquidEtherImpl from './LiquidEther.jsx';

export type LiquidEtherProps = Record<string, unknown>;

export default function LiquidEther(props: LiquidEtherProps) {
  return <LiquidEtherImpl {...props} />;
}

