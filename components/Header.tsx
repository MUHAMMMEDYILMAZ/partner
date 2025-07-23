'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Header = () => {
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light p-4">
      <div className="container-fluid nav-container">

        {/* Logo */}
        <Link className="navbar-brand" href="/">
          <Image src="/StoreLogo.png" alt="logo" width={150} height={35} />
        </Link>

        {/* Toggle Button for Mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarContent">
          <div className="d-flex flex-column flex-lg-row gap-4 align-items-start align-items-lg-center mt-3 mt-lg-0">

            {/* Welcome Message */}
            <p className="profile d-flex align-items-center m-0">
              <Image
                src="/icons/profileicon.svg"
                alt="profile"
                width={20}
                height={20}
                className="me-2"
              />
              Welcome<span className="text-orange">, to our store</span>
            </p>

            {/* Product Link */}
            <Link className="nav-link d-flex align-items-center" href="/products">
              <Image src="/icons/icon1.png" alt="cart" width={16} height={17} className="me-2" />
              Go to Product Website
            </Link>

            {/* Email Link */}
            <Link className="nav-link d-flex align-items-center" href="/cart">
              <Image src="/icons/emailicon.svg" alt="email" width={20} height={20} className="me-2" />
              Email Us
            </Link>

            {/* Logout Button */}
            <button className="logoutButton  d-flex align-items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                className="bi bi-box-arrow-right me-2"
                viewBox="0 1 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"
                />
                <path
                  fillRule="evenodd"
                  d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"
                />
              </svg>
              Logout
            </button>

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
