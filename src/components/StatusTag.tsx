import { Chip, type ChipTone } from './Chip.js';

export type Status =
  | 'skipped' | 'idle' | 'waiting' | 'running' | 'awaiting_approval'
  | 'done' | 'failed' | 'cancelled' | 'needs_attention' | 'waiting_input';

export const STATUS_TONE: Record<Status, ChipTone> = {
  skipped: 'muted', idle: 'muted', waiting: 'muted', cancelled: 'muted',
  running: 'accent', done: 'accent',
  awaiting_approval: 'amber', waiting_input: 'blue',
  failed: 'red', needs_attention: 'red',
};

type StatusTagProps = {
  status: Status;
};

/** A run or step status. */
export const StatusTag = ({ status }: StatusTagProps) => <Chip tone={STATUS_TONE[status]}>{status.replaceAll('_', ' ')}</Chip>;
