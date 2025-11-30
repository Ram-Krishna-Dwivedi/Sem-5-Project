import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

export const Analytics: React.FC = () => {
  // Sample data for charts
  const weeklyData = [
    { day: 'Mon', hours: 4.5 },
    { day: 'Tue', hours: 3.2 },
    { day: 'Wed', hours: 5.1 },
    { day: 'Thu', hours: 2.8 },
    { day: 'Fri', hours: 6.3 },
    { day: 'Sat', hours: 3.7 },
    { day: 'Sun', hours: 2.1 },
  ]

  const productivityTrend = [
    { week: 'W1', score: 72 },
    { week: 'W2', score: 78 },
    { week: 'W3', score: 85 },
    { week: 'W4', score: 87 },
  ]

  const categoryData = [
    { name: 'Work', value: 45, color: '#4A90E2' },
    { name: 'Study', value: 30, color: '#52C41A' },
    { name: 'Personal', value: 15, color: '#FA8C16' },
    { name: 'Other', value: 10, color: '#9B59B6' },
  ]

  return (
    <div className="space-y-6">
      <h1 className="page-header">Analytics</h1>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <p className="text-sm font-medium text-neutral-600">Total Focus Time</p>
          <p className="text-2xl font-semibold text-neutral-900 mt-1">27.7 hrs</p>
          <p className="text-sm text-accent-green mt-2">+12% from last week</p>
        </div>
        
        <div className="card p-6">
          <p className="text-sm font-medium text-neutral-600">Avg Daily Focus</p>
          <p className="text-2xl font-semibold text-neutral-900 mt-1">3.9 hrs</p>
          <p className="text-sm text-accent-green mt-2">+8% from last week</p>
        </div>
        
        <div className="card p-6">
          <p className="text-sm font-medium text-neutral-600">Sessions Completed</p>
          <p className="text-2xl font-semibold text-neutral-900 mt-1">48</p>
          <p className="text-sm text-accent-green mt-2">+15% from last week</p>
        </div>
        
        <div className="card p-6">
          <p className="text-sm font-medium text-neutral-600">Productivity Score</p>
          <p className="text-2xl font-semibold text-neutral-900 mt-1">87%</p>
          <p className="text-sm text-neutral-600 mt-2">Same as last week</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Focus Hours */}
        <div className="card p-6">
          <h3 className="section-header">Weekly Focus Hours</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E8E8" />
                <XAxis dataKey="day" tick={{ fill: '#595959', fontSize: 12 }} />
                <YAxis tick={{ fill: '#595959', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #E8E8E8',
                    borderRadius: '6px'
                  }} 
                />
                <Bar dataKey="hours" fill="#4A90E2" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Productivity Trend */}
        <div className="card p-6">
          <h3 className="section-header">Productivity Trend</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={productivityTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E8E8" />
                <XAxis dataKey="week" tick={{ fill: '#595959', fontSize: 12 }} />
                <YAxis tick={{ fill: '#595959', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #E8E8E8',
                    borderRadius: '6px'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#52C41A" 
                  strokeWidth={2}
                  dot={{ fill: '#52C41A', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="card p-6">
          <h3 className="section-header">Time by Category</h3>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #E8E8E8',
                    borderRadius: '6px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {categoryData.map((category) => (
              <div key={category.name} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="text-sm text-neutral-600">{category.name}</span>
                </div>
                <span className="text-sm font-medium text-neutral-900">{category.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Tasks */}
        <div className="card p-6">
          <h3 className="section-header">Most Focused Tasks</h3>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-md">
              <div>
                <p className="font-medium text-neutral-900">Project Development</p>
                <p className="text-sm text-neutral-600">12 sessions</p>
              </div>
              <span className="text-sm font-medium text-accent-blue">8.5 hrs</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-md">
              <div>
                <p className="font-medium text-neutral-900">Study Session</p>
                <p className="text-sm text-neutral-600">8 sessions</p>
              </div>
              <span className="text-sm font-medium text-accent-green">6.2 hrs</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-md">
              <div>
                <p className="font-medium text-neutral-900">Meeting Prep</p>
                <p className="text-sm text-neutral-600">6 sessions</p>
              </div>
              <span className="text-sm font-medium text-accent-orange">4.1 hrs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
