import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Switch } from '@/components/ui/switch'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { DateRangePicker } from '@/components/date-range-picker'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const [dateRange, setDateRange] = useState<any>({})
  const [withTime, setWithTime] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-primary/5 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="h-12 text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Sélecteur de Plage de Dates Futuriste
          </h1>
          <p className="text-muted-foreground text-lg">
            Un sélecteur de dates innovant avec navigation hiérarchique,
            animations fluides et architecture modulaire
          </p>
        </div>

        <Card className="bg-gradient-to-br from-background to-accent/5 border-border/50 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Date Range Picker Demo
            </CardTitle>
            <CardDescription>
              Click on the month/year to navigate through years, months, and
              days with smooth slide animations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center space-x-2">
              <Switch
                id="time-mode"
                checked={withTime}
                onCheckedChange={setWithTime}
              />
              <Label htmlFor="time-mode">Activer la sélection de l'heure</Label>
            </div>

            <div className="space-y-4">
              <Label>Sélectionner la Plage de Dates</Label>
              <DateRangePicker
                value={dateRange}
                onChangeDate={setDateRange}
                withTime={withTime}
                placeholder="Select your date range"
                className="max-w-md"
              />
            </div>

            {(dateRange.from || dateRange.to) && (
              <div className="p-4 bg-accent/10 rounded-xl border border-border/50">
                <h3 className="font-semibold mb-2">Selected Range:</h3>
                <div className="space-y-1 text-sm">
                  <p>
                    <strong>From:</strong>{' '}
                    {dateRange.from?.toLocaleDateString() || 'Not selected'}
                  </p>
                  <p>
                    <strong>To:</strong>{' '}
                    {dateRange.to?.toLocaleDateString() || 'Not selected'}
                  </p>
                  {withTime && (
                    <>
                      <p>
                        <strong>Start Time:</strong>{' '}
                        {dateRange.startTime || 'Not set'}
                      </p>
                      <p>
                        <strong>End Time:</strong>{' '}
                        {dateRange.endTime || 'Not set'}
                      </p>
                    </>
                  )}
                  {dateRange.from && dateRange.to && (
                    <p>
                      <strong>Duration:</strong>{' '}
                      {Math.ceil(
                        (dateRange.to.getTime() - dateRange.from.getTime()) /
                          (1000 * 60 * 60 * 24),
                      )}{' '}
                      days
                    </p>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-background to-accent/5 border-border/50 shadow-lg">
          <CardHeader>
            <CardTitle>Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">
                  🎯 Hierarchical Navigation
                </h4>
                <p className="text-sm text-muted-foreground">
                  Click on month/year to navigate through years → months → days
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">
                  ✨ Smooth Animations
                </h4>
                <p className="text-sm text-muted-foreground">
                  Slide in/out effects with smooth transitions between views
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">
                  ⏰ Optional Time Selection
                </h4>
                <p className="text-sm text-muted-foreground">
                  Enable time selection with start and end times
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">
                  🚀 Futuristic Design
                </h4>
                <p className="text-sm text-muted-foreground">
                  Modern gradients, shadows, and hover effects
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">
                  📅 Intégration date-fns
                </h4>
                <p className="text-sm text-muted-foreground">
                  Support complet de l'internationalisation avec date-fns et
                  locale française
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">
                  ⚡ Navigation Rapide
                </h4>
                <p className="text-sm text-muted-foreground">
                  Flechas duplas para navegação rápida por anos, além da
                  navegação mensal
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">
                  🧹 Nettoyage Facile
                </h4>
                <p className="text-sm text-muted-foreground">
                  Bouton X pour effacer rapidement la sélection de dates
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-primary">
                  🔧 Architecture Modulaire
                </h4>
                <p className="text-sm text-muted-foreground">
                  Code refactorisé avec utilitaires séparés pour une maintenance
                  facile
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
