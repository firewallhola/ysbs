import React from 'react'
import { FaRegCommentDots } from 'react-icons/fa'

function Header() {
  return (
    <>
      <div className="h-[64px] border-b border-[#cfcfcf] bg-[#f5f5f5] px-7 flex items-center">
        <img
          src="/securitas_Logo.svg"
          alt="Securitas"
          className="w-[100px]"
        />
      </div>
      <div className="bg-white px-[4vw] py-[15px]">
        <button
          type="button"
          className="flex h-[40px] w-full items-center justify-center gap-[10px] rounded-[60px] bg-[#C2B3FB] text-[15px] font-bold text-black shadow-[0_0_22px_rgba(119,27,97,0.35)]"
        >
          <FaRegCommentDots className="text-[18px] text-black" />
          <span>Virtual Assistant</span>
        </button>
      </div>
    </>
  )
}

export default Header