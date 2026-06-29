import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Button({ children, className, ...props }) {
  return (
    <button
      className={cn(
        'inline-block rounded-lg bg-zinc-900 py-2 px-4 text-white hover:bg-zinc-700',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function IconButton({ children, className, ...props }) {
  return (
    <button
      className={cn(
        'inline-block rounded-lg p-2 text-zinc-100 hover:bg-zinc-700',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        'block rounded-lg border border-zinc-200 p-2 text-zinc-600',
        className
      )}
      {...props}
    />
  );
}

export function Select({ className, ...props }) {
  return (
    <select
      className={cn(
        'block rounded-lg border border-zinc-200 p-2 text-zinc-600',
        className
      )}
      {...props}
    >
      {props.children}
    </select>
  );
}

export function Table({ className, ...props }: React.TableHTMLAttributes<HTMLTableElement>) {
  return <table className={['w-full border-collapse text-sm', className].filter(Boolean).join(' ')} {...props} />
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center">
      <h3 className="text-base font-bold text-zinc-950">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
