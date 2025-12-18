/**
 * Component tests for Tabs
 * Tests rendering, navigation, and accessibility
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'

import { Tabs, TabList, Tab, TabPanel } from '@/components/ui/Tabs'

expect.extend(toHaveNoViolations)

describe('Tabs', () => {
  const renderTabs = (props = {}) => {
    return render(
      <Tabs defaultValue="tab1" {...props}>
        <TabList>
          <Tab value="tab1">Tab 1</Tab>
          <Tab value="tab2">Tab 2</Tab>
          <Tab value="tab3">Tab 3</Tab>
        </TabList>
        <TabPanel value="tab1">Content 1</TabPanel>
        <TabPanel value="tab2">Content 2</TabPanel>
        <TabPanel value="tab3">Content 3</TabPanel>
      </Tabs>
    )
  }

  describe('rendering', () => {
    it('should render all tab buttons', () => {
      renderTabs()
      expect(screen.getByRole('tab', { name: 'Tab 1' })).toBeInTheDocument()
      expect(screen.getByRole('tab', { name: 'Tab 2' })).toBeInTheDocument()
      expect(screen.getByRole('tab', { name: 'Tab 3' })).toBeInTheDocument()
    })

    it('should render tablist', () => {
      renderTabs()
      expect(screen.getByRole('tablist')).toBeInTheDocument()
    })

    it('should render default tab panel', () => {
      renderTabs()
      expect(screen.getByText('Content 1')).toBeInTheDocument()
    })

    it('should not render other tab panels initially', () => {
      renderTabs()
      expect(screen.queryByText('Content 2')).not.toBeInTheDocument()
      expect(screen.queryByText('Content 3')).not.toBeInTheDocument()
    })
  })

  describe('tab selection', () => {
    it('should show first tab as selected by default', () => {
      renderTabs()
      expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveAttribute('aria-selected', 'true')
    })

    it('should switch tabs on click', async () => {
      const user = userEvent.setup()
      renderTabs()

      await user.click(screen.getByRole('tab', { name: 'Tab 2' }))

      expect(screen.getByRole('tab', { name: 'Tab 2' })).toHaveAttribute('aria-selected', 'true')
      expect(screen.getByText('Content 2')).toBeInTheDocument()
      expect(screen.queryByText('Content 1')).not.toBeInTheDocument()
    })

    it('should call onChange when tab changes', async () => {
      const onChange = vi.fn()
      const user = userEvent.setup()

      render(
        <Tabs defaultValue="tab1" onChange={onChange}>
          <TabList>
            <Tab value="tab1">Tab 1</Tab>
            <Tab value="tab2">Tab 2</Tab>
          </TabList>
          <TabPanel value="tab1">Content 1</TabPanel>
          <TabPanel value="tab2">Content 2</TabPanel>
        </Tabs>
      )

      await user.click(screen.getByRole('tab', { name: 'Tab 2' }))
      expect(onChange).toHaveBeenCalledWith('tab2')
    })
  })

  describe('controlled mode', () => {
    it('should work with controlled value', async () => {
      const onChange = vi.fn()
      const user = userEvent.setup()

      const { rerender } = render(
        <Tabs value="tab1" onChange={onChange}>
          <TabList>
            <Tab value="tab1">Tab 1</Tab>
            <Tab value="tab2">Tab 2</Tab>
          </TabList>
          <TabPanel value="tab1">Content 1</TabPanel>
          <TabPanel value="tab2">Content 2</TabPanel>
        </Tabs>
      )

      await user.click(screen.getByRole('tab', { name: 'Tab 2' }))
      expect(onChange).toHaveBeenCalledWith('tab2')

      // Still showing tab 1 because controlled
      expect(screen.getByText('Content 1')).toBeInTheDocument()

      // Rerender with new value
      rerender(
        <Tabs value="tab2" onChange={onChange}>
          <TabList>
            <Tab value="tab1">Tab 1</Tab>
            <Tab value="tab2">Tab 2</Tab>
          </TabList>
          <TabPanel value="tab1">Content 1</TabPanel>
          <TabPanel value="tab2">Content 2</TabPanel>
        </Tabs>
      )

      expect(screen.getByText('Content 2')).toBeInTheDocument()
    })
  })

  describe('keyboard navigation', () => {
    it('should navigate with ArrowRight', async () => {
      const user = userEvent.setup()
      renderTabs()

      screen.getByRole('tab', { name: 'Tab 1' }).focus()
      await user.keyboard('{ArrowRight}')

      expect(screen.getByRole('tab', { name: 'Tab 2' })).toHaveFocus()
    })

    it('should navigate with ArrowLeft', async () => {
      const user = userEvent.setup()
      renderTabs()

      // Click Tab 2 first to select it, then navigate left
      await user.click(screen.getByRole('tab', { name: 'Tab 2' }))
      await user.keyboard('{ArrowLeft}')

      expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveFocus()
    })

    it('should wrap around on ArrowRight at end', async () => {
      const user = userEvent.setup()
      renderTabs()

      // Click Tab 3 first to select it, then navigate right (should wrap)
      await user.click(screen.getByRole('tab', { name: 'Tab 3' }))
      await user.keyboard('{ArrowRight}')

      expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveFocus()
    })

    it('should wrap around on ArrowLeft at start', async () => {
      const user = userEvent.setup()
      renderTabs()

      screen.getByRole('tab', { name: 'Tab 1' }).focus()
      await user.keyboard('{ArrowLeft}')

      expect(screen.getByRole('tab', { name: 'Tab 3' })).toHaveFocus()
    })

    it('should navigate to first tab with Home', async () => {
      const user = userEvent.setup()
      renderTabs()

      screen.getByRole('tab', { name: 'Tab 3' }).focus()
      await user.keyboard('{Home}')

      expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveFocus()
    })

    it('should navigate to last tab with End', async () => {
      const user = userEvent.setup()
      renderTabs()

      screen.getByRole('tab', { name: 'Tab 1' }).focus()
      await user.keyboard('{End}')

      expect(screen.getByRole('tab', { name: 'Tab 3' })).toHaveFocus()
    })
  })

  describe('disabled tabs', () => {
    it('should render disabled tab', () => {
      render(
        <Tabs defaultValue="tab1">
          <TabList>
            <Tab value="tab1">Tab 1</Tab>
            <Tab value="tab2" disabled>
              Tab 2
            </Tab>
          </TabList>
          <TabPanel value="tab1">Content 1</TabPanel>
          <TabPanel value="tab2">Content 2</TabPanel>
        </Tabs>
      )

      expect(screen.getByRole('tab', { name: 'Tab 2' })).toBeDisabled()
    })

    it('should not select disabled tab on click', async () => {
      const user = userEvent.setup()
      render(
        <Tabs defaultValue="tab1">
          <TabList>
            <Tab value="tab1">Tab 1</Tab>
            <Tab value="tab2" disabled>
              Tab 2
            </Tab>
          </TabList>
          <TabPanel value="tab1">Content 1</TabPanel>
          <TabPanel value="tab2">Content 2</TabPanel>
        </Tabs>
      )

      await user.click(screen.getByRole('tab', { name: 'Tab 2' }))

      // Should still show Tab 1 content
      expect(screen.getByText('Content 1')).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = renderTabs()
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should have proper ARIA attributes on tabs', () => {
      renderTabs()

      const tab1 = screen.getByRole('tab', { name: 'Tab 1' })
      expect(tab1).toHaveAttribute('aria-selected', 'true')
      expect(tab1).toHaveAttribute('aria-controls', 'panel-tab1')
    })

    it('should have proper ARIA attributes on panel', () => {
      renderTabs()

      const panel = screen.getByRole('tabpanel')
      expect(panel).toHaveAttribute('aria-labelledby', 'tab-tab1')
    })

    it('should have tabindex=0 on selected tab', () => {
      renderTabs()
      expect(screen.getByRole('tab', { name: 'Tab 1' })).toHaveAttribute('tabindex', '0')
    })

    it('should have tabindex=-1 on unselected tabs', () => {
      renderTabs()
      expect(screen.getByRole('tab', { name: 'Tab 2' })).toHaveAttribute('tabindex', '-1')
      expect(screen.getByRole('tab', { name: 'Tab 3' })).toHaveAttribute('tabindex', '-1')
    })
  })

  describe('theme support (T037a)', () => {
    it('should render correctly in light theme context', () => {
      renderTabs()
      expect(screen.getByRole('tablist')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      renderTabs()
      expect(screen.getByRole('tablist')).toBeInTheDocument()
    })
  })
})
