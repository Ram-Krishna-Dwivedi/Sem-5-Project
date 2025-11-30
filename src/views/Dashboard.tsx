import React from 'react'
import { Clock, Target, TrendingUp, Calendar } from 'lucide-react'

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="page-header">Dashboard</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Today's Focus Time</p>
              <p className="text-2xl font-semibold text-neutral-900 mt-1">4h 32m</p>
            </div>
            <Clock className="h-8 w-8 text-accent-blue opacity-80" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Tasks Completed</p>
              <p className="text-2xl font-semibold text-neutral-900 mt-1">12</p>
            </div>
            <Target className="h-8 w-8 text-accent-green opacity-80" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Weekly Streak</p>
              <p className="text-2xl font-semibold text-neutral-900 mt-1">5 days</p>
            </div>
            <TrendingUp className="h-8 w-8 text-accent-orange opacity-80" />
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-600">Productivity Score</p>
              <p className="text-2xl font-semibold text-neutral-900 mt-1">87%</p>
            </div>
            <Calendar className="h-8 w-8 text-accent-purple opacity-80" />
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="section-header">Recent Sessions</h3>
          <div className="space-y-3 mt-4">
            <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-md">
              <div>
                <p className="font-medium text-neutral-900">Project Development</p>
                <p className="text-sm text-neutral-600">2 hours ago</p>
              </div>
              <span className="text-sm font-medium text-accent-blue">1h 45m</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-md">
              <div>
                <p className="font-medium text-neutral-900">Study Session</p>
                <p className="text-sm text-neutral-600">4 hours ago</p>
              </div>
              <span className="text-sm font-medium text-accent-green">45m</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-md">
              <div>
                <p className="font-medium text-neutral-900">Meeting Prep</p>
                <p className="text-sm text-neutral-600">Yesterday</p>
              </div>
              <span className="text-sm font-medium text-accent-orange">30m</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="section-header">Quick Actions</h3>
          <div className="space-y-3 mt-4">
            <button className="w-full btn-primary">Start Focus Session</button>
            <button className="w-full btn-secondary">View Analytics</button>
            <button className="w-full btn-secondary">Manage Tasks</button>
          </div>
        </div>
      </div>
    </div>
  )
}
