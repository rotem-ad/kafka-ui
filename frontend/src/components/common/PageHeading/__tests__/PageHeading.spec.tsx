import React from 'react';
import { render } from 'lib/testHelpers';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PageHeading from 'components/common/PageHeading/PageHeading';

const originalTitle = document.title;

describe('PageHeading', () => {
  afterEach(() => {
    document.title = originalTitle;
  });

  it('sets the browser title from heading content by default', () => {
    render(<PageHeading text="Topics" title="local" />);

    expect(document.title).toBe('Topics | local | Kafbat UI');
  });

  it('uses an explicit browser title override when provided', () => {
    render(
      <PageHeading
        text="orders"
        title="local"
        documentTitle="Messages | orders | local | Kafbat UI"
      />
    );

    expect(document.title).toBe('Messages | orders | local | Kafbat UI');
  });

  it('copies the heading text when copyable', async () => {
    const writeText = jest.fn();
    Object.assign(navigator, { clipboard: { writeText } });
    render(<PageHeading text="orders.v1" copyable />);
    await userEvent.click(
      screen.getByRole('button', { name: 'Copy orders.v1' })
    );
    expect(writeText).toHaveBeenCalledWith('orders.v1');
  });

  it('has no copy button by default', () => {
    render(<PageHeading text="Topics" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
