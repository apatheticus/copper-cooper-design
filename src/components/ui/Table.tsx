/**
 * Table - Data table component with sorting and variants
 * Per Constitution Principle I: Design System Fidelity
 * Per Constitution Principle III: Accessibility First
 *
 * @example
 * <Table striped>
 *   <TableHeader>
 *     <TableRow>
 *       <TableHead sortable onSort={handleSort}>Name</TableHead>
 *       <TableHead>Email</TableHead>
 *     </TableRow>
 *   </TableHeader>
 *   <TableBody>
 *     <TableRow>
 *       <TableCell>John Doe</TableCell>
 *       <TableCell>john@example.com</TableCell>
 *     </TableRow>
 *   </TableBody>
 * </Table>
 */

import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import { createContext, useContext } from 'react'

import { cn } from '@/lib/utils'

import type { JSX, ReactNode, ThHTMLAttributes, TdHTMLAttributes, HTMLAttributes } from 'react'

/** Sort direction */
export type SortDirection = 'asc' | 'desc' | null

// Table Context
interface TableContextValue {
  striped: boolean
  compact: boolean
}

const TableContext = createContext<TableContextValue>({ striped: false, compact: false })

// Table Root
export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  /** Striped rows */
  striped?: boolean
  /** Compact padding */
  compact?: boolean
  /** Additional CSS classes */
  className?: string
  /** Table content */
  children: ReactNode
}

export function Table({
  striped = false,
  compact = false,
  className,
  children,
  ...props
}: TableProps): JSX.Element {
  return (
    <TableContext.Provider value={{ striped, compact }}>
      <div className="w-full overflow-auto">
        <table
          className={cn('w-full caption-bottom text-sm', 'border-collapse', className)}
          {...props}
        >
          {children}
        </table>
      </div>
    </TableContext.Provider>
  )
}

// Table Header
export interface TableHeaderProps extends HTMLAttributes<HTMLTableSectionElement> {
  children: ReactNode
}

export function TableHeader({ className, children, ...props }: TableHeaderProps): JSX.Element {
  return (
    <thead className={cn('border-b border-border/10', className)} {...props}>
      {children}
    </thead>
  )
}

// Table Body
export interface TableBodyProps extends HTMLAttributes<HTMLTableSectionElement> {
  children: ReactNode
}

export function TableBody({ className, children, ...props }: TableBodyProps): JSX.Element {
  const { striped } = useContext(TableContext)

  return (
    <tbody
      className={cn(striped && '[&_tr:nth-child(even)]:bg-overlay/[0.03]', className)}
      {...props}
    >
      {children}
    </tbody>
  )
}

// Table Row
export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  /** Clickable row */
  interactive?: boolean
  /** Selected state */
  selected?: boolean
  children: ReactNode
}

export function TableRow({
  interactive = false,
  selected = false,
  className,
  children,
  ...props
}: TableRowProps): JSX.Element {
  return (
    <tr
      className={cn(
        'border-b border-border/10 transition-colors',
        interactive && 'cursor-pointer hover:bg-overlay/5',
        selected && 'bg-brand-copper/10',
        className
      )}
      {...props}
    >
      {children}
    </tr>
  )
}

// Table Head Cell
export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  /** Sortable column */
  sortable?: boolean
  /** Current sort direction */
  sortDirection?: SortDirection
  /** Sort handler */
  onSort?: () => void
  children: ReactNode
}

export function TableHead({
  sortable = false,
  sortDirection,
  onSort,
  className,
  children,
  ...props
}: TableHeadProps): JSX.Element {
  const { compact } = useContext(TableContext)

  const SortIcon =
    sortDirection === 'asc' ? ChevronUp : sortDirection === 'desc' ? ChevronDown : ChevronsUpDown

  return (
    <th
      className={cn(
        'text-left font-semibold text-fg-muted',
        compact ? 'px-3 py-2' : 'px-4 py-3',
        sortable && 'cursor-pointer select-none hover:text-fg',
        className
      )}
      onClick={sortable ? onSort : undefined}
      aria-sort={
        sortDirection === 'asc' ? 'ascending' : sortDirection === 'desc' ? 'descending' : undefined
      }
      {...props}
    >
      <div className="flex items-center gap-1">
        {children}
        {sortable && (
          <SortIcon
            className={cn('h-4 w-4', sortDirection ? 'text-brand-copper' : 'text-fg-subtle')}
          />
        )}
      </div>
    </th>
  )
}

// Table Cell
export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  children?: ReactNode
}

export function TableCell({ className, children, ...props }: TableCellProps): JSX.Element {
  const { compact } = useContext(TableContext)

  return (
    <td className={cn('text-fg/80', compact ? 'px-3 py-2' : 'px-4 py-3', className)} {...props}>
      {children}
    </td>
  )
}

// Table Footer
export interface TableFooterProps extends HTMLAttributes<HTMLTableSectionElement> {
  children: ReactNode
}

export function TableFooter({ className, children, ...props }: TableFooterProps): JSX.Element {
  return (
    <tfoot
      className={cn('border-t border-border/10 bg-overlay/[0.03] font-medium', className)}
      {...props}
    >
      {children}
    </tfoot>
  )
}

// Table Caption
export interface TableCaptionProps extends HTMLAttributes<HTMLTableCaptionElement> {
  children: ReactNode
}

export function TableCaption({ className, children, ...props }: TableCaptionProps): JSX.Element {
  return (
    <caption className={cn('mt-4 text-sm text-fg-muted', className)} {...props}>
      {children}
    </caption>
  )
}
