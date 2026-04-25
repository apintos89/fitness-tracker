import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import {
  Modal,
  ModalTrigger,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
} from './modal'
import { Button } from './button'

const meta: Meta = {
  title: 'UI/Modal',
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="bg-background p-8">
      <Modal>
        <ModalTrigger>
          <Button>Open Modal</Button>
        </ModalTrigger>
        <ModalContent>
          <ModalHeader>
            <ModalTitle>Create Workout</ModalTitle>
            <ModalDescription>
              Define your training protocol for this session.
            </ModalDescription>
          </ModalHeader>
          <p className="text-on-surface-variant text-sm">
            Modal content goes here.
          </p>
        </ModalContent>
      </Modal>
    </div>
  ),
}

export const Destructive: Story = {
  render: () => (
    <div className="bg-background p-8">
      <Modal>
        <ModalTrigger>
          <Button variant="destructive">Delete Workout</Button>
        </ModalTrigger>
        <ModalContent>
          <ModalHeader>
            <ModalTitle className="text-error">Delete Workout</ModalTitle>
            <ModalDescription>
              This action cannot be undone. The workout will be permanently
              removed.
            </ModalDescription>
          </ModalHeader>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="ghost">Cancel</Button>
            <Button variant="destructive">Delete</Button>
          </div>
        </ModalContent>
      </Modal>
    </div>
  ),
}
