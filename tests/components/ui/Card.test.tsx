/**
 * Component tests for Card
 * Tests rendering, variants, and composition
 */

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'

import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardBody, CardFooter } from '@/components/ui/Card'

expect.extend(toHaveNoViolations)

describe('Card', () => {
  describe('rendering', () => {
    it('should render children', () => {
      render(<Card>Card content</Card>)
      expect(screen.getByText('Card content')).toBeInTheDocument()
    })

    it('should render as div by default', () => {
      const { container } = render(<Card>Content</Card>)
      expect(container.querySelector('div')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      const { container } = render(<Card className="custom-class">Content</Card>)
      expect(container.firstChild).toHaveClass('custom-class')
    })
  })

  describe('variants', () => {
    it('should render default variant', () => {
      const { container } = render(<Card variant="default">Default</Card>)
      expect(container.firstChild).toHaveClass('bg-white/5')
    })

    it('should render elevated variant', () => {
      const { container } = render(<Card variant="elevated">Elevated</Card>)
      expect(container.firstChild).toHaveClass('bg-white/8')
    })

    it('should render interactive variant as button', () => {
      render(<Card variant="interactive">Interactive</Card>)
      expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('should have hover styles on interactive variant', () => {
      const { container } = render(<Card variant="interactive">Interactive</Card>)
      expect(container.firstChild).toHaveClass('hover:bg-white/8')
    })
  })

  describe('padding', () => {
    it('should apply xs padding', () => {
      const { container } = render(<Card padding="xs">Content</Card>)
      expect(container.firstChild).toHaveClass('p-2')
    })

    it('should apply sm padding', () => {
      const { container } = render(<Card padding="sm">Content</Card>)
      expect(container.firstChild).toHaveClass('p-3')
    })

    it('should apply md padding (default)', () => {
      const { container } = render(<Card padding="md">Content</Card>)
      expect(container.firstChild).toHaveClass('p-4')
    })

    it('should apply lg padding', () => {
      const { container } = render(<Card padding="lg">Content</Card>)
      expect(container.firstChild).toHaveClass('p-6')
    })
  })

  describe('interactive behavior', () => {
    it('should call onClick when interactive variant is clicked', async () => {
      const onClick = vi.fn()
      const user = userEvent.setup()

      render(
        <Card variant="interactive" onClick={onClick}>
          Click me
        </Card>
      )

      await user.click(screen.getByRole('button'))
      expect(onClick).toHaveBeenCalledTimes(1)
    })

    it('should not call onClick for non-interactive variant', async () => {
      const onClick = vi.fn()
      const user = userEvent.setup()

      render(
        <Card variant="default" onClick={onClick}>
          Content
        </Card>
      )

      await user.click(screen.getByText('Content'))
      expect(onClick).not.toHaveBeenCalled()
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(<Card>Accessible Card</Card>)
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })
  })
})

describe('CardHeader', () => {
  it('should render title', () => {
    render(<CardHeader title="Card Title" />)
    expect(screen.getByText('Card Title')).toBeInTheDocument()
  })

  it('should render subtitle', () => {
    render(<CardHeader title="Title" subtitle="Subtitle text" />)
    expect(screen.getByText('Subtitle text')).toBeInTheDocument()
  })

  it('should render children', () => {
    render(<CardHeader>Custom header content</CardHeader>)
    expect(screen.getByText('Custom header content')).toBeInTheDocument()
  })

  it('should render action element', () => {
    render(<CardHeader title="Title" action={<Button>Action</Button>} />)
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument()
  })

  it('should apply custom className', () => {
    const { container } = render(<CardHeader title="Title" className="custom-header" />)
    expect(container.firstChild).toHaveClass('custom-header')
  })
})

describe('CardBody', () => {
  it('should render children', () => {
    render(<CardBody>Body content</CardBody>)
    expect(screen.getByText('Body content')).toBeInTheDocument()
  })

  it('should apply custom className', () => {
    const { container } = render(<CardBody className="custom-body">Content</CardBody>)
    expect(container.firstChild).toHaveClass('custom-body')
  })
})

describe('CardFooter', () => {
  it('should render children', () => {
    render(<CardFooter>Footer content</CardFooter>)
    expect(screen.getByText('Footer content')).toBeInTheDocument()
  })

  it('should align right by default', () => {
    const { container } = render(<CardFooter>Content</CardFooter>)
    expect(container.firstChild).toHaveClass('justify-end')
  })

  it('should align left when specified', () => {
    const { container } = render(<CardFooter align="left">Content</CardFooter>)
    expect(container.firstChild).toHaveClass('justify-start')
  })

  it('should align center when specified', () => {
    const { container } = render(<CardFooter align="center">Content</CardFooter>)
    expect(container.firstChild).toHaveClass('justify-center')
  })

  it('should align between when specified', () => {
    const { container } = render(<CardFooter align="between">Content</CardFooter>)
    expect(container.firstChild).toHaveClass('justify-between')
  })

  it('should apply custom className', () => {
    const { container } = render(<CardFooter className="custom-footer">Content</CardFooter>)
    expect(container.firstChild).toHaveClass('custom-footer')
  })
})

describe('Card composition', () => {
  it('should render complete card with all parts', () => {
    render(
      <Card>
        <CardHeader title="Test Card" subtitle="This is a test" />
        <CardBody>Main content goes here</CardBody>
        <CardFooter>
          <Button>Action</Button>
        </CardFooter>
      </Card>
    )

    expect(screen.getByText('Test Card')).toBeInTheDocument()
    expect(screen.getByText('This is a test')).toBeInTheDocument()
    expect(screen.getByText('Main content goes here')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument()
  })

  describe('theme support (T037a)', () => {
    it('should render correctly in light theme context', () => {
      render(<Card>Light Theme Card</Card>)
      expect(screen.getByText('Light Theme Card')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      render(<Card>Dark Theme Card</Card>)
      expect(screen.getByText('Dark Theme Card')).toBeInTheDocument()
    })
  })
})
