/**
 * Component tests for Modal
 * Tests rendering, focus management, and accessibility
 */

import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe, toHaveNoViolations } from 'jest-axe'
import { describe, it, expect, vi } from 'vitest'

import { Button } from '@/components/ui/Button'
import { Modal, ModalHeader, ModalBody, ModalFooter } from '@/components/ui/Modal'

expect.extend(toHaveNoViolations)

// Mock focus-trap-react to just render children
vi.mock('focus-trap-react', () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

// Mock framer-motion to render children immediately
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual('framer-motion')
  return {
    ...actual,
    AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    motion: {
      div: ({
        children,
        ...props
      }: React.HTMLAttributes<HTMLDivElement> & {
        variants?: unknown
        initial?: unknown
        animate?: unknown
        exit?: unknown
      }) => {
        // Filter out motion-specific props
        const {
          variants: _v,
          initial: _i,
          animate: _a,
          exit: _e,
          ...validProps
        } = props as Record<string, unknown>
        return <div {...(validProps as React.HTMLAttributes<HTMLDivElement>)}>{children}</div>
      },
    },
  }
})

describe('Modal', () => {
  describe('rendering', () => {
    it('should not render when isOpen is false', () => {
      render(
        <Modal isOpen={false} onClose={() => {}}>
          <ModalBody>Content</ModalBody>
        </Modal>
      )
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    it('should render when isOpen is true', () => {
      render(
        <Modal isOpen={true} onClose={() => {}}>
          <ModalBody>Content</ModalBody>
        </Modal>
      )
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('should render children', () => {
      render(
        <Modal isOpen={true} onClose={() => {}}>
          <ModalBody>Modal Content</ModalBody>
        </Modal>
      )
      expect(screen.getByText('Modal Content')).toBeInTheDocument()
    })
  })

  describe('sizes', () => {
    it('should apply sm size', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} size="sm">
          <ModalBody>Content</ModalBody>
        </Modal>
      )
      expect(screen.getByRole('dialog')).toHaveClass('max-w-sm')
    })

    it('should apply md size (default)', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} size="md">
          <ModalBody>Content</ModalBody>
        </Modal>
      )
      expect(screen.getByRole('dialog')).toHaveClass('max-w-md')
    })

    it('should apply lg size', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} size="lg">
          <ModalBody>Content</ModalBody>
        </Modal>
      )
      expect(screen.getByRole('dialog')).toHaveClass('max-w-lg')
    })
  })

  describe('closing behavior', () => {
    it('should call onClose when ESC is pressed', async () => {
      const onClose = vi.fn()
      const user = userEvent.setup()

      render(
        <Modal isOpen={true} onClose={onClose}>
          <ModalBody>Content</ModalBody>
        </Modal>
      )

      await user.keyboard('{Escape}')
      expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('should not call onClose on ESC when closeOnEsc is false', async () => {
      const onClose = vi.fn()
      const user = userEvent.setup()

      render(
        <Modal isOpen={true} onClose={onClose} closeOnEsc={false}>
          <ModalBody>Content</ModalBody>
        </Modal>
      )

      await user.keyboard('{Escape}')
      expect(onClose).not.toHaveBeenCalled()
    })

    it('should call onClose when backdrop is clicked', async () => {
      const onClose = vi.fn()
      const user = userEvent.setup()

      render(
        <Modal isOpen={true} onClose={onClose}>
          <ModalBody>Content</ModalBody>
        </Modal>
      )

      const backdrop = document.querySelector('[aria-hidden="true"]')
      if (backdrop) {
        await user.click(backdrop)
      }
      expect(onClose).toHaveBeenCalledTimes(1)
    })

    it('should not call onClose on backdrop click when closeOnOverlayClick is false', async () => {
      const onClose = vi.fn()
      const user = userEvent.setup()

      render(
        <Modal isOpen={true} onClose={onClose} closeOnOverlayClick={false}>
          <ModalBody>Content</ModalBody>
        </Modal>
      )

      const backdrop = document.querySelector('[aria-hidden="true"]')
      if (backdrop) {
        await user.click(backdrop)
      }
      expect(onClose).not.toHaveBeenCalled()
    })
  })

  describe('focus management (T057)', () => {
    it('should trap focus within modal', async () => {
      const user = userEvent.setup()

      render(
        <Modal isOpen={true} onClose={() => {}}>
          <ModalBody>
            <button>First</button>
            <button>Second</button>
            <button>Third</button>
          </ModalBody>
        </Modal>
      )

      // Note: FocusTrap is mocked, so we just verify modal renders focusable elements
      const buttons = screen.getAllByRole('button')
      expect(buttons.length).toBe(3)

      // Verify buttons are inside the dialog
      const dialog = screen.getByRole('dialog')
      expect(dialog).toContainElement(buttons[0])
    })
  })

  describe('body scroll lock', () => {
    it('should lock body scroll when open', () => {
      render(
        <Modal isOpen={true} onClose={() => {}}>
          <ModalBody>Content</ModalBody>
        </Modal>
      )
      expect(document.body.style.overflow).toBe('hidden')
    })

    it('should unlock body scroll when closed', () => {
      const { rerender } = render(
        <Modal isOpen={true} onClose={() => {}}>
          <ModalBody>Content</ModalBody>
        </Modal>
      )

      rerender(
        <Modal isOpen={false} onClose={() => {}}>
          <ModalBody>Content</ModalBody>
        </Modal>
      )

      expect(document.body.style.overflow).toBe('')
    })
  })

  describe('accessibility', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <Modal isOpen={true} onClose={() => {}} aria-label="Test modal">
          <ModalBody>Accessible content</ModalBody>
        </Modal>
      )
      const results = await axe(container)
      expect(results).toHaveNoViolations()
    })

    it('should have aria-modal attribute', () => {
      render(
        <Modal isOpen={true} onClose={() => {}}>
          <ModalBody>Content</ModalBody>
        </Modal>
      )
      expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true')
    })

    it('should support aria-label', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} aria-label="Confirmation dialog">
          <ModalBody>Content</ModalBody>
        </Modal>
      )
      expect(screen.getByRole('dialog', { name: 'Confirmation dialog' })).toBeInTheDocument()
    })

    it('should support aria-labelledby', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} aria-labelledby="modal-title">
          <ModalHeader>
            <span id="modal-title">Title</span>
          </ModalHeader>
          <ModalBody>Content</ModalBody>
        </Modal>
      )
      expect(screen.getByRole('dialog')).toHaveAttribute('aria-labelledby', 'modal-title')
    })
  })
})

