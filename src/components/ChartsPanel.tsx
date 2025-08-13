import { Bar, Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js'
import type { Drink } from '@/features/cocktails/types'

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend)

type Props = { drinks: Drink[] }

export default function ChartsPanel({ drinks }: Props) {
  const alcoholBuckets = ['Alcoholic', 'Non alcoholic', 'Optional alcohol']
  const alcoholCounts = alcoholBuckets.map(
    (k) => drinks.filter((d) => d.strAlcoholic === k).length
  )

  const glassMap = new Map<string, number>()
  drinks.forEach((d) => {
    const g = d.strGlass || 'Unknown'
    glassMap.set(g, (glassMap.get(g) || 0) + 1)
  })
  const topGlasses = [...glassMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)

  const barColors = {
    bg: ['#2563eb', '#16a34a', '#a855f7'],
    border: ['#1e40af', '#166534', '#7e22ce']
  }
  const piePalette = [
    '#0ea5e9',
    '#f59e0b',
    '#10b981',
    '#ef4444',
    '#8b5cf6',
    '#14b8a6',
    '#f43f5e',
    '#84cc16'
  ]

  return (
    <section aria-label="Charts" className="grid md:grid-cols-2 gap-6">
      <div className="rounded border p-4">
        <h3 className="font-medium mb-3">Alcoholic vs Non-Alcoholic</h3>
        <Bar
          data={{
            labels: alcoholBuckets,
            datasets: [
              {
                label: 'Count',
                data: alcoholCounts,
                backgroundColor: barColors.bg,
                borderColor: barColors.border,
                borderWidth: 1
              }
            ]
          }}
          options={{
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
            onHover: (e) => {
              (e?.chart?.canvas as HTMLCanvasElement).style.cursor = 'default'
            }
          }}
        />
      </div>

      <div className="rounded border p-4">
        <h3 className="font-medium mb-3">Top Glass Types</h3>
        <Pie
          data={{
            labels: topGlasses.map(([g]) => g),
            datasets: [
              {
                data: topGlasses.map(([, c]) => c),
                backgroundColor: piePalette.slice(
                  0,
                  Math.max(1, topGlasses.length)
                ),
                borderColor: '#ffffff',
                borderWidth: 1
              }
            ]
          }}
          options={{
            responsive: true,
            onHover: (e) => {
              (e?.chart?.canvas as HTMLCanvasElement).style.cursor = 'default'
            }
          }}
        />
      </div>
    </section>
  )
}
