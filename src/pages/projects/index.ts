import type { ProjectPageRecord } from '../../types';
import Cipher, { metadata as cipher } from './Cipher';
import QuantumMindResearch, { metadata as quantumMindResearch } from './QuantumMindResearch';
import ShadowProxy, { metadata as shadowProxy } from './ShadowProxy';
import SimpleBroadcast, { metadata as simpleBroadcast } from './SimpleBroadcast';

export const projectPages: ProjectPageRecord[] = [
  { meta: shadowProxy, Component: ShadowProxy },
  { meta: cipher, Component: Cipher },
  { meta: quantumMindResearch, Component: QuantumMindResearch },
  { meta: simpleBroadcast, Component: SimpleBroadcast }
];
