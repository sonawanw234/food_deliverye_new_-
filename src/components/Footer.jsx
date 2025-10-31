import React from 'react'

function Footer() {
  return (
    <div><footer className="bg-white border-t mt-12">
      <div className="container mx-auto px-6 py-6 text-center text-sm text-green-600">
        © {new Date().getFullYear()} CreativeAgency — All rights reserved.
      </div>
    </footer></div>
  )
}

export default Footer