import type { ComponentProps } from 'react'
import clsx from 'clsx'

type InputProps = ComponentProps<'input'>

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={clsx(
        'h-12 w-full rounded-xl border border-border bg-surface px-4 text-base text-primary placeholder:text-secondary disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}
