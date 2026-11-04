import { useQuery } from '@tanstack/react-query'
import { searchRecordings } from '@/entities/recording'

export function useRecordingSearch(query: string, enabled = true, offset = 0) {
  const term = query.trim()
  return useQuery({
    queryKey: ['recordings', term, offset],
    queryFn: ({ signal }) => searchRecordings(term, signal, offset),
    enabled: enabled && term.length >= 2,
    refetchOnWindowFocus: false,
  })
}
