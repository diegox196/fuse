interface FuseAmpProps {
  amperage: string,
  type: string,
  orientation?: 'horizontal' | 'vertical',
}

export function FuseAmp({ amperage, type, orientation }: FuseAmpProps) {

  return (
    <div className={"transition-all"}>
      <img className="w-full h-full rounded-xl border-3 border-transparent hover:border-white/70" src={`/assets/fuse-${type}-${amperage}.png`} alt={`${amperage}A ${type} Fuse`} />
    </div>
  )
}