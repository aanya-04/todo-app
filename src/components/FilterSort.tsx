// src/components/FilterSort.tsx

import React from 'react';
import { Search, Filter, SortAsc, X } from 'lucide-react';
import { Priority, TaskStatus, SortOption } from '../types';

interface FilterSortProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedStatus?: TaskStatus;
  onStatusChange: (status?: TaskStatus) => void;
  selectedPriority?: Priority;
  onPriorityChange: (priority?: Priority) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onClearFilters: () => void;
}

const FilterSort: React.FC<FilterSortProps> = ({
  searchQuery,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  selectedPriority,
  onPriorityChange,
  sortBy,
  onSortChange,
  onClearFilters,
}) => {
  const hasActiveFilters = searchQuery || selectedStatus || selectedPriority;

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
      </div>

      {/* Filters and Sort Row */}
      <div className="flex flex-wrap gap-3">
        {/* Status Filter */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-medium text-gray-600 mb-1">
            <Filter className="w-3 h-3 inline mr-1" />
            Status
          </label>
          <select
            value={selectedStatus || ''}
            onChange={(e) => onStatusChange(e.target.value as TaskStatus || undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
          >
            <option value="">All Tasks</option>
            <option value={TaskStatus.PENDING}>Pending</option>
            <option value={TaskStatus.COMPLETED}>Completed</option>
          </select>
        </div>

        {/* Priority Filter */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-medium text-gray-600 mb-1">
            <Filter className="w-3 h-3 inline mr-1" />
            Priority
          </label>
          <select
            value={selectedPriority || ''}
            onChange={(e) => onPriorityChange(e.target.value as Priority || undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
          >
            <option value="">All Priorities</option>
            <option value={Priority.HIGH}>High</option>
            <option value={Priority.MEDIUM}>Medium</option>
            <option value={Priority.LOW}>Low</option>
          </select>
        </div>

        {/* Sort By */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-medium text-gray-600 mb-1">
            <SortAsc className="w-3 h-3 inline mr-1" />
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
          >
            <option value={SortOption.SMART}>Smart Sort</option>
            <option value={SortOption.DEADLINE_ASC}>Deadline (Earliest)</option>
            <option value={SortOption.DEADLINE_DESC}>Deadline (Latest)</option>
            <option value={SortOption.PRIORITY}>Priority</option>
            <option value={SortOption.DATE_ASC}>Date (Oldest)</option>
            <option value={SortOption.DATE_DESC}>Date (Newest)</option>
          </select>
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <div className="flex items-end">
            <button
              onClick={onClearFilters}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition flex items-center gap-2 text-sm font-medium"
            >
              <X className="w-4 h-4" />
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Active Filters Info */}
      {sortBy === SortOption.SMART && (
        <div className="bg-purple-50 border border-blue-200 rounded-lg p-3">
          <p className="text-xs text-blue-700">
            <strong>Smart Sort:</strong> Tasks are sorted by urgency (50%), priority (30%), and recency (20%) to help you focus on what matters most.
          </p>
        </div>
      )}
    </div>
  );
};

export default FilterSort;