import React from "react";
import styled from "styled-components";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaCcAmex, FaCcPaypal, FaCcMastercard, FaCcApplePay } from "react-icons/fa";
import { SiGooglepay } from "react-icons/si";

const FooterContainer = styled.footer`
  background-color: #000;
  color: #fff;
  padding: 3rem 2rem;
  font-family: Arial, sans-serif;
`;

const FooterTop = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #333;
`;

const Subscribe = styled.div`
  h2 {
    font-weight: bold;
    margin-bottom: 1rem;
  }

  p {
    color: #ccc;
    margin-bottom: 1rem;
  }
`;

const SubscribeForm = styled.div`
  display: flex;

  input {
    flex: 1;
    padding: 10px;
    border: none;
    border-radius: 4px 0 0 4px;
    outline: none;
  }

  button {
    padding: 10px 20px;
    border: 1px solid #666;
    background: transparent;
    color: #fff;
    border-radius: 0 4px 4px 0;
    cursor: pointer;
    transition: 0.3s ease;

    &:hover {
      background: #fff;
      color: #000;
    }
  }
`;

const Contact = styled.div`
  h2 {
    font-weight: bold;
    margin-bottom: 0.8rem;
  }

  p {
    color: #ccc;
    margin-bottom: 0.6rem;
  }

  .currency {
    display: flex;
    align-items: center;
    gap: 8px;

    img {
      width: 24px;
      height: 16px;
    }

    span {
      color: #fff;
    }
  }

  .currency-note {
    color: #888;
    font-size: 0.85rem;
    margin-top: 8px;
  }
`;

const FooterBottom = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  margin-top: 2.5rem;

  h2 {
    font-weight: bold;
    margin-bottom: 1rem;
  }

  ul {
    list-style: none;
    padding: 0;

    li {
      color: #aaa;
      margin-bottom: 0.5rem;
      cursor: pointer;
      transition: color 0.3s;

      &:hover {
        color: #fff;
      }
    }
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 1rem;
  font-size: 1.5rem;

  a {
    color: #fff;
    transition: 0.3s;

    &:hover {
      color: #888;
    }
  }
`;

const PaymentIcons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 2rem;
  color: #fff;
`;

export default function Footer() {
  return (
    <FooterContainer>
      {/* Top Section */}
      <FooterTop>
        {/* Subscribe Section */}
        <Subscribe>
          <h2>BE THE FIRST TO KNOW</h2>
          <p>Sign up for updates from mettā muse.</p>
          <SubscribeForm>
            <input type="email" placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </SubscribeForm>
        </Subscribe>

        {/* Contact Section */}
        <Contact>
          <h2>CONTACT US</h2>
          <p>+91 3333333333</p>
          <p>customercare@shopystopsy.com</p>

          <h2>CURRENCY</h2>
          <div className="currency">
            <img src="https://flagcdn.com/ind.svg" alt="US Flag" />
            <span>Rupees</span>
          </div>
          <p className="currency-note">
            Transactions will be completed in Euros and a currency reference is available on hover.
          </p>
        </Contact>
      </FooterTop>

      {/* Bottom Section */}
      <FooterBottom>
        <div>
          <h2>shopy stopsy</h2>
          <ul>
            <li>About Us</li>
            <li>Stories</li>
            <li>Artisans</li>
            <li>Boutiques</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div>
          <h2>QUICK LINKS</h2>
          <ul>
            <li>Orders & Shipping</li>
            <li>Join/Login as a Seller</li>
            <li>Payment & Pricing</li>
            <li>Return & Refunds</li>
            <li>FAQs</li>
          </ul>
        </div>

        <div>
          <h2>FOLLOW US</h2>
          <SocialIcons>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </SocialIcons>
        </div>

        <div>
          <h2>mettä muse ACCEPTS</h2>
          <PaymentIcons>
            <SiGooglepay />
            <FaCcMastercard />
            <FaCcPaypal />
            <FaCcAmex />
            <FaCcApplePay />
          </PaymentIcons>
        </div>
      </FooterBottom>
    </FooterContainer>
  );
}
