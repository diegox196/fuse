interface ReleAmpProps {
  id: string,
  amperage: string,
  type: string,
  orientation?: 'horizontal' | 'vertical',
}

export function ReleAmp({ id, amperage, type, orientation }: ReleAmpProps) {
  return (
    <div className="relative transition-all">
      <img
        className="w-full h-full rounded-xl border-3 border-transparent hover:border-white/70"
        src={`/assets/relay-${type}.png`}
        alt={`${amperage}A ${type} Relay`}
      />
      <div className="absolute top-1/5 left-1/2 transform -translate-x-1/2 flex justify-center items-center">
        <span className="text-white text-sm font-bold">
          {id}
        </span>
      </div>
    </div>
  )
}