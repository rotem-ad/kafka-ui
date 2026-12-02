import styled, { css } from 'styled-components';
import { ServerStatus } from 'generated-sources';

export const ColorPickerWrapper = styled.div`
  position: absolute;
  display: flex;
  visibility: hidden;
`;

export const MenuItem = styled('li').attrs({ role: 'menuitem' })<{
  $variant: 'primary' | 'secondary';
  $isActive?: boolean;
}>(
  ({ theme, $variant, $isActive }) => css`
    font-size: 13px;
    font-weight: ${theme.menu[$variant].fontWeight};
    min-height: 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    line-height: 20px;
    user-select: none;
    width: 100%;
    padding: 0 10px;
    cursor: pointer;
    text-decoration: none;
    border-radius: ${theme.radius.control};
    background-color: ${$isActive
      ? theme.menu[$variant].backgroundColor.active
      : theme.menu[$variant].backgroundColor.normal};
    color: ${$isActive
      ? theme.menu[$variant].color.active
      : theme.menu[$variant].color.normal};
    ${$isActive &&
    $variant === 'secondary' &&
    css`
      box-shadow:
        0 0 0 1px ${theme.menu.activeBorder},
        0 1px 2px ${theme.dropdown.shadow};
    `}

    &:hover {
      background-color: ${theme.menu[$variant].backgroundColor.hover};
      color: ${theme.menu[$variant].color.hover};

      ${ColorPickerWrapper} {
        position: absolute;
        right: 36px;
        visibility: visible;
      }
    }

    ${$isActive &&
    css`
      &:hover {
        background-color: ${theme.menu[$variant].backgroundColor.active};
      }
    `}

    &:focus-visible {
      outline: 2px solid ${theme.input.borderColor.focus};
      outline-offset: -2px;
    }
  `
);

export const Icon = styled.span`
  display: flex;
  flex: none;
  width: 16px;
  height: 16px;
`;

export const ContentWrapper = styled.div`
  display: flex;
  align-items: center;
  column-gap: 8px;
  width: 100%;
  min-width: 0;
`;

export const Title = styled.div`
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const ReadOnly = styled.span`
  flex-shrink: 0;
  color: ${({ theme }) => theme.menu.readOnly};
  font-size: 12px;
  font-weight: 500;
`;

export const StatusIconWrapper = styled.svg.attrs({
  viewBox: '0 0 6 6',
  xmlns: 'http://www.w3.org/2000/svg',
})`
  fill: none;
  flex: none;
  width: 7px;
  height: 7px;
  margin: 0 4px 0 4px;
  overflow: visible;
`;

export const StatusIcon = styled.circle.attrs({
  cx: 3,
  cy: 3,
  r: 3,
  role: 'status-circle',
})<{ status: ServerStatus }>(({ theme, status }) => {
  const statusColor: {
    [k in ServerStatus]: string;
  } = {
    [ServerStatus.ONLINE]: theme.menu.primary.statusIconColor.online,
    [ServerStatus.OFFLINE]: theme.menu.primary.statusIconColor.offline,
    [ServerStatus.INITIALIZING]:
      theme.menu.primary.statusIconColor.initializing,
  };

  return css`
    fill: ${statusColor[status]};
  `;
});

export const ChevronClickArea = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 4px 6px;
  margin: -4px -6px;
  border-radius: 6px;
`;

export const ChevronWrapper = styled.svg.attrs({
  viewBox: '0 0 10 6',
  xmlns: 'http://www.w3.org/2000/svg',
})`
  width: 10px;
  height: 6px;
  fill: none;
`;

type ChevronIconProps = { $isOpen: boolean };
export const ChevronIcon = styled.path.attrs<ChevronIconProps>(
  ({ $isOpen }) => ({
    d: $isOpen ? 'M8.99988 5L4.99988 1L0.999878 5' : 'M1 1L5 5L9 1',
  })
)<ChevronIconProps>`
  stroke: ${({ theme }) => theme.menu.primary.chevronIconColor};
`;

export const ActionsWrapper = styled.div`
  display: flex;
  align-items: center;
`;