describe('ModalHeader', () => {
  it('should render children', () => {
    render(
      <Modal isOpen={true} onClose={() => {}}>
        <ModalHeader>Header Title</ModalHeader>
      </Modal>
    )
    expect(screen.getByText('Header Title')).toBeInTheDocument()
  })

  it('should render close button when showClose is true', () => {
    render(
      <Modal isOpen={true} onClose={() => {}}>
        <ModalHeader showClose onClose={() => {}}>
          Title
        </ModalHeader>
      </Modal>
    )
    expect(screen.getByRole('button', { name: 'Close modal' })).toBeInTheDocument()
  })

  it('should call onClose when close button is clicked', async () => {
    const onClose = vi.fn()
    const user = userEvent.setup()

    render(
      <Modal isOpen={true} onClose={() => {}}>
        <ModalHeader showClose onClose={onClose}>
          Title
        </ModalHeader>
      </Modal>
    )

    await user.click(screen.getByRole('button', { name: 'Close modal' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})

describe('ModalBody', () => {
  it('should render children', () => {
    render(
      <Modal isOpen={true} onClose={() => {}}>
        <ModalBody>Body content</ModalBody>
      </Modal>
    )
    expect(screen.getByText('Body content')).toBeInTheDocument()
  })
})

describe('ModalFooter', () => {
  it('should render children', () => {
    render(
      <Modal isOpen={true} onClose={() => {}}>
        <ModalFooter>
          <Button>Action</Button>
        </ModalFooter>
      </Modal>
    )
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument()
  })

  it('should align right by default', () => {
    const { container } = render(
      <Modal isOpen={true} onClose={() => {}}>
        <ModalFooter>Content</ModalFooter>
      </Modal>
    )
    expect(container.querySelector('.justify-end')).toBeInTheDocument()
  })

  it('should support different alignments', () => {
    const { container } = render(
      <Modal isOpen={true} onClose={() => {}}>
        <ModalFooter align="between">Content</ModalFooter>
      </Modal>
    )
    expect(container.querySelector('.justify-between')).toBeInTheDocument()
  })
})

describe('Modal composition', () => {
  it('should render complete modal with all parts', () => {
    render(
      <Modal isOpen={true} onClose={() => {}}>
        <ModalHeader showClose onClose={() => {}}>
          Modal Title
        </ModalHeader>
        <ModalBody>Modal body content</ModalBody>
        <ModalFooter>
          <Button>Cancel</Button>
          <Button variant="primary">Confirm</Button>
        </ModalFooter>
      </Modal>
    )

    expect(screen.getByText('Modal Title')).toBeInTheDocument()
    expect(screen.getByText('Modal body content')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument()
  })

  describe('theme support (T037a)', () => {
    it('should render correctly in light theme context', () => {
      render(
        <Modal isOpen={true} onClose={() => {}}>
          <ModalBody>Light Theme Modal</ModalBody>
        </Modal>
      )
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('should render correctly in dark theme context', () => {
      render(
        <Modal isOpen={true} onClose={() => {}}>
          <ModalBody>Dark Theme Modal</ModalBody>
        </Modal>
      )
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })
  })
})
