import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useFlightsSearch } from './useFlightsSearch';
import { useDispatch, useSelector } from 'react-redux';
import { apiRequest } from '../api/client';

vi.mock('react-redux', () => ({
  useDispatch: vi.fn(),
  useSelector: vi.fn(),
}));

vi.mock('../api/client', () => ({
  apiRequest: vi.fn(),
}));

describe('useFlightsSearch stale closure bug', () => {
  let dispatch;

  beforeEach(() => {
    dispatch = vi.fn();
    useDispatch.mockReturnValue(dispatch);
    useSelector.mockImplementation((selector) => {
      // Mock state
      const state = {
        flights: [],
        loading: false,
        sortBy: 'departure',
      };
      return selector(state);
    });
    vi.clearAllMocks();
  });

  it('should fetch new flights when search params change', async () => {
    // First call
    let searchParams = { origin: 'DEL', destination: 'BOM' };
    
    // Mock first API call to take some time
    let resolveFirst;
    const firstPromise = new Promise((resolve) => { resolveFirst = resolve; });
    apiRequest.mockReturnValueOnce(firstPromise);

    const { rerender } = renderHook(
      ({ params }) => useFlightsSearch(params),
      { initialProps: { params: searchParams } }
    );

    expect(apiRequest).toHaveBeenCalledWith('api/flights?origin=DEL&destination=BOM');

    // Second call (immediate change)
    searchParams = { origin: 'DEL', destination: 'BLR' };
    
    // Mock second API call
    const secondPromise = Promise.resolve([{ id: '1', airline: 'IndiGo', price: 5000 }]);
    apiRequest.mockReturnValueOnce(secondPromise);

    rerender({ params: searchParams });

    expect(apiRequest).toHaveBeenCalledWith('api/flights?origin=DEL&destination=BLR');

    // Resolve first call
    resolveFirst([{ id: '2', airline: 'Air India', price: 6000 }]);

    // Wait for all promises to settle
    await waitFor(() => {
      // If the bug is present, the second call's results might be ignored 
      // because cancelledRef.current was set to true by the first call's cleanup 
      // and NOT reset to false in the second call's effect.
      
      // We expect SET_FLIGHTS to be called with the second call's results.
      const setFlightsCalls = dispatch.mock.calls.filter(c => c[0].type === 'SET_FLIGHTS');
      
      // The last SET_FLIGHTS call should be from the second request (IndiGo)
      // BUG EXPECTATION: This will fail if the bug is present because the second request is ignored.
      expect(setFlightsCalls[setFlightsCalls.length - 1][0].payload).toEqual([{ id: '1', airline: 'IndiGo', price: 5000 }]);
    });
  });
});
