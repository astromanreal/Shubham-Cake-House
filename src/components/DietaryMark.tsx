interface DietaryMarkProps {
  isVeg: boolean;
}

export function DietaryMark({isVeg}: DietaryMarkProps) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B5347] dark:text-[#C4B4A5]">
      <span
        aria-hidden="true"
        className={`inline-flex h-3.5 w-3.5 items-center justify-center border ${
          isVeg
            ? 'border-[#1E7A3D] dark:border-[#4FB872]'
            : 'border-[#A23B26] dark:border-[#E06D56]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isVeg
              ? 'bg-[#1E7A3D] dark:bg-[#4FB872]'
              : 'bg-[#A23B26] dark:bg-[#E06D56]'
          }`}
        />
      </span>
      <span>{isVeg ? 'Veg' : 'Non-Veg'}</span>
    </span>
  );
}
