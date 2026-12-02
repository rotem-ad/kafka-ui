import styled, { css } from 'styled-components';
import { Link } from 'react-router-dom';
import DiscordIcon from 'components/common/Icons/DiscordIcon';
import GitHubIcon from 'components/common/Icons/GitHubIcon';
import ProductHuntIcon from 'components/common/Icons/ProductHuntIcon';

export const Navbar = styled.nav(
  ({ theme }) => css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid ${theme.layout.stuffBorderColor};
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 30;
    background-color: ${theme.menu.header.backgroundColor};
    height: ${theme.layout.navBarHeight};
    padding: 0 12px 0 8px;
  `
);

export const NavbarBrand = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center !important;
  flex-shrink: 0;
  gap: 4px;
`;

export const SocialLink = styled.a(
  ({ theme: { icons } }) => css`
    display: flex;
    align-items: center;
    cursor: pointer;

    svg {
      width: 16px;
      height: 16px;
    }
    fill: ${icons.discord.normal};

    &:hover {
      ${DiscordIcon} {
        fill: ${icons.discord.hover};
      }

      ${GitHubIcon} {
        fill: ${icons.github.hover};
      }

      ${ProductHuntIcon} {
        fill: ${icons.producthunt.hover};
      }
    }

    &:active {
      ${DiscordIcon} {
        fill: ${icons.discord.active};
      }

      ${GitHubIcon} {
        fill: ${icons.github.active};
      }

      ${ProductHuntIcon} {
        fill: ${icons.producthunt.active};
      }
    }
  `
);

export const Crumbs = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  margin: 0 16px;
  overflow: hidden;
`;

export const NavbarSocial = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const NavbarItem = styled.div`
  display: flex;
  position: relative;
  flex-grow: 0;
  flex-shrink: 0;
  align-items: center;
  line-height: 1.5;
  padding: 0 4px;
`;

export const Hyperlink = styled(Link)(
  ({ theme }) => css`
    position: relative;

    display: flex;
    flex-grow: 0;
    flex-shrink: 0;
    align-items: center;
    gap: 8px;

    margin: 0;
    padding: 0 4px;

    font-family: ${theme.fonts.sans};
    font-style: normal;
    font-weight: 600;
    font-size: 13px;
    line-height: 20px;
    letter-spacing: -0.01em;

    svg {
      width: 14px;
      height: 18px;
    }
    color: ${theme.default.color.normal};

    &:hover {
      color: ${theme.default.color.normal};
    }

    text-decoration: none;
    word-break: break-word;
    cursor: pointer;
  `
);
