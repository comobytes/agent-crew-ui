import { useMemo } from 'react';
import { CheckOutlined, CloseOutlined } from '@ant-design/icons';
import { App } from 'antd';
import { COLOR } from '../theme/tokens.js';

/** Bottom right, gone after 4s (hovering pauses it). Needs AntD's `App` above: `UIProvider` and Agent Crew have one. */
export const useToast = () => {
  const { notification } = App.useApp();
  return useMemo(() => {
    const show = (message: string, ok: boolean) => notification.open({
      title: message,
      icon: ok ? <CheckOutlined aria-label="Success" /> : <CloseOutlined aria-label="Error" />,
      placement: 'bottomRight',
      duration: 4,
      pauseOnHover: true,
      role: ok ? 'status' : 'alert',
      styles: { root: { border: `1px solid ${ok ? COLOR.tintAccentLine : COLOR.bad}`, color: ok ? COLOR.primary : COLOR.bad } },
    });
    return { success: (message: string) => show(message, true), error: (message: string) => show(message, false) };
  }, [notification]);
};
