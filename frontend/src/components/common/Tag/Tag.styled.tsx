import styled from 'styled-components';

interface Props {
  color: 'green' | 'gray' | 'yellow' | 'red' | 'white' | 'blue';
  clickable?: boolean;
}

export const Tag = styled.span.attrs({ role: 'widget' })<Props>`
  border: none;
  border-radius: 5px;
  height: 20px;
  line-height: 20px;
  background-color: ${({ theme, color }) => theme.tag.backgroundColor[color]};
  color: ${({ theme, color }) => theme.tag.text[color]};
  font-size: 11.5px;
  font-weight: 500;
  display: inline-block;
  padding-left: 7px;
  padding-right: 7px;
  text-align: center;
  width: max-content;
  margin: 2px 0;
  cursor: ${({ clickable }) => (clickable ? 'pointer' : 'default')};
`;

export const MultiLineTag = styled.div.attrs({ role: 'widget' })<Props>`
  border: none;
  border-radius: 5px;
  height: fit-content;
  line-height: 20px;
  background-color: ${({ theme, color }) => theme.tag.backgroundColor[color]};
  color: ${({ theme, color }) => theme.tag.text[color]};
  font-size: 11.5px;
  font-weight: 500;
  display: inline-block;
  padding-left: 7px;
  padding-right: 7px;
  text-align: center;
  width: fit-content;
  margin: 2px 0;
  white-space: pre-wrap;
`;

export const MultiLineChipTag = styled.div`
  border: none;
  border-radius: 5px;
  height: fit-content;
  line-height: 20px;
  background-color: ${({ theme }) => theme.chips.backgroundColor.normal};
  color: ${({ theme }) => theme.chips.color.normal};

  &:hover {
    background-color: ${({ theme }) => theme.chips.backgroundColor.hover};
    color: ${({ theme }) => theme.chips.color.hover};
  }
  font-size: 11.5px;
  font-weight: 500;
  display: inline-block;
  padding-left: 7px;
  padding-right: 7px;
  text-align: center;
  width: fit-content;
  margin: 2px 0;
  white-space: pre-wrap;
`;
