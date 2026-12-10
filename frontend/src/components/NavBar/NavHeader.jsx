import React from 'react'

const NavHeader = () => {
  return (
    <div className="flex text-md text-white bg-black px-16 py-1
      justify-between">
      <p>Welcome Udit</p>
      <div className="flex gap-x-4">
      <p>Deliver to 292020</p>
      <p>Track your Order</p>
      <p>All Offers</p>
      </div>
    </div>
  )
}

export default NavHeader