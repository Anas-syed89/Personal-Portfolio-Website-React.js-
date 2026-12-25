const base = `inline-flex items-center justify-center gap-2 cursor-pointer rounded-full border border-stone-300 bg-white text-sm font-semibold text-stone-800
shadow-[0_4px_0_#d6d3d1,0_8px_16px_rgba(0,0,0,0.12)] transition-all duration-200 hover:border-stone-900 hover:bg-stone-900 hover:text-white active:scale-95 active:shadow-none min-[400px]:text-base [.dark_&]:border-slate-500 [.dark_&]:bg-slate-900 [.dark_&]:text-slate-500 [.dark_&]:shadow-[0_4px_0_#1e293b,0_8px_16px_rgba(148,163,184,0.15)] [.dark_&]:hover:border-slate-50 [.dark_&]:hover:bg-slate-50 [.dark_&]:hover:text-slate-100`;

const Btn = ({
  as: Tag = "button",
  icon,
  children,
  className = "",
  ...props
}) => {
  return (
    <Tag
      className={`${base} ${icon && !children ? "size-12" : "px-[23px] py-[11px]"} ${className}`}
      {...props}
    >
      {icon}
      {children}
    </Tag>
  );
};

export default Btn;
