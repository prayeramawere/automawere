export type HighlightProps = {
  title: string;
  brief: string;
};

const Highlight = ({ title, brief }: HighlightProps) => {
  return (
    <div className="w-[320px] h-[100px] rounded-lg bg-white px-8 py-3 shadow-sm">
      <h1 className="text-black/60 font-semibold">{title}</h1>
      <p className="text-sm text-black/65 px-3">{brief}</p>
    </div>
  );
};

export default Highlight;
