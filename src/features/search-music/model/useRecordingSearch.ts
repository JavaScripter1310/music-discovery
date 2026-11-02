import { useQuery } from '@tanstack/react-query'
import { searchRecordings } from '@/entities/recording'

export function useRecordingSearch(query: string, enabled = true) {
  const term = query.trim()
  return useQuery({
    queryKey: ['recordings', term],
    queryFn: ({ signal }) => searchRecordings(term, signal),
    enabled: enabled && term.length >= 2,
    refetchOnWindowFocus: false,
  })
}
