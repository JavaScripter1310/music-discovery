import type { ComponentProps } from 'react'
import clsx from 'clsx'

type ButtonProps = ComponentProps<'button'>

export function Button({ type = 'button', className, ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={clsx(
        'inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-app transition-colors duration-200 hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none',
        className,
      )}
      {...props}
    />
  )
}
