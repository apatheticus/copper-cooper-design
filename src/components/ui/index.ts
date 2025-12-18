/**
 * UI Components - Barrel Export
 * Per Constitution Principle V: Component Reusability
 *
 * @example
 * import { Button, Card, Badge, Input, Modal, Toast } from '@/components/ui'
 */

// Core UI Components
export { Badge } from './Badge'
export { ThemeToggle } from './ThemeToggle'
export type { ThemeToggleProps } from './ThemeToggle'
export type { BadgeProps, BadgeVariant, BadgeColor } from './Badge'

export { Button } from './Button'

export { Card, CardHeader, CardBody, CardFooter } from './Card'
export type { CardInteractiveProps } from './Card'

export { Alert } from './Alert'
export type { AlertProps, AlertVariant } from './Alert'

// Form Components
export { Input } from './Input'
export type { InputProps } from './Input'

export { Select } from './Select'
export type { SelectProps } from './Select'

export { Textarea } from './Textarea'
export type { TextareaProps, ResizeOption } from './Textarea'

export { Checkbox } from './Checkbox'
export type { CheckboxProps } from './Checkbox'

export { Radio, RadioGroup } from './Radio'
export type { RadioProps, RadioGroupProps } from './Radio'

export { Toggle } from './Toggle'
export type { ToggleProps } from './Toggle'

// Interactive Components
export { Avatar, AvatarGroup } from './Avatar'
export type { AvatarProps, AvatarGroupProps, AvatarStatus } from './Avatar'

export { Tooltip } from './Tooltip'
export type { TooltipProps, TooltipPosition } from './Tooltip'

export { Progress } from './Progress'
export type { ProgressProps, ProgressVariant } from './Progress'

export { Spinner } from './Spinner'
export type { SpinnerProps, SpinnerColor } from './Spinner'

export { Skeleton, SkeletonText } from './Skeleton'
export type { SkeletonProps, SkeletonTextProps, SkeletonVariant } from './Skeleton'

// Complex Components
export { Modal, ModalHeader, ModalBody, ModalFooter } from './Modal'
export type { ModalHeaderProps, ModalFooterProps } from './Modal'

export { Toast, ToastContainer } from './Toast'
export type { ToastProps, ToastContainerProps, ToastPosition, ToastVariant } from './Toast'

export { Tabs, TabList, Tab, TabPanel } from './Tabs'
export type { TabsProps, TabListProps, TabProps, TabPanelProps } from './Tabs'

export {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  DropdownSeparator,
} from './Dropdown'
export type {
  DropdownProps,
  DropdownTriggerProps,
  DropdownMenuProps,
  DropdownItemProps,
} from './Dropdown'

export {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableFooter,
  TableCaption,
} from './Table'
export type {
  TableProps,
  TableHeaderProps,
  TableBodyProps,
  TableRowProps,
  TableHeadProps,
  TableCellProps,
  TableFooterProps,
  TableCaptionProps,
  SortDirection,
} from './Table'

// Data Display Components
export { StatCard } from './StatCard'
export type { StatCardProps, StatCardTrend } from './StatCard'

// Re-export common types from @/types
export type {
  ButtonProps,
  ButtonVariant,
  CardProps,
  CardHeaderProps,
  CardBodyProps,
  CardFooterProps,
  CardVariant,
  ModalProps,
  ModalSize,
  ComponentSize,
} from '@/types'
