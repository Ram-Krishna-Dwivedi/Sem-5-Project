import React from 'react'
import { Play, Pause, RotateCcw, Settings } from 'lucide-react'

export const Timer: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="page-header">Focus Timer</h1>
      
      <div className="max-w-2xl mx-auto">
        {/* Timer Display */}
        <div className="card p-12 text-center">
          <div className="text-7xl font-light text-neutral-900 mb-8">
            25:00
          </div>
          
          {/* Timer Controls */}
          <div className="flex justify-center space-x-4 mb-8">
            <button className="btn-primary px-6 py-3">
              <Play className="h-5 w-5" />
            </button>
            <button className="btn-secondary px-6 py-3">
              <Pause className="h-5 w-5" />
            </button>
            <button className="btn-secondary px-6 py-3">
              <RotateCcw className="h-5 w-5" />
            </button>
          </div>
          
          {/* Session Type */}
          <div className="flex justify-center space-x-2">
            <button className="px-4 py-2 rounded-md text-sm font-medium bg-accent-blue text-white">
              Work
            </button>
            <button className="px-4 py-2 rounded-md text-sm font-medium text-neutral-600 hover:bg-neutral-100">
              Short Break
            </button>
            <button className="px-4 py-2 rounded-md text-sm font-medium text-neutral-600 hover:bg-neutral-100">
              Long Break
            </button>
          </div>
        </div>

        {/* Current Task */}
        <div className="card p-6 mt-6">
          <h3 className="section-header">Current Task</h3>
          <div className="mt-4">
            <input
              type="text"
              placeholder="What are you working on?"
              className="input"
              defaultValue="Complete project documentation"
            />
          </div>
        </div>

        {/* Timer Settings */}
        <div className="card p-6 mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="section-header mb-0">Timer Settings</h3>
            <button className="text-accent-blue hover:text-blue-600">
              <Settings className="h-5 w-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Work Duration
              </label>
              <input
                type="number"
                className="input"
                defaultValue="25"
                min="1"
                max="60"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Short Break
              </label>
              <input
                type="number"
                className="input"
                defaultValue="5"
                min="1"
                max="30"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Long Break
              </label>
              <input
                type="number"
                className="input"
                defaultValue="15"
                min="1"
                max="60"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
