"use client"

import { FuseAmp } from "./fuse/FuseAmp"
import { ReleAmp } from "./fuse/ReleAmp"

interface FuseItemProps {
  id: string
  data: {
    amperage: string
    type: string
    icon: string
    function: string
  }
  isSelected: boolean
  onClick: (id: string) => void
}

export function FuseItem({ id, data, isSelected, onClick }: FuseItemProps) {
  return (
    <button
      onClick={() => onClick(id)}
      className=
      "relative flex justify-between items-center rounded-xl group transition-all duration-200 hover:scale-110 hover:bg-gray-400 cursor-pointer"
      aria-label={`Fusible ${id}`}
    >
      {/* Fuse Body */}
      {id.includes("F") &&
        <div className="w-12 h-20">
          <FuseAmp
            amperage={data.amperage}
            type={data.type}
            orientation="vertical"
          />
        </div>
      }

      {/* Rele Body */}
      {id.includes("R") &&
        <ReleAmp
          id={id}
          amperage={data.amperage}
          type={data.type}
          orientation="vertical"
        />
      }

      {/* Tooltip on hover */}
      <div className="absolute bottom-full mb-2 hidden group-hover:block z-20">
        <div className="bg-white text-black px-3 py-2 rounded shadow-lg text-xs whitespace-nowrap border border-border">
          <div className="font-semibold">
            {id}
          </div>
          <div className="text-black">{data.function}</div>
        </div>
      </div>
    </button>
  )
}
