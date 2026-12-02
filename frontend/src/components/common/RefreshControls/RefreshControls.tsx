import React from 'react';
import { Button } from 'components/common/Button/Button';
import {
  RefreshRateSelect,
  RefreshRateStorageKey,
} from 'components/common/RefreshRateSelect/RefreshRateSelect';
import { useLocalStorage } from 'lib/hooks/useLocalStorage';

interface Props {
  onRefresh: () => Promise<unknown>;
  // Without a key there is only the Refresh button.
  autoRefreshKey?: RefreshRateStorageKey;
}

const AutoRefresh: React.FC<{
  storageKey: RefreshRateStorageKey;
  onRefresh: () => Promise<unknown>;
}> = ({ storageKey, onRefresh }) => {
  const [intervalSec] = useLocalStorage<number>(storageKey, 0);

  React.useEffect(() => {
    if (!intervalSec) return undefined;
    const id = window.setInterval(() => {
      if (!document.hidden) onRefresh();
    }, intervalSec * 1000);
    return () => window.clearInterval(id);
  }, [intervalSec, onRefresh]);

  return <RefreshRateSelect storageKey={storageKey} />;
};

const RefreshControls: React.FC<Props> = ({ onRefresh, autoRefreshKey }) => {
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  const refresh = async () => {
    setIsRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <>
      {autoRefreshKey && (
        <AutoRefresh storageKey={autoRefreshKey} onRefresh={onRefresh} />
      )}
      <Button
        buttonType="secondary"
        buttonSize="M"
        onClick={refresh}
        inProgress={isRefreshing}
      >
        Refresh
      </Button>
    </>
  );
};

export default RefreshControls;
