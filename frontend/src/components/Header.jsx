import React, { useState } from "react";
import styled from "styled-components";
import { Search, Heart, ShoppingBag, User, Menu } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <HeaderContainer>
      {/* Top Row */}
      <TopRow>
        <LogoIcon>⚙️</LogoIcon>

        {/* Mobile Menu Icon */}
        <MenuButton onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={24} />
        </MenuButton>

        <IconsSection>
          <Search size={25} />
          <Heart size={25} />
          <ShoppingBag size={25} />
          <User size={25} />
          <LanguageSelector>
            ENG <span>▼</span>
          </LanguageSelector>
        </IconsSection>
      </TopRow>

      {/* Centered Logo */}
      <Logo>SHOPY SHOPSY</Logo>

      {/* Navigation Links */}
      <NavLinks $open={menuOpen}>
        <a href="#">SHOP</a>
        <a href="#">SKILLS</a>
        <a href="#">STORIES</a>
        <a href="#">ABOUT</a>
        <a href="#">CONTACT US</a>
      </NavLinks>

      {/* Divider */}
      <Divider />

      {/* Description Section */}
      <DescriptionSection>
        <Heading>DISCOVER OUR PRODUCTS</Heading>
        <Paragraph>
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
          scelerisque. Dolor integer scelerisque nibh amet mi ut elementum
          dolor.
        </Paragraph>
      </DescriptionSection>
    </HeaderContainer>
  );
};

export default Header;

// ====================== STYLES ======================

const HeaderContainer = styled.header`
  border-bottom: 1px solid #e0e0e0;
  padding: 16px 60px 30px;
  font-family: "Arial", sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fff;

  @media (max-width: 768px) {
    padding: 16px 20px;
    align-items: stretch;
  }
`;

const TopRow = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
`;

const LogoIcon = styled.div`
  font-size: 24px;
  position: absolute;
  left: 0;

  @media (max-width: 768px) {
    position: relative;
  }
`;

const IconsSection = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  color: #000;
  position: absolute;
  right: 0;

  @media (max-width: 768px) {
    position: relative;
    gap: 12px;
  }
`;

const LanguageSelector = styled.div`
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  span {
    font-size: 10px;
    margin-left: 4px;
  }
`;

const MenuButton = styled.div`
  display: none;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
    position: absolute;
    left: 0;
  }
`;

const Logo = styled.div`
  font-weight: 700;
  font-size: 28px;
  letter-spacing: 1px;
  margin-top: 40px;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 24px;
    margin-top: 20px;
  }
`;

const NavLinks = styled.nav`
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-top: 20px;

  a {
    text-decoration: none;
    font-family: "Simplon Norm", sans-serif;
    color: #000;
    font-weight: 700;
    font-size: 18px;
    letter-spacing: 0.5px;
  }

  a:hover {
    opacity: 0.7;
    text-decoration: underline;
  }

  /* Mobile Styles */
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 15px;
    background: #f9f9f9;
    padding: 15px;
    margin-top: 10px;
    border-radius: 8px;
    text-align: center;
    width: 100%;
    display: ${({ $open }) => ($open ? "flex" : "none")};

    a {
      font-size: 16px;
      font-weight: 600;
    }
  }
`;

const Divider = styled.hr`
  width: 100%;
  margin: 20px 0;
  border: none;
  border-top: 1px solid #ccc;
`;

const DescriptionSection = styled.div`
  text-align: center;
  margin-top: 10px;
  max-width: 600px;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const Heading = styled.h2`
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 8px;
  text-transform: uppercase;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const Paragraph = styled.p`
  font-size: 14px;
  color: #555;
  margin: 4px auto;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 13px;
    line-height: 1.5;
  }
`;
