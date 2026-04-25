import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Card, CardHeader, CardTitle, CardContent } from './card'

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  render: () => (
    <div className="bg-background w-80 p-8">
      <Card>
        <CardHeader>
          <CardTitle>Hypertrophy A</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-on-surface-variant text-sm">
            Full Body • 12 Exercises • 45 min
          </p>
        </CardContent>
      </Card>
    </div>
  ),
}

export const WithStats: Story = {
  render: () => (
    <div className="bg-background w-80 p-8">
      <Card>
        <CardHeader>
          <CardTitle>Workout Streak</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2">
            <span className="font-headline text-on-surface text-6xl font-black">
              14
            </span>
            <span className="text-on-surface-variant text-sm font-bold tracking-widest uppercase">
              Days
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  ),
}

export const WithPrimaryAccent: Story = {
  render: () => (
    <div className="bg-background w-80 p-8">
      <Card className="border-primary/30 shadow-[0_0_30px_rgba(222,142,255,0.1)]">
        <CardHeader>
          <CardTitle className="text-primary">Peak Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-on-surface-variant text-sm">
            Metabolic • 8 Exercises • 60 min
          </p>
        </CardContent>
      </Card>
    </div>
  ),
}
