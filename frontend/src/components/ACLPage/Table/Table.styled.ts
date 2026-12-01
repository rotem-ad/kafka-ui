import styled from 'styled-components';

const aclTagColor = (chipType?: string) => {
  if (chipType === 'success') return 'green';
  if (chipType === 'danger') return 'red';
  if (chipType === 'secondary') return 'secondary';
  return 'gray';
};

export const Container = styled.div``;

export const EnumCell = styled.div`
  text-transform: capitalize;
`;

export const DeleteCell = styled.div`
  display: flex;
`;

export const Chip = styled.div<{
  chipType?: 'default' | 'success' | 'danger' | 'secondary' | string;
}>`
  width: fit-content;
  text-transform: capitalize;
  padding: 2px 8px;
  font-size: 12px;
  line-height: 16px;
  border-radius: 5px;
  font-weight: 500;
  color: ${({ theme, chipType }) => theme.tag.text[aclTagColor(chipType)]};
  background-color: ${({ theme, chipType }) =>
    theme.tag.backgroundColor[aclTagColor(chipType)]};
`;

export const PatternCell = styled.div`
  display: flex;
  align-items: center;

  ${Chip} {
    margin-left: 4px;
  }
`;
