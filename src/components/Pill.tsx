import type { ReactNode } from 'react';
import { Chip, type ChipTone } from './Chip.js';

export type PillTone = 'default' | 'ok' | 'warn' | 'bad' | 'run';
const TONE: Record<PillTone, ChipTone> = { default: 'muted', ok: 'accent', warn: 'amber', bad: 'red', run: 'accent' };

type PillProps = {
  tone?: PillTone;
  title?: string;
  children: ReactNode;
};

/** Small status chip. The label carries the meaning; colour only supports it. */
export const Pill = ({ tone = 'default', title, children }: PillProps) => (
  <Chip
    tone={TONE[tone]}
    title={title}
  >{children}</Chip>
);
