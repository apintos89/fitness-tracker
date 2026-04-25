import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Input } from './input'

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    error: { control: 'boolean' },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: { placeholder: 'Search workouts...' },
}

export const WithValue: Story = {
  args: { value: 'Hypertrophy A', readOnly: true },
}

export const Password: Story = {
  args: { type: 'password', placeholder: '••••••••' },
}

export const WithError: Story = {
  args: { placeholder: 'athlete@kinetic.cyber', error: true },
}

export const Disabled: Story = {
  args: { placeholder: 'Unavailable', disabled: true },
}

export const AllStates: Story = {
  render: () => (
    <div className="bg-background flex w-80 flex-col gap-4 p-8">
      <Input placeholder="Default" />
      <Input placeholder="With error" error />
      <Input placeholder="Disabled" disabled />
      <Input type="password" placeholder="••••••••" />
    </div>
  ),
}
