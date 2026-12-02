import React from 'react';
import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from 'lib/testHelpers';
import { LOCAL_STORAGE_KEY_PREFIX } from 'lib/constants';
import RefreshControls from 'components/common/RefreshControls/RefreshControls';

describe('RefreshControls', () => {
  afterEach(() => {
    localStorage.clear();
    jest.useRealTimers();
  });

  it('refreshes on click', async () => {
    const onRefresh = jest.fn().mockResolvedValue(undefined);
    render(<RefreshControls onRefresh={onRefresh} />);
    await userEvent.click(screen.getByRole('button', { name: 'Refresh' }));
    expect(onRefresh).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/Refresh rate/)).not.toBeInTheDocument();
  });

  it('refreshes on the saved interval', () => {
    jest.useFakeTimers();
    localStorage.setItem(
      `${LOCAL_STORAGE_KEY_PREFIX}-topics-refresh-rate`,
      '5'
    );
    const onRefresh = jest.fn().mockResolvedValue(undefined);
    render(
      <RefreshControls
        onRefresh={onRefresh}
        autoRefreshKey="topics-refresh-rate"
      />
    );
    expect(screen.getByText('Refresh rate: 5 sec')).toBeInTheDocument();
    act(() => {
      jest.advanceTimersByTime(10_000);
    });
    expect(onRefresh).toHaveBeenCalledTimes(2);
  });

  it('does not refresh on a timer when auto refresh is off', () => {
    jest.useFakeTimers();
    const onRefresh = jest.fn().mockResolvedValue(undefined);
    render(
      <RefreshControls
        onRefresh={onRefresh}
        autoRefreshKey="topics-refresh-rate"
      />
    );
    act(() => {
      jest.advanceTimersByTime(60_000);
    });
    expect(onRefresh).not.toHaveBeenCalled();
  });
});
