import cn from 'classnames'
import css from './index.module.scss'
import { Alert as AntAlert } from "antd";

export type AlertProps = { color: 'red' | 'green' | 'brown'; hidden?: boolean; children: React.ReactNode }
export const Alert = ({ color, hidden, children }: AlertProps) => {
  if (hidden) {
    return null
  }
  const alertType = color === 'green' ? "success" : (color === 'red' ? 'error' : 'warning')
  return (
    <AntAlert showIcon={true} type={alertType} className={cn({ [css.alert]: true })} title={children} />
  );
}
