///hooks/useJokes.ts
import { useQuery } from '@tanstack/react-query';
import { fetchJokes } from './service';

export const useJokes = () => {
    return useQuery({
        queryKey: ['jokes'],
        queryFn: fetchJokes,
        staleTime: 1000 * 60 * 5,
    });
};