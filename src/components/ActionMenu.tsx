import { useRef, type ReactNode } from 'react';
import { MoreOutlined } from '@ant-design/icons';
import { Dropdown } from 'antd';
import { IconButton } from './IconButton.js';

export type MenuAction =
  | { key: string; label: ReactNode; onSelect: () => void; danger?: boolean; disabled?: boolean }
  | { type: 'divider' };

type ActionMenuProps = {
  /** Accessible name of the ⋮ button, e.g. "Actions for agent-crew". */
  label: string;
  actions: MenuAction[];
  /** Replaces the ⋮ button. It must be focusable and named. */
  children?: ReactNode;
};

/** The ⋮ menu on cards. Opens with Enter, Space or the arrow keys; Escape closes it. */
export const ActionMenu = ({ label, actions, children }: ActionMenuProps) => {
  const opener = useRef<HTMLElement | null>(null);
  // AntD leaves focus on <body> when the menu closes, which loses a keyboard user's place.
  const keepPlace = (open: boolean) => {
    if (open) { opener.current = document.activeElement as HTMLElement | null; return; }
    requestAnimationFrame(() => {
      const now = document.activeElement;
      // Anywhere else means the user, or the action (a dialog), has already moved on.
      if (!now || now === document.body || now.closest('.ant-dropdown')) opener.current?.focus();
    });
  };
  return (
    <Dropdown
      trigger={['click']}
      autoFocus
      onOpenChange={keepPlace}
      menu={{
        items: actions.map((a, i) => ('key' in a
          ? { key: a.key, label: a.label, danger: a.danger, disabled: a.disabled, onClick: a.onSelect }
          : { key: `divider-${i}`, type: 'divider' as const })),
      }}
    >
      {children ?? (
        <IconButton
          label={label}
          icon={<MoreOutlined />}
        />
      )}
    </Dropdown>
  );
};
