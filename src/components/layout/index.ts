/**
 * Layout Components - Barrel Export
 * Per Constitution Principle V: Component Reusability
 *
 * @example
 * import { Container, Navbar, NavbarBrand, Sidebar, SidebarItem } from '@/components/layout'
 */

// Container
export { Container } from './Container'
export type { ContainerProps, ContainerSize, ContainerPadding } from './Container'

// Navbar
export { Navbar, NavbarBrand, NavbarNav, NavbarLink, NavbarActions } from './Navbar'
export type {
  NavbarProps,
  NavbarBrandProps,
  NavbarNavProps,
  NavbarLinkProps,
  NavbarActionsProps,
} from './Navbar'

// Sidebar
export { Sidebar, SidebarSection, SidebarItem, SidebarDivider, useSidebarContext } from './Sidebar'
export type { SidebarProps, SidebarSectionProps, SidebarItemProps } from './Sidebar'

// PageBackground (Feature: 003-page-backgrounds)
export { PageBackground } from './PageBackground'
export type { PageBackgroundProps } from './PageBackground'
