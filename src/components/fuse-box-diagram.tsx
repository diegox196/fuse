"use client"

import { useState } from "react"
import { Maximize2, X } from "lucide-react"
import { fuseData } from "../lib/fuse-data"
import { FuseItem } from "./fuse-item"

export function FuseBoxDiagram() {
  const [selectedFuse, setSelectedFuse] = useState<string | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const handleFuseClick = (fuseId: string) => {
    setSelectedFuse(fuseId === selectedFuse ? null : fuseId)
  }

  return (
    <div className={`relative ${isFullscreen ? "fixed inset-0 z-50 bg-background p-4" : ""}`}>
      <section className="relative bg-card border-border overflow-hidden">
        {/* Header */}
        <div className="bg-primary text-primary-foreground px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Caja de fusibles interior</h2>
          <div
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="text-primary-foreground hover:bg-primary-foreground/20"
          >
            {isFullscreen ? <X className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
          </div>
        </div>

        {/* Fuse Box Container */}
        <div className="p-8 bg-[#333]">
          <div className="max-w-5xl mx-auto">
            <div className="relative bg-[#494949] rounded-lg shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]" style={{ aspectRatio: "16/9" }}>
              {/* Top Row - F25-F42 */}
              <div className="absolute top-8 left-16 right-16 flex justify-between items-start">
                <FuseItem id="F25" data={fuseData.F25} isSelected={selectedFuse === "F25"} onClick={handleFuseClick} />
                <FuseItem id="F26" data={fuseData.F26} isSelected={selectedFuse === "F26"} onClick={handleFuseClick} />
                <FuseItem id="F27" data={fuseData.F27} isSelected={selectedFuse === "F27"} onClick={handleFuseClick} />
                <FuseItem id="F28" data={fuseData.F28} isSelected={selectedFuse === "F28"} onClick={handleFuseClick} />
                <FuseItem id="F29" data={fuseData.F29} isSelected={selectedFuse === "F29"} onClick={handleFuseClick} />
                <FuseItem id="F30" data={fuseData.F30} isSelected={selectedFuse === "F30"} onClick={handleFuseClick} />
                <FuseItem id="F31" data={fuseData.F31} isSelected={selectedFuse === "F31"} onClick={handleFuseClick} />
                <FuseItem id="F32" data={fuseData.F32} isSelected={selectedFuse === "F32"} onClick={handleFuseClick} />
                <FuseItem id="F33" data={fuseData.F33} isSelected={selectedFuse === "F33"} onClick={handleFuseClick} />
                <FuseItem id="F34" data={fuseData.F34} isSelected={selectedFuse === "F34"} onClick={handleFuseClick} />
                <FuseItem id="F35" data={fuseData.F35} isSelected={selectedFuse === "F35"} onClick={handleFuseClick} />
                <FuseItem id="F36" data={fuseData.F36} isSelected={selectedFuse === "F36"} onClick={handleFuseClick} />
                <FuseItem id="F37" data={fuseData.F37} isSelected={selectedFuse === "F37"} onClick={handleFuseClick} />
                <FuseItem id="F38" data={fuseData.F38} isSelected={selectedFuse === "F38"} onClick={handleFuseClick} />
                <FuseItem id="F39" data={fuseData.F39} isSelected={selectedFuse === "F39"} onClick={handleFuseClick} />
                <FuseItem id="F40" data={fuseData.F40} isSelected={selectedFuse === "F40"} onClick={handleFuseClick} />
                <FuseItem id="F41" data={fuseData.F41} isSelected={selectedFuse === "F41"} onClick={handleFuseClick} />
                <FuseItem id="F42" data={fuseData.F42} isSelected={selectedFuse === "F42"} onClick={handleFuseClick} />
              </div>

              {/* Middle Section - R1, F18-F24, R2 */}
              <div className="absolute top-2/5 left-16 right-16 flex justify-between items-center">
                {/* R1 Relay */}
                <div className="flex items-center gap-2">
                  <div className="w-24 h-16 border-2 border-transparent rounded flex items-center justify-center">
                    <FuseItem
                      id="R1"
                      data={fuseData.R1}
                      isSelected={selectedFuse === "R1"}
                      onClick={handleFuseClick}
                    />
                  </div>

                  <div className="flex gap-2">
                    <FuseItem
                      id="F18"
                      data={fuseData.F18}
                      isSelected={selectedFuse === "F18"}
                      onClick={handleFuseClick}
                    />
                    <FuseItem
                      id="F19"
                      data={fuseData.F19}
                      isSelected={selectedFuse === "F19"}
                      onClick={handleFuseClick}
                    />
                    <FuseItem
                      id="F20"
                      data={fuseData.F20}
                      isSelected={selectedFuse === "F20"}
                      onClick={handleFuseClick}
                    />
                    <FuseItem
                      id="F21"
                      data={fuseData.F21}
                      isSelected={selectedFuse === "F21"}
                      onClick={handleFuseClick}
                    />
                    <FuseItem
                      id="F22"
                      data={fuseData.F22}
                      isSelected={selectedFuse === "F22"}
                      onClick={handleFuseClick}
                    />
                    <FuseItem
                      id="F23"
                      data={fuseData.F23}
                      isSelected={selectedFuse === "F23"}
                      onClick={handleFuseClick}
                    />
                  </div>
                </div>

                {/* Center Socket */}
                <img className="w-20 h-26 rounded-xl" src={`/assets/fusepuller-top.png`} alt={`fuse puller`} />

                {/* R2 Relay */}
                <div className="flex items-center gap-2">
                  <FuseItem
                    id="F24"
                    data={fuseData.F24}
                    isSelected={selectedFuse === "F24"}
                    onClick={handleFuseClick}
                  />
                  
                  <div className="w-24 h-16 border-2 border-transparent rounded flex items-center justify-center">
                    <FuseItem
                      id="R2"
                      data={fuseData.R2}
                      isSelected={selectedFuse === "R2"}
                      onClick={handleFuseClick}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Row - F1-F17 */}
              <div className="absolute bottom-8 left-16 right-16 flex justify-between items-end">
                <FuseItem id="F1" data={fuseData.F1} isSelected={selectedFuse === "F1"} onClick={handleFuseClick} />
                <FuseItem id="F2" data={fuseData.F2} isSelected={selectedFuse === "F2"} onClick={handleFuseClick} />
                <FuseItem id="F3" data={fuseData.F3} isSelected={selectedFuse === "F3"} onClick={handleFuseClick} />
                <FuseItem id="F4" data={fuseData.F4} isSelected={selectedFuse === "F4"} onClick={handleFuseClick} />
                <FuseItem id="F5" data={fuseData.F5} isSelected={selectedFuse === "F5"} onClick={handleFuseClick} />
                <FuseItem id="F6" data={fuseData.F6} isSelected={selectedFuse === "F6"} onClick={handleFuseClick} />
                <FuseItem id="F7" data={fuseData.F7} isSelected={selectedFuse === "F7"} onClick={handleFuseClick} />
                <FuseItem id="F8" data={fuseData.F8} isSelected={selectedFuse === "F8"} onClick={handleFuseClick} />
                <FuseItem id="F9" data={fuseData.F9} isSelected={selectedFuse === "F9"} onClick={handleFuseClick} />
                <FuseItem id="F10" data={fuseData.F10} isSelected={selectedFuse === "F10"} onClick={handleFuseClick} />
                <FuseItem id="F11" data={fuseData.F11} isSelected={selectedFuse === "F11"} onClick={handleFuseClick} />
                <FuseItem id="F12" data={fuseData.F12} isSelected={selectedFuse === "F12"} onClick={handleFuseClick} />
                <FuseItem id="F13" data={fuseData.F13} isSelected={selectedFuse === "F13"} onClick={handleFuseClick} />
                <FuseItem id="F14" data={fuseData.F14} isSelected={selectedFuse === "F14"} onClick={handleFuseClick} />
                <FuseItem id="F15" data={fuseData.F15} isSelected={selectedFuse === "F15"} onClick={handleFuseClick} />
                <FuseItem id="F16" data={fuseData.F16} isSelected={selectedFuse === "F16"} onClick={handleFuseClick} />
                <FuseItem id="F17" data={fuseData.F17} isSelected={selectedFuse === "F17"} onClick={handleFuseClick} />
              </div>
            </div>
          </div>
        </div>

        {/* Selected Fuse Info */}
        {selectedFuse && (
          <div className="bg-primary text-primary-foreground px-6 py-4">
            <div className="max-w-5xl mx-auto">
              <h3 className="font-semibold text-lg mb-2">{selectedFuse}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="opacity-80">Amperaje:</span>{" "}
                  <span className="font-semibold">{fuseData[selectedFuse as keyof typeof fuseData].amperage}</span>
                </div>
                <div>
                  <span className="opacity-80">Función:</span>{" "}
                  <span className="font-semibold">{fuseData[selectedFuse as keyof typeof fuseData].function}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
