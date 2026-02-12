import cn from 'classnames'
import { Link } from 'react-router-dom'
import css from './index.module.scss'
import { Button as AntButton } from "antd";

type ButtonColor = 'red' | 'green'
export type ButtonProps = {
  children: React.ReactNode
  loading?: boolean
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
}
export const Button = ({
  children,
  loading = false,
  type = 'submit',
  disabled,
  onClick,
}: ButtonProps) => {
  return (
    <AntButton
      className={cn({
        [css.button]: true,
        [css.disabled]: disabled || loading,
        [css.loading]: loading,
      })}
      type="primary"
      htmlType={type}
      disabled={disabled || loading}
      onClick={onClick}
    >
      <span className={css.text}>{children}</span>
    </AntButton>
  );
}

export const LinkButton = ({
  children,
  to,
  color = 'green',
}: {
  children: React.ReactNode
  to: string
  color?: ButtonColor
}) => {
  return (
    <Link className={cn({ [css.button]: true, [css[`color-${color}`]]: true })} to={to}>
      {children}
    </Link>
  )
}

export const Buttons = ({ children }: { children: React.ReactNode }) => {
  return <div className={css.buttons}>{children}</div>
}
