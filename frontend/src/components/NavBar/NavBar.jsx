import React from 'react'
import NavHeader from './NavHeader';
import Nav from './Nav';
import FilterNav from './FilterNav';

const NavBar = () => {
  return (
    <>
    <div className="flex flex-col">
    <NavHeader/>
    <Nav/>
    <FilterNav/>
    </div>
    </>
  )
}

export default NavBar;