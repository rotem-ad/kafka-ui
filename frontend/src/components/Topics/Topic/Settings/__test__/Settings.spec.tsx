import React from 'react';
import { render, WithRoute } from 'lib/testHelpers';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Settings from 'components/Topics/Topic/Settings/Settings';
import { clusterTopicSettingsPath } from 'lib/paths';
import { topicConfigPayload } from 'lib/fixtures/topics';
import { useTopicConfig } from 'lib/hooks/api/topics';

const clusterName = 'Cluster_Name';
const topicName = 'Topic_Name';

jest.mock('lib/hooks/api/topics', () => ({
  useTopicConfig: jest.fn(),
}));

const getName = () => screen.getByText('compression.type');
const getValue = () => screen.getByText('producer');

describe('Settings', () => {
  const renderComponent = () => {
    const path = clusterTopicSettingsPath(clusterName, topicName);
    return render(
      <WithRoute path={clusterTopicSettingsPath()}>
        <Settings />
      </WithRoute>,
      { initialEntries: [path] }
    );
  };

  beforeEach(() => {
    (useTopicConfig as jest.Mock).mockImplementation(() => ({
      data: topicConfigPayload,
    }));
    renderComponent();
  });

  it('renders without CustomValue', () => {
    expect(getName()).toBeInTheDocument();
    expect(getName()).toHaveStyle('font-weight: 400');
    expect(getValue()).toBeInTheDocument();
    expect(getValue()).toHaveStyle('font-weight: 400');
  });
});

describe('Settings search and filters', () => {
  beforeEach(() => {
    (useTopicConfig as jest.Mock).mockImplementation(() => ({
      data: topicConfigPayload,
    }));
    render(
      <WithRoute path={clusterTopicSettingsPath()}>
        <Settings />
      </WithRoute>,
      { initialEntries: [clusterTopicSettingsPath(clusterName, topicName)] }
    );
  });

  it('shows only settings that are not the Kafka default', async () => {
    const changed = topicConfigPayload.filter(
      (c) => c.source && c.source !== 'DEFAULT_CONFIG'
    );
    await userEvent.click(screen.getByText(`Changed only (${changed.length})`));
    expect(screen.getByText('compression.type')).toBeInTheDocument();
    expect(
      screen.queryByText('confluent.value.schema.validation')
    ).not.toBeInTheDocument();
  });

  it('filters by a regular expression on the key', async () => {
    await userEvent.type(
      screen.getByPlaceholderText('Search by Key or Value (regex)'),
      '^compression\\.'
    );
    await waitFor(() =>
      expect(
        screen.queryByText('leader.replication.throttled.replicas')
      ).not.toBeInTheDocument()
    );
    expect(screen.getByText('compression.type')).toBeInTheDocument();
  });
});
