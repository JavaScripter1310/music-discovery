import { Link } from 'react-router'
import { ArrowLeft, Disc3 } from 'lucide-react'

export function NotFoundPage() {
  return (
    <section className="relative isolate flex min-h-[70dvh] flex-col items-center justify-center px-6 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 size-72 rounded-full bg-accent/15 blur-[100px]"
      />

      <div className="flex items-center justify-center gap-2 text-8xl font-black tracking-tighter text-primary sm:text-9xl">
        <span aria-hidden="true">4</span>

        <Disc3
          aria-hidden="true"
          strokeWidth={1.2}
          className="size-20 text-accent motion-safe:animate-[spin_12s_linear_infinite] sm:size-28"
        />

        <span aria-hidden="true">4</span>
      </div>

      <h1 className="mt-8 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
        Кажется, мы сбились с ритма
      </h1>

      <p className="mt-3 max-w-sm text-sm leading-relaxed text-secondary">
        Эта страница потерялась среди миллионов треков. Вернёмся к музыке?
      </p>

      <Link
        to="/"
        className="min-h-11 mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-app transition-colors duration-200 motion-reduce:transition-none duration-200 hover:bg-accent-soft"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        На главную
      </Link>

      <span className="mt-8 text-[10px] uppercase tracking-[0.25em] text-secondary">
        Ошибка 404 · Страница не найдена
      </span>
    </section>
  )
}
