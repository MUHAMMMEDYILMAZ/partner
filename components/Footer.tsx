import Link from 'next/link'
import React from 'react'
import Image from 'next/image';

const Footer = () => {
  return (
    <div className="container-fluid nav-container  ">
        <div className=" p-4 d-flex flex-column flex-lg-row justify-content-between align-items-center py-4">

        {/* Logo */}
        <Link className="navbar-brand" href="/">
          <Image src="/StoreLogo.png" alt="logo" width={150} height={35} />
        </Link>

       

        {/* Navbar Links */}
          <div className="d-flex flex-column flex-lg-row gap-5 align-items-start align-items-lg-center mt-3 mt-lg-0">            

            <Link className="nav-link d-flex align-items-center" href="">
              Terms of Service
            </Link>

            <Link className="nav-link d-flex align-items-center" href="">
             Privacy Policy
            </Link>

             <p className="profile d-flex align-items-center m-0">
              © 2023 PcsInfinity Private Limited. All Rights Reserved.
            </p>


          </div>
          </div>
      </div>
  )
}

export default Footer
