import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Badge } from './badge'

const meta: Meta<typeof Badge> = {
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'primary',
        'secondary',
        'success',
        'warning',
        'destructive',
      ],
    },
    children: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof Badge>

export const Default: Story = {
  args: { variant: 'default', children: 'Full Body' },
}

export const Primary: Story = {
  args: { variant: 'primary', children: 'Active Protocol' },
}

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Metabolic' },
}

export const Success: Story = {
  args: { variant: 'success', children: 'Completed' },
}

export const Warning: Story = {
  args: { variant: 'warning', children: 'In Progress' },
}

export const Destructive: Story = {
  args: { variant: 'destructive', children: 'Failed' },
}

export const AllVariants: Story = {
  render: () => (
    <div className="bg-background flex flex-wrap gap-3 p-8">
      <Badge variant="default">Full Body</Badge>
      <Badge variant="primary">Active Protocol</Badge>
      <Badge variant="secondary">Metabolic</Badge>
      <Badge variant="success">Completed</Badge>
      <Badge variant="warning">In Progress</Badge>
      <Badge variant="destructive">Failed</Badge>
    </div>
  ),
}
